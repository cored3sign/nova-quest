#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
BUILD_DIR="$SCRIPT_DIR/build"
DELIVERABLES_DIR="$ROOT_DIR/deliverables"
APP_BUNDLE="$DELIVERABLES_DIR/Nova Quest.app"
LEGACY_APP_BUNDLE="$DELIVERABLES_DIR/KINETIC.app"

TARGET_TRIPLE="x86_64-apple-macosx14.0"

echo "==> Building Nova Quest native macOS app ($TARGET_TRIPLE)"

if [ ! -f "$DIST_DIR/index.html" ]; then
  echo "ERROR: $DIST_DIR/index.html not found. Run 'npm run build' first." >&2
  exit 1
fi

rm -rf "$BUILD_DIR" "$APP_BUNDLE" "$LEGACY_APP_BUNDLE"
mkdir -p "$BUILD_DIR/module-cache" "$DELIVERABLES_DIR"

echo "==> [1/5] Generating high-resolution macOS AppIcon.icns..."
swiftc -O -module-cache-path "$BUILD_DIR/module-cache" "$SCRIPT_DIR/make_icon.swift" -framework Cocoa -o "$BUILD_DIR/make_icon"
"$BUILD_DIR/make_icon" "$BUILD_DIR/AppIcon.icns"

echo "==> [2/5] Compiling native Swift 6 AppKit + WKWebView shell..."
swiftc \
  -target "$TARGET_TRIPLE" \
  -swift-version 6 \
  -O \
  -module-cache-path "$BUILD_DIR/module-cache" \
  -framework Cocoa \
  -framework WebKit \
  "$SCRIPT_DIR/main.swift" \
  -o "$BUILD_DIR/NovaQuest"

echo "==> [3/5] Assembling $APP_BUNDLE..."
mkdir -p "$APP_BUNDLE/Contents/MacOS" "$APP_BUNDLE/Contents/Resources/web"
cp "$BUILD_DIR/NovaQuest" "$APP_BUNDLE/Contents/MacOS/NovaQuest"
chmod +x "$APP_BUNDLE/Contents/MacOS/NovaQuest"
cp "$BUILD_DIR/AppIcon.icns" "$APP_BUNDLE/Contents/Resources/AppIcon.icns"
cp -R "$DIST_DIR/." "$APP_BUNDLE/Contents/Resources/web/"

cat > "$APP_BUNDLE/Contents/Info.plist" << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleDevelopmentRegion</key>
  <string>en</string>
  <key>CFBundleDisplayName</key>
  <string>Nova Quest</string>
  <key>CFBundleExecutable</key>
  <string>NovaQuest</string>
  <key>CFBundleIconFile</key>
  <string>AppIcon</string>
  <key>CFBundleIdentifier</key>
  <string>com.novaquest.physics.macos</string>
  <key>CFBundleInfoDictionaryVersion</key>
  <string>6.0</string>
  <key>CFBundleName</key>
  <string>Nova Quest</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleShortVersionString</key>
  <string>7.0.0</string>
  <key>CFBundleVersion</key>
  <string>23</string>
  <key>LSApplicationCategoryType</key>
  <string>public.app-category.education</string>
  <key>LSMinimumSystemVersion</key>
  <string>14.0</string>
  <key>NSHighResolutionCapable</key>
  <true/>
  <key>NSSupportsAutomaticGraphicsSwitching</key>
  <true/>
  <key>NSPrincipalClass</key>
  <string>NSApplication</string>
  <key>NSAppTransportSecurity</key>
  <dict>
    <key>NSAllowsArbitraryLoads</key>
    <false/>
  </dict>
</dict>
</plist>
EOF

echo "==> [4/5] Ad-hoc signing Nova Quest.app..."
codesign --force --deep --sign - "$APP_BUNDLE"

echo "==> [5/5] Verifying binary & bundle..."
file "$APP_BUNDLE/Contents/MacOS/NovaQuest"
lipo -info "$APP_BUNDLE/Contents/MacOS/NovaQuest"
codesign --verify --deep --strict --verbose=1 "$APP_BUNDLE"
du -sh "$APP_BUNDLE"

echo ""
echo "SUCCESS: Built $APP_BUNDLE"
echo "Launch with: open \"$APP_BUNDLE\""
