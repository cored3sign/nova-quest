#!/usr/bin/env python3
"""
Procedural PNG launcher icon generator for KINETIC (Android).
Uses ONLY the Python 3 standard library (math, os, struct, zlib) — zero PIL dependency.
Generates crisp anti-aliased RGBA mipmap icons across mdpi..xxxhdpi:
  - ic_launcher.png (squircle)
  - ic_launcher_round.png (circular)
  - ic_launcher_foreground.png (Android 8/9+ adaptive icon foreground layer)
"""

import math
import os
import struct
import zlib


def _png_chunk(chunk_type: bytes, data: bytes) -> bytes:
    crc = zlib.crc32(chunk_type)
    crc = zlib.crc32(data, crc) & 0xFFFFFFFF
    return struct.pack(">I", len(data)) + chunk_type + data + struct.pack(">I", crc)


def write_png_rgba(path: str, width: int, height: int, pixels: bytearray) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    raw = bytearray()
    stride = width * 4
    for y in range(height):
        raw.append(0)  # filter type 0 (None)
        start = y * stride
        raw.extend(pixels[start:start + stride])
    compressed = zlib.compress(bytes(raw), level=6)
    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    png = (
        b"\x89PNG\r\n\x1a\n"
        + _png_chunk(b"IHDR", ihdr)
        + _png_chunk(b"IDAT", compressed)
        + _png_chunk(b"IEND", b"")
    )
    with open(path, "wb") as f:
        f.write(png)


def clamp01(v: float) -> float:
    return 0.0 if v < 0.0 else (1.0 if v > 1.0 else v)


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    t = clamp01((x - edge0) / (edge1 - edge0))
    return t * t * (3.0 - 2.0 * t)


