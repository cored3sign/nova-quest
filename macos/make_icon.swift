import Cocoa
import CoreGraphics
import Foundation

// Procedural high-resolution macOS AppIcon generator for Nova Quest.
// Renders an obsidian-to-midnight squircle with luminous cyan/violet/emerald star-system
// orbital rings, glowing electrons, and a golden star-spark nucleus across all required
// iconset sizes, then compiles AppIcon.icns using Apple's iconutil (with direct ICNS fallback).

private func rgba(_ hex: UInt32, alpha: CGFloat = 1.0) -> CGColor {
    let r = CGFloat((hex >> 16) & 0xFF) / 255.0
    let g = CGFloat((hex >> 8) & 0xFF) / 255.0
    let b = CGFloat(hex & 0xFF) / 255.0
    return CGColor(colorSpace: CGColorSpaceCreateDeviceRGB(), components: [r, g, b, alpha])!
}

private func makeRoundedRectPath(_ rect: CGRect, radius: CGFloat) -> CGPath {
    return CGPath(roundedRect: rect, cornerWidth: radius, cornerHeight: radius, transform: nil)
}

private func drawRadialGlow(
    in ctx: CGContext,
    center: CGPoint,
    radius: CGFloat,
    innerColor: CGColor,
    midColor: CGColor? = nil,
    outerColor: CGColor
) {
    let cs = CGColorSpaceCreateDeviceRGB()
    let colors: [CGColor]
    let locations: [CGFloat]
    if let mid = midColor {
        colors = [innerColor, mid, outerColor]
        locations = [0.0, 0.45, 1.0]
    } else {
        colors = [innerColor, outerColor]
        locations = [0.0, 1.0]
    }
    guard let grad = CGGradient(colorsSpace: cs, colors: colors as CFArray, locations: locations) else { return }
    ctx.drawRadialGradient(
        grad,
        startCenter: center,
        startRadius: 0,
        endCenter: center,
        endRadius: radius,
        options: [.drawsAfterEndLocation]
    )
}

private func drawOrbitalRing(
    in ctx: CGContext,
    center: CGPoint,
    rx: CGFloat,
    ry: CGFloat,
    angleDeg: CGFloat,
    glowColor: CGColor,
    strokeColor: CGColor,
    coreColor: CGColor,
    electronAngleDeg: CGFloat,
    electronColor: CGColor
) {
    let rad = angleDeg * .pi / 180.0
    let ellipseRect = CGRect(x: -rx, y: -ry, width: rx * 2.0, height: ry * 2.0)

    ctx.saveGState()
    ctx.translateBy(x: center.x, y: center.y)
    ctx.rotate(by: rad)

    // Wide soft outer halo
    ctx.setStrokeColor(glowColor)
    ctx.setLineWidth(38.0)
    ctx.addEllipse(in: ellipseRect)
    ctx.strokePath()

    // Mid luminous neon ring
    ctx.setStrokeColor(strokeColor)
    ctx.setLineWidth(18.0)
    ctx.addEllipse(in: ellipseRect)
    ctx.strokePath()

    // Crisp bright inner filament
    ctx.setStrokeColor(coreColor)
    ctx.setLineWidth(6.5)
    ctx.addEllipse(in: ellipseRect)
    ctx.strokePath()

    // Orbiting electron node along the ellipse
    let eRad = electronAngleDeg * .pi / 180.0
    let ex = cos(eRad) * rx
    let ey = sin(eRad) * ry
    let ePos = CGPoint(x: ex, y: ey)

    drawRadialGlow(
        in: ctx,
        center: ePos,
        radius: 62.0,
        innerColor: electronColor,
        midColor: electronColor.copy(alpha: 0.42),
        outerColor: electronColor.copy(alpha: 0.0)!
    )

    ctx.setFillColor(electronColor)
    ctx.fillEllipse(in: CGRect(x: ex - 22, y: ey - 22, width: 44, height: 44))

    ctx.setFillColor(rgba(0xFFFFFF, alpha: 0.96))
    ctx.fillEllipse(in: CGRect(x: ex - 10.5, y: ey - 10.5, width: 21, height: 21))

    ctx.restoreGState()
}

