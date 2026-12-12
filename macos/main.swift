import Cocoa
import Foundation
import WebKit

// Nova Quest — Your Out-of-this-World Learning Tutor
// Native macOS AppKit + WKWebView Wrapper (Physics KINETIC + World History CHRONOS Star Systems)
// Tuned specifically for Intel Late 2013 iMac (Core i5, GT 750M 1 GB on macOS Sonoma 14.x OCLP)
// Zero Electron overhead, offline-first custom WKURLSchemeHandler, synced storage & GPU guards.

private enum KineticDefaults {
    static let storageKey = "kinetic_quest_v2"
    static let altStorageKey = "nova_quest_v3"
    static let apiKeyKey = "kinetic_gemini_api_key"
    static let ecoModeKey = "kinetic_eco_mode"
    static let forceSafe3DKey = "kinetic_force_safe_3d"
    static let legacySuiteName = "com.kinetic.physics.macos"
    static let windowFrameName = NSWindow.FrameAutosaveName("KineticMainWindowV2")
    static let defaultSize = NSSize(width: 540, height: 860)
    static let minSize = NSSize(width: 390, height: 680)
    static let scheme = "kinetic"
    static let startURL = URL(string: "kinetic://app/index.html")!
}

private enum KineticPaths {
    private static var appSupportRoot: URL {
        FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first
            ?? URL(fileURLWithPath: NSHomeDirectory()).appendingPathComponent("Library/Application Support")
    }

    static var supportDir: URL {
        appSupportRoot.appendingPathComponent("NovaQuest", isDirectory: true)
    }

    static var progressFile: URL {
        supportDir.appendingPathComponent("progress.json", isDirectory: false)
    }

    static var legacySupportDir: URL {
        appSupportRoot.appendingPathComponent("KineticOS", isDirectory: true)
    }

    static var legacyProgressFile: URL {
        legacySupportDir.appendingPathComponent("progress.json", isDirectory: false)
    }

    static var bundledWebDir: URL {
        if let resURL = Bundle.main.resourceURL {
            let webURL = resURL.appendingPathComponent("web", isDirectory: true)
            if FileManager.default.fileExists(atPath: webURL.appendingPathComponent("index.html").path) {
                return webURL
            }
        }
        // Fallback for running standalone binary during local development
        let cwdDist = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
            .appendingPathComponent("dist", isDirectory: true)
        return cwdDist
    }
}

private func jsStringLiteral(_ value: String) -> String {
    guard let data = try? JSONSerialization.data(withJSONObject: [value], options: []),
          let arrayJSON = String(data: data, encoding: .utf8),
          arrayJSON.count >= 2 else {
        return "\"\""
    }
    return String(arrayJSON.dropFirst().dropLast())
}

@MainActor
final class KineticSchemeHandler: NSObject, WKURLSchemeHandler {
    private let webRootURL: URL
    private var cancelledTasks = Set<ObjectIdentifier>()

    init(webRootURL: URL) {
        self.webRootURL = webRootURL.standardizedFileURL
        super.init()
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        let taskID = ObjectIdentifier(urlSchemeTask)
        cancelledTasks.remove(taskID)

        guard let requestURL = urlSchemeTask.request.url else {
            finishWithStatus(400, url: KineticDefaults.startURL, task: urlSchemeTask, taskID: taskID)
            return
        }

        var relativePath = requestURL.path
        if relativePath.isEmpty || relativePath == "/" {
            relativePath = "index.html"
        } else {
            while relativePath.hasPrefix("/") {
                relativePath.removeFirst()
            }
        }

        let targetURL = webRootURL.appendingPathComponent(relativePath).standardizedFileURL
        let rootPrefix = webRootURL.path.hasSuffix("/") ? webRootURL.path : (webRootURL.path + "/")

        // Guard against directory traversal outside bundled web/
        guard targetURL.path.hasPrefix(rootPrefix) || targetURL.path == webRootURL.path else {
            finishWithStatus(403, url: requestURL, task: urlSchemeTask, taskID: taskID)
            return
        }

        var finalURL = targetURL
        var isDir: ObjCBool = false
        if FileManager.default.fileExists(atPath: finalURL.path, isDirectory: &isDir), isDir.boolValue {
            finalURL = finalURL.appendingPathComponent("index.html")
        }

        guard let data = try? Data(contentsOf: finalURL) else {
            finishWithStatus(404, url: requestURL, task: urlSchemeTask, taskID: taskID)
            return
        }

        if cancelledTasks.contains(taskID) {
            cancelledTasks.remove(taskID)
            return
        }

        let mime = mimeType(for: finalURL.pathExtension.lowercased())
        let headers: [String: String] = [
            "Content-Type": mime,
            "Content-Length": "\(data.count)",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache",
            "X-Content-Type-Options": "nosniff"
        ]

        if let response = HTTPURLResponse(
            url: requestURL,
            statusCode: 200,
            httpVersion: "HTTP/1.1",
            headerFields: headers
        ) {
            urlSchemeTask.didReceive(response)
            urlSchemeTask.didReceive(data)
            urlSchemeTask.didFinish()
        } else {
            finishWithStatus(500, url: requestURL, task: urlSchemeTask, taskID: taskID)
        }
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        cancelledTasks.insert(ObjectIdentifier(urlSchemeTask))
    }

