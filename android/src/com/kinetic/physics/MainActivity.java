package com.kinetic.physics;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.DisplayCutout;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Nova Quest — Your Out-of-this-World Learning Tutor (Native Android WebView Shell)
 * Hosts Physics (KINETIC) & World History (CHRONOS) Star Systems offline-first.
 * Tuned for Moto X4 (Android 9 / API 28, Snapdragon 630, Adreno 508) and Android 7-14.
 * Serves offline Vite assets from assets/web/ under a genuine HTTPS origin (https://kinetic.app.local)
 * so ES modules, Web Audio, localStorage, and WebGL run reliably with zero external CDN reliance.
 *
 * Keeps package com.kinetic.physics & SharedPreferences/progress.json keys intact for seamless
 * in-place Moto X4 upgrades with 100% preserved progress.
 */
public class MainActivity extends Activity {

    static final String APP_HOST = "kinetic.app.local";
    static final String APP_ORIGIN = "https://" + APP_HOST;
    static final String START_URL = APP_ORIGIN + "/index.html";
    static final String GEMINI_HOST = "generativelanguage.googleapis.com";

    static final String PREFS_NAME = "kinetic_prefs";
    static final String KEY_PROGRESS = "kinetic_quest_v2";
    static final String KEY_API_KEY = "kinetic_gemini_key";
    static final String PROGRESS_FILENAME = "progress.json";
    static final String OBSIDIAN_HEX = "#0B1020";

    FrameLayout rootContainer;
    WebView webView;
    SharedPreferences prefs;

    int safeTopDp = 0;
    int safeBottomDp = 0;
    boolean pageLoaded = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);

        int obsidian = Color.parseColor(OBSIDIAN_HEX);
        getWindow().getDecorView().setBackgroundColor(obsidian);

        rootContainer = new FrameLayout(this);
        rootContainer.setBackgroundColor(obsidian);
        rootContainer.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
        ));

        setContentView(rootContainer);
        attachWindowInsetsObserver(rootContainer);
        createAndLoadWebView();
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    void createAndLoadWebView() {
        pageLoaded = false;
        int obsidian = Color.parseColor(OBSIDIAN_HEX);

        WebView wv = new WebView(this);
        wv.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
        ));
        wv.setBackgroundColor(obsidian);
        wv.setOverScrollMode(View.OVER_SCROLL_NEVER);
        wv.setVerticalScrollBarEnabled(false);
        wv.setHorizontalScrollBarEnabled(false);
        wv.setLayerType(View.LAYER_TYPE_HARDWARE, null);

        WebSettings settings = wv.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        wv.addJavascriptInterface(new KineticAndroidBridge(this), "KineticAndroidBridge");
        wv.setWebViewClient(new KineticWebViewClient(this));
        wv.setWebChromeClient(new KineticChromeClient());

        rootContainer.removeAllViews();
        rootContainer.addView(wv);
        this.webView = wv;

        wv.loadUrl(START_URL);
    }

    @SuppressWarnings("deprecation")
    private void attachWindowInsetsObserver(View target) {
        target.setOnApplyWindowInsetsListener((v, insets) -> {
            float density = getResources().getDisplayMetrics().density;
            if (density <= 0f) {
                density = 1f;
            }

            int topPx;
            int bottomPx;

            if (Build.VERSION.SDK_INT >= 30) {
                Insets sys = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                topPx = sys.top;
                bottomPx = sys.bottom;
            } else {
                topPx = insets.getSystemWindowInsetTop();
                bottomPx = insets.getSystemWindowInsetBottom();
                if (Build.VERSION.SDK_INT >= 28) {
                    DisplayCutout cutout = insets.getDisplayCutout();
                    if (cutout != null) {
                        topPx = Math.max(topPx, cutout.getSafeInsetTop());
                        bottomPx = Math.max(bottomPx, cutout.getSafeInsetBottom());
                    }
                }
            }

            safeTopDp = Math.max(0, Math.round(topPx / density));
            safeBottomDp = Math.max(0, Math.round(bottomPx / density));
            if (Build.VERSION.SDK_INT < 30 && safeBottomDp > 80) {
                safeBottomDp = 0;
            }
            injectSafeAreaInsets();

            // Preserve default system handling so adjustResize soft keyboard works seamlessly
            return v.onApplyWindowInsets(insets);
        });
        target.requestApplyInsets();
    }

    void injectSafeAreaInsets() {
        if (!pageLoaded || webView == null) {
            return;
        }
        final String js = "(function(){"
                + "var r=document.documentElement;"
                + "if(r){"
                + "r.classList.add('platform-android');"
                + "r.style.setProperty('--safe-top','" + safeTopDp + "px');"
                + "r.style.setProperty('--safe-bottom','" + safeBottomDp + "px');"
                + "}"
                + "})();";
        evalJsSafe(js);
    }

    void evalJsSafe(final String js) {
        runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript(js, null);
            }
        });
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.resumeTimers();
            webView.onResume();
            evalJsSafe("window.__kineticSetPaused && window.__kineticSetPaused(false);");
        }
    }

    @Override
    protected void onPause() {
        if (webView != null) {
            evalJsSafe("window.__kineticSetPaused && window.__kineticSetPaused(true);");
            webView.onPause();
            webView.pauseTimers();
        }
        super.onPause();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView == null) {
            moveTaskToBack(true);
            return;
        }
        webView.evaluateJavascript(
                "(function(){try{return typeof window.__kineticOnAndroidBack==='function'?String(window.__kineticOnAndroidBack()):'exit';}catch(e){return 'exit';}})()",
                value -> {
                    if (value == null
                            || "\"exit\"".equals(value)
                            || "exit".equals(value)
                            || "\"false\"".equals(value)
                            || "false".equals(value)
                            || "null".equals(value)
                            || "\"\"".equals(value)) {
                        moveTaskToBack(true);
                    }
                }
        );
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            try {
                webView.removeJavascriptInterface("KineticAndroidBridge");
                webView.stopLoading();
                webView.loadUrl("about:blank");
                rootContainer.removeAllViews();
                webView.destroy();
            } catch (Throwable ignored) {
            }
            webView = null;
        }
        super.onDestroy();
    }

    // MARK: - Native Persistence Helpers

    synchronized void writeProgressFile(String json) {
        if (json == null) {
            return;
        }
        File target = new File(getFilesDir(), PROGRESS_FILENAME);
        File tmp = new File(getFilesDir(), PROGRESS_FILENAME + ".tmp");
        FileOutputStream fos = null;
        try {
            fos = new FileOutputStream(tmp);
            fos.write(json.getBytes(StandardCharsets.UTF_8));
            fos.getFD().sync();
            fos.close();
            fos = null;
            if (!tmp.renameTo(target)) {
                FileOutputStream direct = new FileOutputStream(target);
                direct.write(json.getBytes(StandardCharsets.UTF_8));
                direct.close();
                //noinspection ResultOfMethodCallIgnored
                tmp.delete();
            }
        } catch (IOException ignored) {
        } finally {
            if (fos != null) {
                try {
                    fos.close();
                } catch (IOException ignored) {
                }
            }
        }
    }

    synchronized String readProgressFile() {
        File file = new File(getFilesDir(), PROGRESS_FILENAME);
        if (!file.exists() || file.length() <= 0) {
            return null;
        }
        FileInputStream fis = null;
        try {
            byte[] data = new byte[(int) file.length()];
            fis = new FileInputStream(file);
            int offset = 0;
            while (offset < data.length) {
                int read = fis.read(data, offset, data.length - offset);
                if (read < 0) {
                    break;
                }
                offset += read;
            }
            return new String(data, 0, offset, StandardCharsets.UTF_8);
        } catch (IOException e) {
            return null;
        } finally {
            if (fis != null) {
                try {
                    fis.close();
                } catch (IOException ignored) {
                }
            }
        }
    }

    // MARK: - Static Helpers

    static WebResourceResponse emptyResponse(int statusCode, String reason) {
        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", APP_ORIGIN);
        return new WebResourceResponse(
                "text/plain",
                "UTF-8",
                statusCode,
                reason,
                headers,
                new ByteArrayInputStream(new byte[0])
        );
    }

    static String mimeTypeForPath(String path) {
        int dot = path.lastIndexOf('.');
        String ext = (dot >= 0 && dot < path.length() - 1)
                ? path.substring(dot + 1).toLowerCase(Locale.US)
                : "";
        switch (ext) {
            case "html":
            case "htm":
                return "text/html";
            case "js":
            case "mjs":
                return "application/javascript";
            case "css":
                return "text/css";
            case "json":
            case "map":
                return "application/json";
            case "svg":
                return "image/svg+xml";
            case "png":
                return "image/png";
            case "jpg":
            case "jpeg":
                return "image/jpeg";
            case "webp":
                return "image/webp";
            case "ico":
                return "image/x-icon";
            case "woff2":
                return "font/woff2";
            case "woff":
                return "font/woff";
            case "ttf":
                return "font/ttf";
            case "otf":
                return "font/otf";
            case "wasm":
                return "application/wasm";
            default:
                return "application/octet-stream";
        }
    }

    static boolean isTextMime(String mime) {
        return mime.startsWith("text/")
                || "application/javascript".equals(mime)
                || "application/json".equals(mime)
                || "image/svg+xml".equals(mime);
    }

    static String jsQuote(String s) {
        StringBuilder sb = new StringBuilder(s.length() + 2);
        sb.append('"');
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            switch (c) {
                case '\\': sb.append("\\\\"); break;
                case '"': sb.append("\\\""); break;
                case '\n': sb.append("\\n"); break;
                case '\r': sb.append("\\r"); break;
                case '\t': sb.append("\\t"); break;
                default:
                    if (c < 0x20) {
                        sb.append(String.format(Locale.US, "\\u%04x", (int) c));
                    } else {
                        sb.append(c);
                    }
            }
        }
        sb.append('"');
        return sb.toString();
    }

    // MARK: - Static WebChromeClient

    static final class KineticChromeClient extends WebChromeClient {
        @Override
        public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
            return true;
        }
    }

    // MARK: - Static WebViewClient (Offline HTTPS Asset Server)

    static final class KineticWebViewClient extends WebViewClient {
        private final MainActivity activity;

        KineticWebViewClient(MainActivity activity) {
            this.activity = activity;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (uri == null) {
                return emptyResponse(400, "Bad Request");
            }
            String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase(Locale.US) : "";
            String host = uri.getHost() != null ? uri.getHost().toLowerCase(Locale.US) : "";

            // 1. Serve offline bundled Vite assets from assets/web/
            if ("https".equals(scheme) && APP_HOST.equals(host)) {
                String path = uri.getPath();
                if (path == null || path.isEmpty() || "/".equals(path)) {
                    path = "index.html";
                } else {
                    while (path.startsWith("/")) {
                        path = path.substring(1);
                    }
                }

                if (path.contains("..")) {
                    return emptyResponse(403, "Forbidden");
                }

                try {
                    InputStream stream = activity.getAssets().open("web/" + path);
                    String mime = mimeTypeForPath(path);
                    String encoding = isTextMime(mime) ? "UTF-8" : null;

                    Map<String, String> headers = new HashMap<>();
                    headers.put("Access-Control-Allow-Origin", APP_ORIGIN);
                    headers.put("Cache-Control", "no-cache");
                    headers.put("X-Content-Type-Options", "nosniff");

                    return new WebResourceResponse(mime, encoding, 200, "OK", headers, stream);
                } catch (IOException e) {
                    return emptyResponse(404, "Not Found");
                }
            }

            // 2. Allow real network calls ONLY to Google Gemini API (BYOK Coach Nova)
            if ("https".equals(scheme) && GEMINI_HOST.equals(host)) {
                return null;
            }

            // 3. Block any unexpected external resource loads (offline-first privacy)
            return emptyResponse(403, "Forbidden");
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (uri == null) {
                return true;
            }
            String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase(Locale.US) : "";
            String host = uri.getHost() != null ? uri.getHost().toLowerCase(Locale.US) : "";

            if ("https".equals(scheme) && APP_HOST.equals(host)) {
                return false;
            }
            if ("https".equals(scheme) || "http".equals(scheme)) {
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                    activity.startActivity(intent);
                } catch (Throwable ignored) {
                }
            }
            return true;
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            super.onPageFinished(view, url);
            activity.pageLoaded = true;
            activity.injectSafeAreaInsets();

            String savedKey = activity.prefs.getString(KEY_API_KEY, "");
            String escapedKey = jsQuote(savedKey != null ? savedKey : "");
            activity.evalJsSafe("(function(){"
                    + "window.__KINETIC_PLATFORM__='android';"
                    + "if(" + escapedKey + "){"
                    + "window.__KINETIC_API_KEY__=" + escapedKey + ";"
                    + "if(typeof window.__kineticApplyApiKey==='function'){window.__kineticApplyApiKey(" + escapedKey + ");}"
                    + "}"
                    + "})();");
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            // Gracefully recover if Android reclaims WebView renderer under memory pressure
            if (view == activity.webView) {
                activity.rootContainer.removeAllViews();
                try {
                    view.destroy();
                } catch (Throwable ignored) {
                }
                activity.webView = null;
                activity.createAndLoadWebView();
                return true;
            }
            return false;
        }
    }

    // MARK: - JavaScript Bridge (window.KineticAndroidBridge)

    public static final class KineticAndroidBridge {
        private final MainActivity activity;

        KineticAndroidBridge(MainActivity activity) {
            this.activity = activity;
        }

        @JavascriptInterface
        public void saveProgress(String json) {
            if (json == null) {
                return;
            }
            activity.prefs.edit().putString(KEY_PROGRESS, json).apply();
            activity.writeProgressFile(json);
        }

        @JavascriptInterface
        public String loadProgress() {
            String fromFile = activity.readProgressFile();
            if (fromFile != null && !fromFile.trim().isEmpty()) {
                return fromFile;
            }
            String fromPrefs = activity.prefs.getString(KEY_PROGRESS, null);
            if (fromPrefs != null && !fromPrefs.trim().isEmpty()) {
                return fromPrefs;
            }
            return null;
        }

        @JavascriptInterface
        public void saveApiKey(String key) {
            String clean = (key == null) ? "" : key.trim();
            activity.prefs.edit().putString(KEY_API_KEY, clean).apply();
        }

        @JavascriptInterface
        public String loadApiKey() {
            String key = activity.prefs.getString(KEY_API_KEY, "");
            return key != null ? key : "";
        }

        @JavascriptInterface
        @SuppressWarnings("deprecation")
        public void haptic(String type) {
            try {
                Vibrator vibrator = (Vibrator) activity.getSystemService(Context.VIBRATOR_SERVICE);
                if (vibrator == null || !vibrator.hasVibrator()) {
                    return;
                }
                String kind = (type == null) ? "tap" : type.toLowerCase(Locale.US);

                if (Build.VERSION.SDK_INT >= 26) {
                    VibrationEffect effect;
                    switch (kind) {
                        case "tick":
                            effect = VibrationEffect.createOneShot(6, 45);
                            break;
                        case "error":
                            effect = VibrationEffect.createWaveform(
                                    new long[]{0, 32, 36, 44},
                                    new int[]{0, 145, 0, 170},
                                    -1
                            );
                            break;
                        case "success":
                            effect = VibrationEffect.createOneShot(26, 135);
                            break;
                        case "star":
                            effect = VibrationEffect.createWaveform(
                                    new long[]{0, 20, 40, 36},
                                    new int[]{0, 115, 0, 190},
                                    -1
                            );
                            break;
                        case "unlock":
                            effect = VibrationEffect.createWaveform(
                                    new long[]{0, 24, 42, 24, 42, 54},
                                    new int[]{0, 125, 0, 165, 0, 225},
                                    -1
                            );
                            break;
                        case "tap":
                        default:
                            effect = VibrationEffect.createOneShot(12, 65);
                            break;
                    }
                    vibrator.vibrate(effect);
                } else {
                    long ms;
                    switch (kind) {
                        case "tick": ms = 6; break;
                        case "error": ms = 48; break;
                        case "success": ms = 26; break;
                        case "star": ms = 36; break;
                        case "unlock": ms = 65; break;
                        default: ms = 12; break;
                    }
                    vibrator.vibrate(ms);
                }
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public String getPlatformInfo() {
            return "{"
                    + "\"platform\":\"android\","
                    + "\"manufacturer\":" + jsQuote(Build.MANUFACTURER != null ? Build.MANUFACTURER : "") + ","
                    + "\"model\":" + jsQuote(Build.MODEL != null ? Build.MODEL : "") + ","
                    + "\"device\":" + jsQuote(Build.DEVICE != null ? Build.DEVICE : "") + ","
                    + "\"release\":" + jsQuote(Build.VERSION.RELEASE != null ? Build.VERSION.RELEASE : "") + ","
                    + "\"sdkInt\":" + Build.VERSION.SDK_INT + ","
                    + "\"appVersion\":\"3.0.0\""
                    + "}";
        }

        @JavascriptInterface
        public void minimizeApp() {
            activity.runOnUiThread(() -> activity.moveTaskToBack(true));
        }
    }
}