private func drawStarSpark(in ctx: CGContext, center: CGPoint, outerR: CGFloat, innerR: CGFloat) {
    let path = CGMutablePath()
    let points = 4
    for i in 0..<points {
        let a0 = CGFloat(i) * (.pi / 2.0) - (.pi / 2.0)
        let aMid = a0 + (.pi / 4.0)
        let aNext = a0 + (.pi / 2.0)

        let p0 = CGPoint(x: center.x + cos(a0) * outerR, y: center.y + sin(a0) * outerR)
        let pCtrl = CGPoint(x: center.x + cos(aMid) * innerR, y: center.y + sin(aMid) * innerR)
        let pNext = CGPoint(x: center.x + cos(aNext) * outerR, y: center.y + sin(aNext) * outerR)

        if i == 0 {
            path.move(to: p0)
        }
        path.addQuadCurve(to: pNext, control: pCtrl)
    }
    path.closeSubpath()

    ctx.saveGState()
    ctx.addPath(path)
    ctx.clip()

    let cs = CGColorSpaceCreateDeviceRGB()
    let colors = [rgba(0xFFFBEB, alpha: 1.0), rgba(0xFDE047, alpha: 1.0), rgba(0xF59E0B, alpha: 1.0)] as CFArray
    if let grad = CGGradient(colorsSpace: cs, colors: colors, locations: [0.0, 0.55, 1.0]) {
        ctx.drawLinearGradient(
            grad,
            start: CGPoint(x: center.x, y: center.y + outerR),
            end: CGPoint(x: center.x, y: center.y - outerR),
            options: []
        )
    }
    ctx.restoreGState()

    // Subtle bright rim on the star
    ctx.saveGState()
    ctx.addPath(path)
    ctx.setStrokeColor(rgba(0xFFFFFF, alpha: 0.72))
    ctx.setLineWidth(4.0)
    ctx.strokePath()
    ctx.restoreGState()
}