    private func finishWithStatus(_ code: Int, url: URL, task: WKURLSchemeTask, taskID: ObjectIdentifier) {
        if cancelledTasks.contains(taskID) {
            cancelledTasks.remove(taskID)
            return
        }
        let body = Data("HTTP \(code)".utf8)
        let headers: [String: String] = [
            "Content-Type": "text/plain; charset=utf-8",
            "Content-Length": "\(body.count)",
            "Access-Control-Allow-Origin": "*"
        ]
        if let response = HTTPURLResponse(url: url, statusCode: code, httpVersion: "HTTP/1.1", headerFields: headers) {
            task.didReceive(response)
            task.didReceive(body)
            task.didFinish()
        }
    }

    private func mimeType(for ext: String) -> String {
        switch ext {
        case "html", "htm": return "text/html; charset=utf-8"
        case "js", "mjs": return "application/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json", "map": return "application/json; charset=utf-8"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "webp": return "image/webp"
        case "ico": return "image/x-icon"
        case "woff2": return "font/woff2"
        case "woff": return "font/woff"
        case "ttf": return "font/ttf"
        case "otf": return "font/otf"
        case "wasm": return "application/wasm"
        default: return "application/octet-stream"
        }
    }
}

@MainActor
final class KineticAppDelegate: NSObject,
    NSApplicationDelegate,
    NSWindowDelegate,
    WKNavigationDelegate,
    WKUIDelegate,
    WKScriptMessageHandler
{
    private var window: NSWindow!
    private var webView: WKWebView!
    private var userContentController: WKUserContentController!
    private var schemeHandler: KineticSchemeHandler!

    private var ecoMenuItem: NSMenuItem?
    private var safe3DMenuItem: NSMenuItem?
    private var isWebPaused = false
    private var lastSavedProgressJson: String?

    private let moonMenuItems: [(Int, String)] = [
        (1, "Moon 1"),
        (2, "Moon 2"),
        (3, "Moon 3"),
        (4, "Moon 4"),
        (5, "Moon 5"),
        (6, "Moon 6"),
        (7, "Moon 7"),
        (8, "Moon 8"),
        (9, "Moon 9"),
        (10, "Moon 10")
    ]

    private var ecoModeEnabled: Bool {
        get { UserDefaults.standard.bool(forKey: KineticDefaults.ecoModeKey) }
        set { UserDefaults.standard.set(newValue, forKey: KineticDefaults.ecoModeKey) }
    }

    private var forceSafe3DEnabled: Bool {
        get { UserDefaults.standard.bool(forKey: KineticDefaults.forceSafe3DKey) }
        set { UserDefaults.standard.set(newValue, forKey: KineticDefaults.forceSafe3DKey) }
    }

    private var savedApiKey: String {
        get { UserDefaults.standard.string(forKey: KineticDefaults.apiKeyKey) ?? "" }
        set { UserDefaults.standard.set(newValue.trimmingCharacters(in: .whitespacesAndNewlines), forKey: KineticDefaults.apiKeyKey) }
    }

    private func migrateLegacyPreferencesIfNeeded() {
        let defaults = UserDefaults.standard
        guard let legacy = UserDefaults(suiteName: KineticDefaults.legacySuiteName) else { return }

        if defaults.object(forKey: KineticDefaults.apiKeyKey) == nil,
           let legacyKey = legacy.string(forKey: KineticDefaults.apiKeyKey),
           !legacyKey.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            defaults.set(legacyKey.trimmingCharacters(in: .whitespacesAndNewlines), forKey: KineticDefaults.apiKeyKey)
        }
        if defaults.object(forKey: KineticDefaults.ecoModeKey) == nil,
           legacy.object(forKey: KineticDefaults.ecoModeKey) != nil {
            defaults.set(legacy.bool(forKey: KineticDefaults.ecoModeKey), forKey: KineticDefaults.ecoModeKey)
        }
        if defaults.object(forKey: KineticDefaults.forceSafe3DKey) == nil,
           legacy.object(forKey: KineticDefaults.forceSafe3DKey) != nil {
            defaults.set(legacy.bool(forKey: KineticDefaults.forceSafe3DKey), forKey: KineticDefaults.forceSafe3DKey)
        }
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        NSApp.appearance = NSAppearance(named: .darkAqua)
        migrateLegacyPreferencesIfNeeded()
        ensureSupportDirectory()
        buildMainMenu()
        buildWindowAndWebView()
        loadApp()
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
        return true
    }

    func applicationWillResignActive(_ notification: Notification) {
        setWebPaused(true)
    }

    func applicationDidBecomeActive(_ notification: Notification) {
        updatePauseFromWindowVisibility()
    }

    func applicationDidHide(_ notification: Notification) {
        setWebPaused(true)
    }

    func applicationDidUnhide(_ notification: Notification) {
        updatePauseFromWindowVisibility()
    }

    // MARK: - Window & WebView Construction

    private func buildWindowAndWebView() {
        let obsidian = NSColor(srgbRed: 11.0 / 255.0, green: 16.0 / 255.0, blue: 32.0 / 255.0, alpha: 1.0)

        let styleMask: NSWindow.StyleMask = [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView]
        let initialRect = NSRect(origin: .zero, size: KineticDefaults.defaultSize)

        window = NSWindow(contentRect: initialRect, styleMask: styleMask, backing: .buffered, defer: false)
        window.title = "Nova Quest — Your Out-of-this-World Learning Tutor"
        window.titlebarAppearsTransparent = true
        window.titleVisibility = .visible
        window.backgroundColor = obsidian
        window.isOpaque = true
        window.minSize = KineticDefaults.minSize
        window.tabbingMode = .disallowed
        window.delegate = self

        let restored = window.setFrameUsingName(KineticDefaults.windowFrameName)
        window.setFrameAutosaveName(KineticDefaults.windowFrameName)
        if !restored {
            window.setContentSize(KineticDefaults.defaultSize)
            window.center()
        }

        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        config.preferences.isElementFullscreenEnabled = false

        userContentController = WKUserContentController()
        userContentController.add(self, name: "kineticSave")
        userContentController.add(self, name: "kineticSaveApiKey")
        userContentController.add(self, name: "kineticSyncSettings")
        installBridgeScripts()
        config.userContentController = userContentController

        schemeHandler = KineticSchemeHandler(webRootURL: KineticPaths.bundledWebDir)
        config.setURLSchemeHandler(schemeHandler, forURLScheme: KineticDefaults.scheme)

        webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.setValue(false, forKey: "drawsBackground")
        webView.allowsBackForwardNavigationGestures = false
        webView.translatesAutoresizingMaskIntoConstraints = false

        guard let contentView = window.contentView else { return }
        contentView.wantsLayer = true
        contentView.layer?.backgroundColor = obsidian.cgColor
        contentView.addSubview(webView)

        // Pin to contentLayoutGuide so the transparent dark obsidian titlebar stays
        // draggable and never collides with the KINETIC header or traffic lights.
        let guide = window.contentLayoutGuide as! NSLayoutGuide
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: guide.topAnchor),
            webView.leadingAnchor.constraint(equalTo: guide.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: guide.trailingAnchor),
            webView.bottomAnchor.constraint(equalTo: guide.bottomAnchor)
        ])

        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    private func loadApp() {
        webView.load(URLRequest(url: KineticDefaults.startURL))
    }

    private func installBridgeScripts() {
        userContentController.removeAllUserScripts()

        let initialStateJSON = loadSavedProgressJSON()
        let initialStateExpr = initialStateJSON.map(jsStringLiteral) ?? "null"
        let apiKeyExpr = jsStringLiteral(savedApiKey)
        let ecoExpr = ecoModeEnabled ? "true" : "false"
        let safe3DExpr = forceSafe3DEnabled ? "true" : "false"

        let scriptSource = """
        (function() {
          'use strict';
          window.__KINETIC_PLATFORM__ = 'macos';
          window.__KINETIC_INITIAL_STATE__ = \(initialStateExpr);
          window.__KINETIC_API_KEY__ = \(apiKeyExpr);
          window.__KINETIC_ECO_MODE__ = \(ecoExpr);
          window.__KINETIC_FORCE_SAFE_3D__ = \(safe3DExpr);

          // Set safe-area CSS vars cleanly for macOS layout
          try {
            var root = document.documentElement;
            if (root) {
              root.classList.add('platform-macos');
              root.style.setProperty('--safe-top', '0px');
              root.style.setProperty('--safe-bottom', '0px');
            }
          } catch (_) {}

          // Seed localStorage from ~/Library/Application Support/NovaQuest/progress.json
          // (or migrated legacy KineticOS/progress.json) if empty
          try {
            if (window.__KINETIC_INITIAL_STATE__ && !window.localStorage.getItem('\(KineticDefaults.storageKey)')) {
              window.localStorage.setItem('\(KineticDefaults.storageKey)', window.__KINETIC_INITIAL_STATE__);
            }
            if (window.__KINETIC_API_KEY__) {
              window.localStorage.setItem('kinetic_gemini_key', window.__KINETIC_API_KEY__);
            }
          } catch (_) {}

          // Force Safe 3D Mode: dynamically intercept WebGL context creation so toggling Safe 3D ON/OFF works cleanly
          try {
            var origGetContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function(type) {
              if (window.__KINETIC_FORCE_SAFE_3D__) {
                var t = String(type || '').toLowerCase();
                if (t === 'webgl' || t === 'webgl2' || t === 'experimental-webgl' || t === 'webgl2-compute') {
                  return null;
                }
              }
              return origGetContext.apply(this, arguments);
            };
          } catch (_) {}

          // Transparently mirror direct localStorage writes for progress keys to native backup
          try {
            var lastMirrored = window.__KINETIC_INITIAL_STATE__ || '';
            var origSetItem = Storage.prototype.setItem;
            Storage.prototype.setItem = function(key, val) {
              origSetItem.apply(this, arguments);
              if (this === window.localStorage && (key === '\(KineticDefaults.storageKey)' || key === '\(KineticDefaults.altStorageKey)')) {
                var str = String(val);
                if (str !== lastMirrored) {
                  lastMirrored = str;
                  try {
                    window.webkit.messageHandlers.kineticSave.postMessage(str);
                  } catch (_) {}
                }
              }
            };
          } catch (_) {}

          // Wrap window.fetch to inject macOS Preferences Gemini API key when query key is blank
          try {
            var origFetch = window.fetch.bind(window);
            window.fetch = function(input, init) {
              try {
                var urlStr = (typeof input === 'string') ? input : (input && input.url ? input.url : '');
                if (urlStr && urlStr.indexOf('generativelanguage.googleapis.com') !== -1) {
                  var key = (window.__KINETIC_API_KEY__ || '').trim();
                  if (key) {
                    var parsed = new URL(urlStr);
                    var existing = (parsed.searchParams.get('key') || '').trim();
                    if (!existing) {
                      parsed.searchParams.set('key', key);
                      if (typeof input === 'string') {
                        input = parsed.toString();
                      } else if (typeof Request !== 'undefined' && input instanceof Request) {
                        input = new Request(parsed.toString(), input);
                      }
                    }
                  }
                }
              } catch (_) {}
              return origFetch(input, init);
            };
          } catch (_) {}
        })();
        """

        let startScript = WKUserScript(
            source: scriptSource,
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        )
        userContentController.addUserScript(startScript)
    }

    // MARK: - Persistence

    private func ensureSupportDirectory() {
        try? FileManager.default.createDirectory(at: KineticPaths.supportDir, withIntermediateDirectories: true)
    }

    private func loadSavedProgressJSON() -> String? {
        // 1. Primary path: ~/Library/Application Support/NovaQuest/progress.json
        if let data = try? Data(contentsOf: KineticPaths.progressFile),
           let str = String(data: data, encoding: .utf8),
           !str.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            lastSavedProgressJson = str
            return str
        }

        // 2. Seamless migration from legacy ~/Library/Application Support/KineticOS/progress.json
        if let legacyData = try? Data(contentsOf: KineticPaths.legacyProgressFile),
           let legacyStr = String(data: legacyData, encoding: .utf8),
           !legacyStr.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            ensureSupportDirectory()
            try? legacyData.write(to: KineticPaths.progressFile, options: .atomic)
            lastSavedProgressJson = legacyStr
            return legacyStr
        }

        return nil
    }

    private func saveProgressJSON(_ json: String) {
        if json == lastSavedProgressJson {
            return
        }
        ensureSupportDirectory()
        guard let data = json.data(using: .utf8) else { return }
        do {
            try data.write(to: KineticPaths.progressFile, options: .atomic)
            lastSavedProgressJson = json
        } catch {
            // Keep previous lastSavedProgressJson so next save retries cleanly
        }
    }

    // MARK: - WKScriptMessageHandler

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        switch message.name {
        case "kineticSave":
            if let str = message.body as? String {
                saveProgressJSON(str)
            } else if JSONSerialization.isValidJSONObject(message.body),
                      let data = try? JSONSerialization.data(withJSONObject: message.body, options: []),
                      let str = String(data: data, encoding: .utf8) {
                saveProgressJSON(str)
            }

        case "kineticSaveApiKey":
            if let key = message.body as? String {
                savedApiKey = key
                let keyExpr = jsStringLiteral(savedApiKey)
                evalJS("window.__KINETIC_API_KEY__ = \(keyExpr);")
            }

        case "kineticSyncSettings":
            if let dict = message.body as? [String: Any] {
                if let eco = dict["ecoMode"] as? Bool {
                    ecoModeEnabled = eco
                    ecoMenuItem?.state = eco ? .on : .off
                }
                if let safe3D = dict["forceSafe3D"] as? Bool {
                    let changed = (safe3D != forceSafe3DEnabled)
                    forceSafe3DEnabled = safe3D
                    safe3DMenuItem?.state = safe3D ? .on : .off
                    if changed {
                        installBridgeScripts()
                    }
                }
            }

        default:
            break
        }
    }

    // MARK: - Window Occlusion & GPU Power Guards

    func windowDidChangeOcclusionState(_ notification: Notification) {
        updatePauseFromWindowVisibility()
    }

    func windowDidMiniaturize(_ notification: Notification) {
        setWebPaused(true)
    }

    func windowDidDeminiaturize(_ notification: Notification) {
        updatePauseFromWindowVisibility()
    }

    private func updatePauseFromWindowVisibility() {
        guard let window = window else { return }
        let visible = window.occlusionState.contains(.visible) && !window.isMiniaturized && NSApp.isActive
        setWebPaused(!visible)
    }

    private func setWebPaused(_ paused: Bool) {
        if paused == isWebPaused { return }
        isWebPaused = paused
        evalJS("window.__kineticSetPaused && window.__kineticSetPaused(\(paused ? "true" : "false"));")
    }

    // MARK: - WKNavigationDelegate & WKUIDelegate

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        // Sync API key once DOM/modules are ready; Eco/Safe3D flags are already
        // injected silently at .atDocumentStart to avoid startup toast spam or
        // overriding in-app render preferences.
        let keyExpr = jsStringLiteral(savedApiKey)
        evalJS("""
        (function() {
          window.__KINETIC_API_KEY__ = \(keyExpr);
          if (typeof window.__kineticApplyApiKey === 'function' && \(keyExpr)) {
            window.__kineticApplyApiKey(\(keyExpr));
          }
        })();
        """)
        updatePauseFromWindowVisibility()
    }

    func webView(
        _ webView: WKWebView,
        decidePolicyFor navigationAction: WKNavigationAction,
        decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void
    ) {
        guard let url = navigationAction.request.url else {
            decisionHandler(.cancel)
            return
        }
        let scheme = (url.scheme ?? "").lowercased()
        if scheme == KineticDefaults.scheme || scheme == "about" {
            decisionHandler(.allow)
            return
        }
        if scheme == "https" || scheme == "http" {
            NSWorkspace.shared.open(url)
        }
        decisionHandler(.cancel)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        // Auto-recover smoothly if WebContent / GPU process resets on OCLP Kepler
        installBridgeScripts()
        loadApp()
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptAlertPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping @MainActor () -> Void
    ) {
        let alert = NSAlert()
        alert.messageText = "Nova Quest"
        alert.informativeText = message
        alert.addButton(withTitle: "OK")
        alert.runModal()
        completionHandler()
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptConfirmPanelWithMessage message: String,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping @MainActor (Bool) -> Void
    ) {
        let alert = NSAlert()
        alert.messageText = "Nova Quest"
        alert.informativeText = message
        alert.addButton(withTitle: "OK")
        alert.addButton(withTitle: "Cancel")
        completionHandler(alert.runModal() == .alertFirstButtonReturn)
    }

    func webView(
        _ webView: WKWebView,
        runJavaScriptTextInputPanelWithPrompt prompt: String,
        defaultText: String?,
        initiatedByFrame frame: WKFrameInfo,
        completionHandler: @escaping @MainActor (String?) -> Void
    ) {
        let alert = NSAlert()
        alert.messageText = "Nova Quest"
        alert.informativeText = prompt
        let field = NSTextField(frame: NSRect(x: 0, y: 0, width: 320, height: 24))
        field.stringValue = defaultText ?? ""
        alert.accessoryView = field
        alert.addButton(withTitle: "OK")
        alert.addButton(withTitle: "Cancel")
        if alert.runModal() == .alertFirstButtonReturn {
            completionHandler(field.stringValue)
        } else {
            completionHandler(nil)
        }
    }

    // MARK: - Native Menu Bar

    private func buildMainMenu() {
        let mainMenu = NSMenu()

        // 1. Nova Quest App Menu
        let appMenuItem = NSMenuItem()
        let appMenu = NSMenu(title: "Nova Quest")
        appMenu.addItem(withTitle: "About Nova Quest", action: #selector(showAboutPanel), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "Preferences…", action: #selector(openPreferencesDialog), keyEquivalent: ",")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "Hide Nova Quest", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
        let hideOthers = appMenu.addItem(withTitle: "Hide Others", action: #selector(NSApplication.hideOtherApplications(_:)), keyEquivalent: "h")
        hideOthers.keyEquivalentModifierMask = [.command, .option]
        appMenu.addItem(withTitle: "Show All", action: #selector(NSApplication.unhideAllApplications(_:)), keyEquivalent: "")
        appMenu.addItem(.separator())
        appMenu.addItem(withTitle: "Quit Nova Quest", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        appMenuItem.submenu = appMenu
        mainMenu.addItem(appMenuItem)

        // 2. Edit Menu (ensures Cut/Copy/Paste/Select All work in WKWebView inputs & dialogs)
        let editMenuItem = NSMenuItem()
        let editMenu = NSMenu(title: "Edit")
        editMenu.addItem(withTitle: "Undo", action: Selector(("undo:")), keyEquivalent: "z")
        let redoItem = editMenu.addItem(withTitle: "Redo", action: Selector(("redo:")), keyEquivalent: "Z")
        redoItem.keyEquivalentModifierMask = [.command, .shift]
        editMenu.addItem(.separator())
        editMenu.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
        editMenu.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        editMenu.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
        editMenu.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        editMenuItem.submenu = editMenu
        mainMenu.addItem(editMenuItem)

        // 3. Navigate Menu
        let navMenuItem = NSMenuItem()
        let navMenu = NSMenu(title: "Navigate")

        let starSystemsParent = NSMenuItem(title: "Star Systems", action: nil, keyEquivalent: "")
        let starSystemsSubmenu = NSMenu(title: "Star Systems")
        let physicsItem = NSMenuItem(title: "Physics (KINETIC)", action: #selector(switchToPhysicsSystem), keyEquivalent: "p")
        physicsItem.keyEquivalentModifierMask = [.command, .shift]
        physicsItem.target = self
        starSystemsSubmenu.addItem(physicsItem)

        let historyItem = NSMenuItem(title: "World History (CHRONOS)", action: #selector(switchToWorldHistorySystem), keyEquivalent: "h")
        historyItem.keyEquivalentModifierMask = [.command, .shift]
        historyItem.target = self
        starSystemsSubmenu.addItem(historyItem)

        starSystemsParent.submenu = starSystemsSubmenu
        navMenu.addItem(starSystemsParent)
        navMenu.addItem(.separator())

        navMenu.addItem(withTitle: "Quest Map", action: #selector(navQuestMap), keyEquivalent: "1")
        navMenu.addItem(withTitle: "Coach Nova", action: #selector(navCoachNova), keyEquivalent: "2")
        navMenu.addItem(withTitle: "Vault / Codex", action: #selector(navFormulaVault), keyEquivalent: "3")
        navMenu.addItem(withTitle: "Hero Profile & Outpost", action: #selector(navHeroProfile), keyEquivalent: "4")
        navMenu.addItem(.separator())

        let moonsParent = NSMenuItem(title: "Jump to Moon", action: nil, keyEquivalent: "")
        let moonsSubmenu = NSMenu(title: "Jump to Moon")
        for (moonID, title) in moonMenuItems {
            let item = NSMenuItem(title: title, action: #selector(jumpToLevel(_:)), keyEquivalent: "")
            item.tag = moonID
            item.target = self
            moonsSubmenu.addItem(item)
        }
        moonsParent.submenu = moonsSubmenu
        navMenu.addItem(moonsParent)

        navMenu.addItem(.separator())
        let inAppSettings = navMenu.addItem(withTitle: "In-App Settings…", action: #selector(openInAppSettings), keyEquivalent: ",")
        inAppSettings.keyEquivalentModifierMask = [.command, .shift]
        navMenuItem.submenu = navMenu
        mainMenu.addItem(navMenuItem)

        // 4. Performance Menu (GT 750M / Late 2013 iMac Guards)
        let perfMenuItem = NSMenuItem()
        let perfMenu = NSMenu(title: "Performance")

        let ecoItem = NSMenuItem(title: "Eco 30fps Mode", action: #selector(toggleEcoMode), keyEquivalent: "e")
        ecoItem.state = ecoModeEnabled ? .on : .off
        ecoMenuItem = ecoItem
        perfMenu.addItem(ecoItem)

        let safeItem = NSMenuItem(title: "Force Safe 3D Mode (Canvas 2D)", action: #selector(toggleForceSafe3D), keyEquivalent: "")
        safeItem.state = forceSafe3DEnabled ? .on : .off
        safe3DMenuItem = safeItem
        perfMenu.addItem(safeItem)

        perfMenu.addItem(.separator())
        perfMenu.addItem(withTitle: "Toggle Sound Effects", action: #selector(toggleSoundEffects), keyEquivalent: "m")
        perfMenu.addItem(.separator())
        perfMenu.addItem(withTitle: "Reset Window Size (540 × 860)", action: #selector(resetWindowSize), keyEquivalent: "0")
        perfMenu.addItem(withTitle: "Reload Lab View", action: #selector(reloadWebView), keyEquivalent: "r")
        perfMenu.addItem(.separator())
        perfMenu.addItem(withTitle: "Open Progress Folder in Finder", action: #selector(openProgressFolder), keyEquivalent: "")

        perfMenuItem.submenu = perfMenu
        mainMenu.addItem(perfMenuItem)

        // 5. Window Menu
        let winMenuItem = NSMenuItem()
        let winMenu = NSMenu(title: "Window")
        let minItem = winMenu.addItem(withTitle: "Minimize", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
        minItem.keyEquivalentModifierMask = [.command, .option]
        winMenu.addItem(withTitle: "Zoom", action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
        winMenu.addItem(.separator())
        winMenu.addItem(withTitle: "Close", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
        winMenuItem.submenu = winMenu
        mainMenu.addItem(winMenuItem)

        // Ensure all custom menu items target self cleanly
        for menu in [appMenu, navMenu, perfMenu] {
            for item in menu.items where item.target == nil && item.action != nil {
                if item.action != #selector(NSApplication.hide(_:))
                    && item.action != #selector(NSApplication.hideOtherApplications(_:))
                    && item.action != #selector(NSApplication.unhideAllApplications(_:))
                    && item.action != #selector(NSApplication.terminate(_:)) {
                    item.target = self
                }
            }
        }

        NSApp.mainMenu = mainMenu
        NSApp.windowsMenu = winMenu
    }

    // MARK: - Menu Actions

    private func evalJS(_ js: String) {
        webView?.evaluateJavaScript(js, completionHandler: nil)
    }

    @objc private func showAboutPanel() {
        let alert = NSAlert()
        alert.messageText = "Nova Quest — Your Out-of-this-World Learning Tutor"
        alert.informativeText = """
        Version 3.0.0 (Native macOS AppKit + WKWebView)

        Explore multiple Star Systems — Physics (KINETIC) & World History (CHRONOS) — with interactive 3D labs & dioramas, visual comics, Vault & Codex, Daily Spark, Outpost customization, and Coach Nova AI.

        Tuned for Intel Late 2013 iMac (GT 750M 1 GB) with Eco 30fps Mode, Occlusion Auto-Pause, and Safe Canvas 2D 3D Fallback.
        """
        alert.alertStyle = .informational
        alert.addButton(withTitle: "Awesome")
        alert.runModal()
    }

    @objc private func openPreferencesDialog() {
        let alert = NSAlert()
        alert.messageText = "Nova Quest Preferences — Coach Nova API Key"
        alert.informativeText = "Enter your optional Google Gemini API key (BYOK) to enable live AI coaching in Nova Quest across Physics and World History. Leave blank to use built-in offline coaching. Stored locally in macOS UserDefaults."
        alert.alertStyle = .informational

        let container = NSView(frame: NSRect(x: 0, y: 0, width: 380, height: 54))
        let label = NSTextField(labelWithString: "Gemini API Key:")
        label.frame = NSRect(x: 0, y: 32, width: 380, height: 18)
        label.font = NSFont.systemFont(ofSize: 12, weight: .medium)

        let field = NSSecureTextField(frame: NSRect(x: 0, y: 4, width: 380, height: 24))
        field.placeholderString = "AIzaSy... (paste with ⌘V)"
        field.stringValue = savedApiKey

        container.addSubview(label)
        container.addSubview(field)
        alert.accessoryView = container

        alert.addButton(withTitle: "Save Key")
        alert.addButton(withTitle: "Clear Key")
        alert.addButton(withTitle: "Cancel")

        alert.window.initialFirstResponder = field
        let response = alert.runModal()

        if response == .alertFirstButtonReturn {
            savedApiKey = field.stringValue
            applyApiKeyToWeb(savedApiKey)
        } else if response == .alertSecondButtonReturn {
            savedApiKey = ""
            applyApiKeyToWeb("")
        }
    }

    private func applyApiKeyToWeb(_ key: String) {
        installBridgeScripts()
        let keyExpr = jsStringLiteral(key)
        evalJS("""
        (function() {
          window.__KINETIC_API_KEY__ = \(keyExpr);
          try {
            if (\(keyExpr)) {
              window.localStorage.setItem('kinetic_gemini_key', \(keyExpr));
            } else {
              window.localStorage.removeItem('kinetic_gemini_key');
            }
          } catch (_) {}
          if (typeof window.__kineticApplyApiKey === 'function') {
            window.__kineticApplyApiKey(\(keyExpr));
          }
        })();
        """)
    }

    @objc private func switchToPhysicsSystem() {
        evalJS("window.switchModule && window.switchModule('physics');")
    }

    @objc private func switchToWorldHistorySystem() {
        evalJS("window.switchModule && window.switchModule('world-history');")
    }

    @objc private func navQuestMap() {
        evalJS("window.switchNav && window.switchNav('map');")
    }

    @objc private func navCoachNova() {
        evalJS("window.switchNav && window.switchNav('nova');")
    }

    @objc private func navFormulaVault() {
        evalJS("window.switchNav && window.switchNav('vault');")
    }

    @objc private func navHeroProfile() {
        evalJS("window.switchNav && window.switchNav('profile');")
    }

    @objc private func jumpToLevel(_ sender: NSMenuItem) {
        let levelID = sender.tag
        guard (1...10).contains(levelID) else { return }
        evalJS("window.startLevel && window.startLevel(\(levelID));")
    }

    @objc private func openInAppSettings() {
        evalJS("window.openSettings && window.openSettings();")
    }

    @objc private func toggleEcoMode() {
        let next = !ecoModeEnabled
        ecoModeEnabled = next
        ecoMenuItem?.state = next ? .on : .off
        installBridgeScripts()
        evalJS("""
        window.__KINETIC_ECO_MODE__ = \(next ? "true" : "false");
        window.__kineticSetEcoMode && window.__kineticSetEcoMode(\(next ? "true" : "false"));
        """)
    }

    @objc private func toggleForceSafe3D() {
        let next = !forceSafe3DEnabled
        forceSafe3DEnabled = next
        safe3DMenuItem?.state = next ? .on : .off
        installBridgeScripts()
        evalJS("""
        window.__KINETIC_FORCE_SAFE_3D__ = \(next ? "true" : "false");
        window.__kineticSetForceSafe3D && window.__kineticSetForceSafe3D(\(next ? "true" : "false"));
        """)
        loadApp()
    }

    @objc private func toggleSoundEffects() {
        evalJS("window.toggleSound && window.toggleSound();")
    }

    @objc private func resetWindowSize() {
        window?.setContentSize(KineticDefaults.defaultSize)
        window?.center()
    }

    @objc private func reloadWebView() {
        installBridgeScripts()
        loadApp()
    }

    @objc private func openProgressFolder() {
        ensureSupportDirectory()
        NSWorkspace.shared.activateFileViewerSelecting([KineticPaths.supportDir])
    }
}

// Application Entry Point
MainActor.assumeIsolated {
    let app = NSApplication.shared
    app.setActivationPolicy(.regular)
    let delegate = KineticAppDelegate()
    app.delegate = delegate
    app.run()
}