def render_master(size: int, mode: str) -> bytearray:
    """
    Render KINETIC icon master buffer.
    mode:
      - 'squircle': full obsidian squircle icon with subtle rim
      - 'round': full obsidian circular icon with subtle rim
      - 'foreground': transparent canvas with artwork sized for Android adaptive 66/108 safe zone
    """
    buf = bytearray(size * size * 4)
    inv_half = 2.0 / float(size)
    aa = 2.6 / float(size)

    # Artwork scale: adaptive foreground keeps elements cleanly inside central 64% safe zone
    art_scale = 0.62 if mode == "foreground" else 0.90
    inv_art = 1.0 / art_scale

    # Precompute rotated orbital ring parameters: (cos, sin, rx, ry, r, g, b, e_x, e_y, er, eg, eb)
    ring_specs = [
        (-28.0, 0.72, 0.285, 56.0, 189.0, 248.0, 32.0, 56.0, 189.0, 248.0),
        (32.0, 0.72, 0.285, 167.0, 139.0, 250.0, 210.0, 192.0, 132.0, 252.0),
        (90.0, 0.70, 0.265, 52.0, 211.0, 153.0, 68.0, 52.0, 211.0, 153.0),
    ]
    rings = []
    for deg, rx, ry, cr, cg, cb, edeg, er, eg, eb in ring_specs:
        rad = math.radians(deg)
        c, s = math.cos(rad), math.sin(rad)
        erad = math.radians(edeg)
        # Electron center in artwork coordinates
        elx = math.cos(erad) * rx
        ely = math.sin(erad) * ry
        ex = elx * c - ely * s
        ey = elx * s + ely * c
        rings.append((c, s, 1.0 / rx, 1.0 / ry, cr, cg, cb, ex, ey, er, eg, eb))

    # Subtle background starlight points in artwork coordinates
    bg_stars = [
        (-0.62, -0.60, 0.020),
        (0.60, -0.56, 0.022),
        (-0.58, 0.58, 0.019),
        (0.58, 0.54, 0.018),
    ]

    idx = 0
    for py in range(size):
        ny = (py + 0.5) * inv_half - 1.0  # -1..1 top to bottom
        ay = ny * inv_art

        for px in range(size):
            nx = (px + 0.5) * inv_half - 1.0  # -1..1 left to right
            ax = nx * inv_art

            # 1. Outer shape mask for squircle / round
            mask = 1.0
            rim = 0.0
            if mode == "round":
                dist = math.hypot(nx, ny)
                mask = 1.0 - smoothstep(0.92 - aa, 0.92 + aa, dist)
                if mask <= 0.001:
                    buf[idx] = 0
                    buf[idx + 1] = 0
                    buf[idx + 2] = 0
                    buf[idx + 3] = 0
                    idx += 4
                    continue
                rim = smoothstep(0.875, 0.905, dist) * (1.0 - smoothstep(0.905, 0.925, dist))
            elif mode == "squircle":
                # Smooth superellipse / rounded box SDF
                bx = abs(nx) - 0.56
                by = abs(ny) - 0.56
                qx = bx if bx > 0.0 else 0.0
                qy = by if by > 0.0 else 0.0
                sdf = math.hypot(qx, qy) + min(max(bx, by), 0.0) - 0.36
                mask = 1.0 - smoothstep(-aa, aa, sdf)
                if mask <= 0.001:
                    buf[idx] = 0
                    buf[idx + 1] = 0
                    buf[idx + 2] = 0
                    buf[idx + 3] = 0
                    idx += 4
                    continue
                rim = smoothstep(-0.045, -0.012, sdf) * (1.0 - smoothstep(-0.012, 0.006, sdf))

            # 2. Base background (obsidian -> midnight gradient + nebula glow)
            if mode == "foreground":
                r = 0.0
                g = 0.0
                b = 0.0
                fg_alpha = 0.0
            else:
                t = clamp01(0.5 + 0.38 * nx - 0.38 * ny)
                r = 8.0 + 18.0 * t
                g = 12.0 + 17.0 * t
                b = 26.0 + 46.0 * t

                # Top-left cyan nebula glow
                d_cyan = (nx + 0.52) ** 2 + (ny + 0.54) ** 2
                g_cyan = math.exp(-d_cyan * 1.85) * 0.28
                r += 56.0 * g_cyan
                g += 189.0 * g_cyan
                b += 248.0 * g_cyan

                # Bottom-right violet nebula glow
                d_vio = (nx - 0.54) ** 2 + (ny - 0.52) ** 2
                g_vio = math.exp(-d_vio * 1.75) * 0.32
                r += 139.0 * g_vio
                g += 92.0 * g_vio
                b += 246.0 * g_vio

                # Subtle specular top sheen
                if ny < -0.05:
                    sheen = clamp01((-ny - 0.05) * 0.14)
                    r += 255.0 * sheen
                    g += 255.0 * sheen
                    b += 255.0 * sheen

                # Tiny deep-space stars
                for sx, sy, sr in bg_stars:
                    ds = math.hypot(ax - sx, ay - sy)
                    if ds < sr * 2.5:
                        st = math.exp(-(ds / sr) ** 2) * 0.55
                        r += 224.0 * st
                        g += 242.0 * st
                        b += 254.0 * st

                fg_alpha = 1.0

            # 3. Three tilted luminous orbital rings + glowing electrons
            a_dist = math.hypot(ax, ay)
            if a_dist < 1.15:
                for c, s, irx, iry, cr, cg, cb, ex, ey, er, eg, eb in rings:
                    # Rotate into ellipse local frame
                    lx = ax * c + ay * s
                    ly = -ax * s + ay * c
                    ux = lx * irx
                    uy = ly * iry
                    el = math.hypot(ux, uy)
                    # Approximate Euclidean distance to ellipse curve
                    if el > 0.001:
                        grad = math.hypot(ux * irx, uy * iry)
                        edist = abs(el - 1.0) * el / (grad if grad > 1e-4 else 1.0)
                    else:
                        edist = 1.0

                    if edist < 0.16:
                        glow = math.exp(-(edist / 0.068) ** 2) * 0.30
                        core = 1.0 - smoothstep(0.022, 0.044, edist)
                        filament = 1.0 - smoothstep(0.007, 0.020, edist)

                        ring_a = clamp01(glow + core * 0.88)
                        if mode == "foreground":
                            # Additive luminous blend over transparent background
                            r = min(255.0, r + cr * (glow + core * 0.92) + 240.0 * filament * 0.45)
                            g = min(255.0, g + cg * (glow + core * 0.92) + 248.0 * filament * 0.45)
                            b = min(255.0, b + cb * (glow + core * 0.92) + 255.0 * filament * 0.45)
                            fg_alpha = max(fg_alpha, clamp01(ring_a + filament * 0.5))
                        else:
                            r = r * (1.0 - core * 0.72) + cr * (glow + core * 0.90) + 235.0 * filament * 0.45
                            g = g * (1.0 - core * 0.72) + cg * (glow + core * 0.90) + 245.0 * filament * 0.45
                            b = b * (1.0 - core * 0.72) + cb * (glow + core * 0.90) + 255.0 * filament * 0.45

                    # Electron orb
                    de = math.hypot(ax - ex, ay - ey)
                    if de < 0.22:
                        eglow = math.exp(-(de / 0.090) ** 2) * 0.65
                        ebody = 1.0 - smoothstep(0.048, 0.064, de)
                        ecore = 1.0 - smoothstep(0.022, 0.036, de)
                        if mode == "foreground":
                            r = min(255.0, r + er * (eglow + ebody) + 255.0 * ecore)
                            g = min(255.0, g + eg * (eglow + ebody) + 255.0 * ecore)
                            b = min(255.0, b + eb * (eglow + ebody) + 255.0 * ecore)
                            fg_alpha = max(fg_alpha, clamp01(eglow + ebody))
                        else:
                            r = r * (1.0 - ebody) + er * (eglow + ebody) + 255.0 * ecore * 0.92
                            g = g * (1.0 - ebody) + eg * (eglow + ebody) + 255.0 * ecore * 0.92
                            b = b * (1.0 - ebody) + eb * (eglow + ebody) + 255.0 * ecore * 0.92

                # 4. Central golden 4-point star-spark nucleus
                if a_dist < 0.46:
                    # Warm golden aura
                    aura = math.exp(-(a_dist / 0.24) ** 2) * 0.68
                    # Astroid / 4-point diamond spark metric: (|x|^0.62 + |y|^0.62)
                    star_m = (abs(ax) ** 0.62) + (abs(ay) ** 0.62)
                    star_edge = 0.28 ** 0.62
                    star_fill = 1.0 - smoothstep(star_edge - 0.045, star_edge + 0.025, star_m)
                    core_dot = 1.0 - smoothstep(0.035, 0.068, a_dist)

                    if mode == "foreground":
                        r = min(255.0, r + 251.0 * aura + 254.0 * star_fill + 255.0 * core_dot)
                        g = min(255.0, g + 185.0 * aura + 224.0 * star_fill + 252.0 * core_dot)
                        b = min(255.0, b + 36.0 * aura + 71.0 * star_fill + 235.0 * core_dot)
                        fg_alpha = max(fg_alpha, clamp01(aura * 0.85 + star_fill + core_dot))
                    else:
                        r = r * (1.0 - star_fill * 0.9) + 251.0 * aura * 0.85 + 253.0 * star_fill + 255.0 * core_dot * 0.45
                        g = g * (1.0 - star_fill * 0.9) + 185.0 * aura * 0.80 + 215.0 * star_fill + 250.0 * core_dot * 0.55
                        b = b * (1.0 - star_fill * 0.9) + 36.0 * aura * 0.55 + 65.0 * star_fill + 230.0 * core_dot * 0.80

            # 5. Beveled rim highlight (squircle & round)
            if rim > 0.001:
                top_weight = clamp01(0.55 - ny * 0.45)
                r += (110.0 + 135.0 * top_weight) * rim * 0.42
                g += (185.0 + 65.0 * top_weight) * rim * 0.42
                b += (250.0 + 5.0 * top_weight) * rim * 0.46

            alpha = (fg_alpha if mode == "foreground" else mask)
            # For transparent foreground, convert additive RGB to non-premultiplied straight RGBA
            if mode == "foreground" and alpha > 0.004:
                inv_a = 1.0 / max(alpha, 0.35)
                r = min(255.0, r * inv_a)
                g = min(255.0, g * inv_a)
                b = min(255.0, b * inv_a)

            buf[idx] = int(min(255.0, max(0.0, r)))
            buf[idx + 1] = int(min(255.0, max(0.0, g)))
            buf[idx + 2] = int(min(255.0, max(0.0, b)))
            buf[idx + 3] = int(min(255.0, max(0.0, alpha * 255.0)))
            idx += 4

    return buf