private func renderIconPNGData(pixelSize: Int, scaleFactor: Int) throws -> Data {
    let cs = CGColorSpaceCreateDeviceRGB()
    guard let ctx = CGContext(
        data: nil,
        width: pixelSize,
        height: pixelSize,
        bitsPerComponent: 8,
        bytesPerRow: pixelSize * 4,
        space: cs,
        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue
    ) else {
        throw NSError(domain: "KineticIcon", code: 1, userInfo: [NSLocalizedDescriptionKey: "Failed to create CGContext"])
    }

    ctx.setAllowsAntialiasing(true)
    ctx.setShouldAntialias(true)
    ctx.interpolationQuality = .high

    // Scale virtual 1024x1024 canvas to target pixel dimensions
    let scale = CGFloat(pixelSize) / 1024.0
    ctx.scaleBy(x: scale, y: scale)

    // macOS HIG icon tile geometry (824x824 centered within 1024x1024 canvas)
    let tileRect = CGRect(x: 100, y: 100, width: 824, height: 824)
    let cornerRadius: CGFloat = 186.0
    let tilePath = makeRoundedRectPath(tileRect, radius: cornerRadius)

    // 1. Soft grounding shadow behind squircle
    ctx.saveGState()
    ctx.setShadow(offset: CGSize(width: 0, height: -18), blur: 36, color: rgba(0x020617, alpha: 0.58))
    ctx.setFillColor(rgba(0x0B1020, alpha: 1.0))
    ctx.addPath(tilePath)
    ctx.fillPath()
    ctx.restoreGState()

    // 2. Clipped squircle interior
    ctx.saveGState()
    ctx.addPath(tilePath)
    ctx.clip()

    // Deep obsidian -> midnight indigo -> cosmic violet gradient
    let bgColors = [
        rgba(0x070B18, alpha: 1.0),
        rgba(0x0E1630, alpha: 1.0),
        rgba(0x191D47, alpha: 1.0)
    ] as CFArray
    if let bgGrad = CGGradient(colorsSpace: cs, colors: bgColors, locations: [0.0, 0.55, 1.0]) {
        ctx.drawLinearGradient(
            bgGrad,
            start: CGPoint(x: 120, y: 100),
            end: CGPoint(x: 920, y: 924),
            options: []
        )
    }

    // Ambient nebula glows (sky cyan top-left, electric violet bottom-right)
    drawRadialGlow(
        in: ctx,
        center: CGPoint(x: 270, y: 780),
        radius: 460,
        innerColor: rgba(0x38BDF8, alpha: 0.30),
        midColor: rgba(0x38BDF8, alpha: 0.09),
        outerColor: rgba(0x38BDF8, alpha: 0.0)
    )
    drawRadialGlow(
        in: ctx,
        center: CGPoint(x: 780, y: 240),
        radius: 480,
        innerColor: rgba(0x8B5CF6, alpha: 0.34),
        midColor: rgba(0x8B5CF6, alpha: 0.10),
        outerColor: rgba(0x8B5CF6, alpha: 0.0)
    )

    // Subtle deep-space starlight specks
    let stars: [(CGFloat, CGFloat, CGFloat, CGFloat)] = [
        (225, 815, 5.0, 0.55),
        (795, 790, 6.0, 0.65),
        (240, 235, 5.5, 0.48),
        (775, 250, 4.5, 0.52),
        (315, 740, 3.5, 0.38),
        (715, 310, 3.8, 0.42),
        (820, 560, 4.0, 0.35),
        (205, 520, 4.2, 0.36)
    ]
    for (sx, sy, sr, sa) in stars {
        ctx.setFillColor(rgba(0xE0F2FE, alpha: sa))
        ctx.fillEllipse(in: CGRect(x: sx - sr, y: sy - sr, width: sr * 2, height: sr * 2))
    }

    // Subtle concentric instrument dial ring
    ctx.saveGState()
    ctx.setStrokeColor(rgba(0x94A3B8, alpha: 0.10))
    ctx.setLineWidth(3.0)
    ctx.addEllipse(in: CGRect(x: 512 - 332, y: 512 - 332, width: 664, height: 664))
    ctx.strokePath()
    ctx.restoreGState()

    let center = CGPoint(x: 512, y: 512)

    // 3. Three tilted glowing orbital atom rings
    drawOrbitalRing(
        in: ctx,
        center: center,
        rx: 298,
        ry: 118,
        angleDeg: -28,
        glowColor: rgba(0x38BDF8, alpha: 0.22),
        strokeColor: rgba(0x38BDF8, alpha: 0.92),
        coreColor: rgba(0xE0F2FE, alpha: 0.95),
        electronAngleDeg: 32,
        electronColor: rgba(0x38BDF8, alpha: 1.0)
    )

    drawOrbitalRing(
        in: ctx,
        center: center,
        rx: 298,
        ry: 118,
        angleDeg: 32,
        glowColor: rgba(0x8B5CF6, alpha: 0.24),
        strokeColor: rgba(0xA78BFA, alpha: 0.92),
        coreColor: rgba(0xEDE9FE, alpha: 0.92),
        electronAngleDeg: 210,
        electronColor: rgba(0xC084FC, alpha: 1.0)
    )

    drawOrbitalRing(
        in: ctx,
        center: center,
        rx: 294,
        ry: 112,
        angleDeg: 90,
        glowColor: rgba(0x34D399, alpha: 0.18),
        strokeColor: rgba(0x34D399, alpha: 0.80),
        coreColor: rgba(0xD1FAE5, alpha: 0.90),
        electronAngleDeg: 68,
        electronColor: rgba(0x34D399, alpha: 1.0)
    )

    // 4. Golden Star-Spark Core
    drawRadialGlow(
        in: ctx,
        center: center,
        radius: 175,
        innerColor: rgba(0xFDE047, alpha: 0.72),
        midColor: rgba(0xF59E0B, alpha: 0.26),
        outerColor: rgba(0xF59E0B, alpha: 0.0)
    )
    drawStarSpark(in: ctx, center: center, outerR: 112, innerR: 26)

    // Hot white core center dot
    ctx.setFillColor(rgba(0xFFFFFF, alpha: 0.98))
    ctx.fillEllipse(in: CGRect(x: center.x - 16, y: center.y - 16, width: 32, height: 32))

    // 5. Subtle glassy top highlight reflection
    let glassPath = makeRoundedRectPath(CGRect(x: 116, y: 550, width: 792, height: 360), radius: 172)
    ctx.saveGState()
    ctx.addPath(glassPath)
    ctx.clip()
    let glassColors = [rgba(0xFFFFFF, alpha: 0.0), rgba(0xFFFFFF, alpha: 0.12)] as CFArray
    if let glassGrad = CGGradient(colorsSpace: cs, colors: glassColors, locations: [0.0, 1.0]) {
        ctx.drawLinearGradient(
            glassGrad,
            start: CGPoint(x: 512, y: 550),
            end: CGPoint(x: 512, y: 920),
            options: []
        )
    }
    ctx.restoreGState()

    ctx.restoreGState() // end squircle clip

    // 6. Crisp beveled rim stroke
    ctx.saveGState()
    let rimRect = tileRect.insetBy(dx: 4, dy: 4)
    let rimPath = makeRoundedRectPath(rimRect, radius: cornerRadius - 4)
    ctx.addPath(rimPath)
    ctx.setLineWidth(8.0)
    ctx.replacePathWithStrokedPath()
    ctx.clip()
    let rimColors = [
        rgba(0x38BDF8, alpha: 0.30),
        rgba(0xA78BFA, alpha: 0.24),
        rgba(0xFFFFFF, alpha: 0.42)
    ] as CFArray
    if let rimGrad = CGGradient(colorsSpace: cs, colors: rimColors, locations: [0.0, 0.5, 1.0]) {
        ctx.drawLinearGradient(
            rimGrad,
            start: CGPoint(x: 512, y: 100),
            end: CGPoint(x: 512, y: 924),
            options: []
        )
    }
    ctx.restoreGState()

    guard let cgImage = ctx.makeImage() else {
        throw NSError(domain: "KineticIcon", code: 2, userInfo: [NSLocalizedDescriptionKey: "Failed to make CGImage"])
    }
    let rep = NSBitmapImageRep(cgImage: cgImage)
    let logical = CGFloat(pixelSize) / CGFloat(scaleFactor)
    rep.size = NSSize(width: logical, height: logical)
    guard let pngData = rep.representation(using: .png, properties: [:]) else {
        throw NSError(domain: "KineticIcon", code: 3, userInfo: [NSLocalizedDescriptionKey: "Failed to encode PNG"])
    }
    return pngData
}

