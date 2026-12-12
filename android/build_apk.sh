#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
BUILD_DIR="$SCRIPT_DIR/build"
DELIVERABLES_DIR="$ROOT_DIR/deliverables"
OUT_APK="$DELIVERABLES_DIR/NovaQuest-Android9-MotoX4.apk"
LEGACY_APK="$DELIVERABLES_DIR/KINETIC-Android9-MotoX4.apk"

export JAVA_HOME="${JAVA_HOME:-/usr/local/opt/openjdk@21}"
export PATH="$JAVA_HOME/bin:$PATH"

ANDROID_SDK="${ANDROID_SDK:-/usr/local/share/android-commandlinetools}"
BUILD_TOOLS="$ANDROID_SDK/build-tools/34.0.0"
PLATFORM_JAR="$ANDROID_SDK/platforms/android-34/android.jar"
KEYSTORE="$SCRIPT_DIR/kinetic-signing.jks"

echo "==> Building Nova Quest Android APK (v3.4.0, minSdk 24, targetSdk 34, in-place upgrade for Moto X4 Android 9)"

if [ ! -f "$DIST_DIR/index.html" ]; then
  echo "ERROR: $DIST_DIR/index.html not found. Run 'npm run build' first." >&2
  exit 1
fi

for tool in "$BUILD_TOOLS/aapt2" "$BUILD_TOOLS/d8" "$BUILD_TOOLS/zipalign" "$BUILD_TOOLS/apksigner" "$JAVA_HOME/bin/javac" "$JAVA_HOME/bin/keytool"; do
  if [ ! -x "$tool" ]; then
    echo "ERROR: Required Android/Java tool not found or not executable: $tool" >&2
    exit 1
  fi
done

if [ ! -f "$PLATFORM_JAR" ]; then
  echo "ERROR: Android platform jar not found: $PLATFORM_JAR" >&2
  exit 1
fi

echo "==> [1/8] Generating crisp Android launcher icons (mdpi..xxxhdpi)..."
python3 "$SCRIPT_DIR/make_icons.py"

echo "==> [2/8] Staging offline web bundle into assets/web/..."
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/assets/web" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex" "$DELIVERABLES_DIR"
cp -R "$DIST_DIR/." "$BUILD_DIR/assets/web/"

echo "==> [3/8] Compiling Android resources with aapt2..."
"$BUILD_TOOLS/aapt2" compile \
  --dir "$SCRIPT_DIR/res" \
  -o "$BUILD_DIR/compiled_res.zip"

echo "==> [4/8] Linking resources, manifest, and web assets..."
"$BUILD_TOOLS/aapt2" link \
  -I "$PLATFORM_JAR" \
  --manifest "$SCRIPT_DIR/AndroidManifest.xml" \
  -A "$BUILD_DIR/assets" \
  --java "$BUILD_DIR/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  --version-code 8 \
  --version-name "3.4.0" \
  -o "$BUILD_DIR/unsigned-unaligned.apk" \
  "$BUILD_DIR/compiled_res.zip"

echo "==> [5/8] Compiling Java 8 Android activity..."
"$JAVA_HOME/bin/javac" \
  --release 8 \
  -Xlint:deprecation \
  -Xlint:-options \
  -cp "$PLATFORM_JAR" \
  -d "$BUILD_DIR/classes" \
  "$BUILD_DIR/gen/com/kinetic/physics/R.java" \
  "$SCRIPT_DIR/src/com/kinetic/physics/MainActivity.java"

echo "==> [6/8] Converting bytecode to Android 9-compatible DEX (min-api 24)..."
CLASS_FILES=()
while IFS= read -r -d '' f; do
  CLASS_FILES+=("$f")
done < <(find "$BUILD_DIR/classes" -name '*.class' -print0)

"$BUILD_TOOLS/d8" \
  --min-api 24 \
  --lib "$PLATFORM_JAR" \
  --output "$BUILD_DIR/dex" \
  "${CLASS_FILES[@]}"

echo "==> [7/8] Packaging classes.dex & running zipalign..."
zip -uj "$BUILD_DIR/unsigned-unaligned.apk" "$BUILD_DIR/dex/classes.dex" >/dev/null
"$BUILD_TOOLS/zipalign" -f -p 4 \
  "$BUILD_DIR/unsigned-unaligned.apk" \
  "$BUILD_DIR/unsigned-aligned.apk"

echo "==> [8/8] Signing APK (v1 JAR + v2 APK Signature Scheme)..."
if [ ! -f "$KEYSTORE" ]; then
  echo "    Creating persistent signing keystore at $KEYSTORE..."
  "$JAVA_HOME/bin/keytool" -genkeypair \
    -keystore "$KEYSTORE" \
    -storetype PKCS12 \
    -alias kinetic \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -storepass kinetic2026 \
    -keypass kinetic2026 \
    -dname "CN=KINETIC Physics, OU=Education, O=KINETIC, L=Home, S=CA, C=US"
fi

rm -f "$OUT_APK" "$OUT_APK.idsig" "$LEGACY_APK" "$LEGACY_APK.idsig"
"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias kinetic \
  --ks-pass pass:kinetic2026 \
  --key-pass pass:kinetic2026 \
  --min-sdk-version 24 \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v4-signing-enabled false \
  --out "$OUT_APK" \
  "$BUILD_DIR/unsigned-aligned.apk"
rm -f "$OUT_APK.idsig"

echo "==> Verifying signed APK..."
"$BUILD_TOOLS/apksigner" verify --verbose "$OUT_APK"
ls -lh "$OUT_APK"

echo ""
echo "SUCCESS: Built $OUT_APK"
echo "In-place upgrade on Moto X4 (Android 9, preserves all progress): adb install -r \"$OUT_APK\""