def resize_rgba(src: bytearray, sw: int, sh: int, dw: int, dh: int) -> bytearray:
    """High-quality bilinear / box-averaged RGBA resizer (premultiplied alpha safe)."""
    if sw == dw and sh == dh:
        return bytearray(src)
    dst = bytearray(dw * dh * 4)
    scale_x = float(sw) / float(dw)
    scale_y = float(sh) / float(dh)

    if scale_x >= 1.5 and scale_y >= 1.5:
        # Area box filter for crisp downsampling
        idx = 0
        for y in range(dh):
            y0 = int(y * scale_y)
            y1 = min(sh, max(y0 + 1, int(math.ceil((y + 1) * scale_y))))
            for x in range(dw):
                x0 = int(x * scale_x)
                x1 = min(sw, max(x0 + 1, int(math.ceil((x + 1) * scale_x))))
                sr = sg = sb = sa = 0.0
                count = 0
                for sy in range(y0, y1):
                    row = sy * sw * 4
                    for sx in range(x0, x1):
                        p = row + sx * 4
                        a = src[p + 3] / 255.0
                        sr += src[p] * a
                        sg += src[p + 1] * a
                        sb += src[p + 2] * a
                        sa += a
                        count += 1
                avg_a = sa / count if count else 0.0
                if avg_a > 1e-4:
                    dst[idx] = int(min(255.0, sr / sa))
                    dst[idx + 1] = int(min(255.0, sg / sa))
                    dst[idx + 2] = int(min(255.0, sb / sa))
                    dst[idx + 3] = int(min(255.0, avg_a * 255.0))
                idx += 4
        return dst

    # Premultiplied bilinear interpolation
    idx = 0
    for y in range(dh):
        fy = (y + 0.5) * scale_y - 0.5
        y0 = max(0, min(sh - 1, int(math.floor(fy))))
        y1 = min(sh - 1, y0 + 1)
        wy = clamp01(fy - y0)
        row0 = y0 * sw * 4
        row1 = y1 * sw * 4
        for x in range(dw):
            fx = (x + 0.5) * scale_x - 0.5
            x0 = max(0, min(sw - 1, int(math.floor(fx))))
            x1 = min(sw - 1, x0 + 1)
            wx = clamp01(fx - x0)

            p00 = row0 + x0 * 4
            p10 = row0 + x1 * 4
            p01 = row1 + x0 * 4
            p11 = row1 + x1 * 4

            w00 = (1.0 - wx) * (1.0 - wy)
            w10 = wx * (1.0 - wy)
            w01 = (1.0 - wx) * wy
            w11 = wx * wy

            a00 = src[p00 + 3] / 255.0
            a10 = src[p10 + 3] / 255.0
            a01 = src[p01 + 3] / 255.0
            a11 = src[p11 + 3] / 255.0

            a = a00 * w00 + a10 * w10 + a01 * w01 + a11 * w11
            if a > 1e-4:
                pr = src[p00] * a00 * w00 + src[p10] * a10 * w10 + src[p01] * a01 * w01 + src[p11] * a11 * w11
                pg = src[p00 + 1] * a00 * w00 + src[p10 + 1] * a10 * w10 + src[p01 + 1] * a01 * w01 + src[p11 + 1] * a11 * w11
                pb = src[p00 + 2] * a00 * w00 + src[p10 + 2] * a10 * w10 + src[p01 + 2] * a01 * w01 + src[p11 + 2] * a11 * w11
                dst[idx] = int(min(255.0, pr / a))
                dst[idx + 1] = int(min(255.0, pg / a))
                dst[idx + 2] = int(min(255.0, pb / a))
                dst[idx + 3] = int(min(255.0, a * 255.0))
            idx += 4
    return dst