private func writeDirectICNS(chunks: [(String, Data)], to url: URL) throws {
    var payload = Data()
    for (osType, png) in chunks {
        let typeBytes = Array(osType.utf8)
        guard typeBytes.count == 4 else { continue }
        payload.append(contentsOf: typeBytes)
        var chunkLen = UInt32(8 + png.count).bigEndian
        withUnsafeBytes(of: &chunkLen) { payload.append(contentsOf: $0) }
        payload.append(png)
    }

    var fileData = Data()
    fileData.append(contentsOf: Array("icns".utf8))
    var totalLen = UInt32(8 + payload.count).bigEndian
    withUnsafeBytes(of: &totalLen) { fileData.append(contentsOf: $0) }
    fileData.append(payload)

    try fileData.write(to: url, options: .atomic)
}

// Entry point
let args = CommandLine.arguments
let outputPath = args.count > 1 ? args[1] : "AppIcon.icns"
let outputURL = URL(fileURLWithPath: outputPath).standardizedFileURL
let tempIconsetURL = outputURL.deletingLastPathComponent().appendingPathComponent("AppIcon.iconset")

let fm = FileManager.default
try? fm.removeItem(at: tempIconsetURL)
try fm.createDirectory(at: tempIconsetURL, withIntermediateDirectories: true)

// (iconset filename, pixel size, scale factor, Apple ICNS PNG OSType)
let specs: [(String, Int, Int, String)] = [
    ("icon_16x16.png", 16, 1, "icp4"),
    ("icon_16x16@2x.png", 32, 2, "ic11"),
    ("icon_32x32.png", 32, 1, "icp5"),
    ("icon_32x32@2x.png", 64, 2, "ic12"),
    ("icon_128x128.png", 128, 1, "ic07"),
    ("icon_128x128@2x.png", 256, 2, "ic13"),
    ("icon_256x256.png", 256, 1, "ic08"),
    ("icon_256x256@2x.png", 512, 2, "ic14"),
    ("icon_512x512.png", 512, 1, "ic09"),
    ("icon_512x512@2x.png", 1024, 2, "ic10")
]

do {
    var icnsChunks: [(String, Data)] = []
    for (filename, size, scaleFactor, osType) in specs {
        let pngData = try renderIconPNGData(pixelSize: size, scaleFactor: scaleFactor)
        try pngData.write(to: tempIconsetURL.appendingPathComponent(filename), options: .atomic)
        icnsChunks.append((osType, pngData))
    }

    var usedFallback = false
    let proc = Process()
    proc.executableURL = URL(fileURLWithPath: "/usr/bin/iconutil")
    proc.arguments = ["-c", "icns", tempIconsetURL.path, "-o", outputURL.path]
    proc.standardError = Pipe()
    try proc.run()
    proc.waitUntilExit()

    if proc.terminationStatus != 0 || !fm.fileExists(atPath: outputURL.path) {
        // Fallback for sandboxed/headless environments where iconutil XPC is unavailable
        try writeDirectICNS(chunks: icnsChunks, to: outputURL)
        usedFallback = true
    }

    try? fm.removeItem(at: tempIconsetURL)

    if usedFallback {
        print("Generated Nova Quest macOS icon (direct ICNS container): \(outputURL.path)")
    } else {
        print("Generated Nova Quest macOS icon (iconutil): \(outputURL.path)")
    }
} catch {
    try? fm.removeItem(at: tempIconsetURL)
    fputs("Failed to generate AppIcon.icns: \(error)\n", stderr)
    exit(1)
}