def main() -> None:
    script_dir = os.path.dirname(os.path.abspath(__file__))
    res_dir = os.path.join(script_dir, "res")

    densities = [
        ("mipmap-mdpi", 48, 108),
        ("mipmap-hdpi", 72, 162),
        ("mipmap-xhdpi", 96, 216),
        ("mipmap-xxhdpi", 144, 324),
        ("mipmap-xxxhdpi", 192, 432),
    ]

    master_legacy = 192
    master_fg = 216

    sq_master = render_master(master_legacy, "squircle")
    rd_master = render_master(master_legacy, "round")
    fg_master = render_master(master_fg, "foreground")

    for folder, legacy_px, fg_px in densities:
        out_dir = os.path.join(res_dir, folder)
        write_png_rgba(
            os.path.join(out_dir, "ic_launcher.png"),
            legacy_px,
            legacy_px,
            resize_rgba(sq_master, master_legacy, master_legacy, legacy_px, legacy_px),
        )
        write_png_rgba(
            os.path.join(out_dir, "ic_launcher_round.png"),
            legacy_px,
            legacy_px,
            resize_rgba(rd_master, master_legacy, master_legacy, legacy_px, legacy_px),
        )
        write_png_rgba(
            os.path.join(out_dir, "ic_launcher_foreground.png"),
            fg_px,
            fg_px,
            resize_rgba(fg_master, master_fg, master_fg, fg_px, fg_px),
        )

    print("Generated Android mipmap icons (mdpi..xxxhdpi) in", res_dir)


if __name__ == "__main__":
    main()
