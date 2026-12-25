"""Draws the logo: the moon in a window at dawn.

Writes the SVG for the pages and the vectors for the Android app. The PNG
files are pictures of the SVG (see README).
"""

import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def n(value: float) -> str:
    return f"{value:.2f}".rstrip("0").rstrip(".")


def arch(half: float, spring: float, apex: float, cx: float = 256, foot: float = 432) -> str:
    """A pointed arch with softly curved shoulders."""
    h = spring - apex
    return (
        f"M{n(cx - half)} {n(foot)}V{n(spring)}"
        f"C{n(cx - half)} {n(spring - h * 0.5)} {n(cx - half * 0.52)} {n(spring - h * 0.74)} {n(cx)} {n(apex)}"
        f"C{n(cx + half * 0.52)} {n(spring - h * 0.74)} {n(cx + half)} {n(spring - h * 0.5)} {n(cx + half)} {n(spring)}"
        f"V{n(foot)}Z"
    )


def crescent(cx: float, cy: float, r: float) -> str:
    """A circle with a smaller one taken out."""
    s, ox, oy = r * 0.8, cx + r * 0.38, cy - r * 0.14
    d = math.hypot(ox - cx, oy - cy)
    a = (r * r - s * s + d * d) / (2 * d)
    h = math.sqrt(r * r - a * a)
    ux, uy = (ox - cx) / d, (oy - cy) / d
    px, py = cx + a * ux, cy + a * uy
    return (
        f"M{n(px - h * uy)} {n(py + h * ux)}A{n(r)} {n(r)} 0 1 1 {n(px + h * uy)} {n(py - h * ux)}"
        f"A{n(s)} {n(s)} 0 1 0 {n(px - h * uy)} {n(py + h * ux)}Z"
    )


WINDOW, LINE, MOON = arch(140, 254, 58), arch(112, 262, 98), crescent(246, 262, 66)
GOLD = [(0, "#fff1c9"), (0.5, "#e8c374"), (1, "#bd8a3c")]
DAWN = [(0, "#0c3b30"), (0.6, "#2d7d66"), (1, "#f2d594")]
GROUND = [(0, "#1f6b57"), (0.55, "#0f4337"), (1, "#08261f")]


def stops(colours: list[tuple[float, str]]) -> str:
    return "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in colours)


def svg(corner: int, scale: float = 1) -> str:
    away = n(256 * (1 - scale))
    move = f' transform="translate({away} {away}) scale({scale})"' if scale != 1 else ""
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>'
        f'<linearGradient id="a" x1="0" y1="0" x2="1" y2="1">{stops(GROUND)}</linearGradient>'
        '<radialGradient id="b" cx=".5" cy=".36" r=".62"><stop offset="0" stop-color="#5fb397" stop-opacity=".55"/><stop offset="1" stop-color="#5fb397" stop-opacity="0"/></radialGradient>'
        f'<linearGradient id="c" gradientUnits="userSpaceOnUse" x1="130" y1="90" x2="390" y2="430">{stops(GOLD)}</linearGradient>'
        f'<linearGradient id="d" x1="0" y1="0" x2="0" y2="1">{stops(DAWN)}</linearGradient></defs>'
        f'<rect width="512" height="512" rx="{corner}" fill="url(#a)"/><rect width="512" height="512" rx="{corner}" fill="url(#b)"/>'
        f'<g{move} stroke-linejoin="round"><path d="{WINDOW}" fill="url(#d)" stroke="url(#c)" stroke-width="16"/>'
        f'<path d="{LINE}" fill="none" stroke="#f0d391" stroke-opacity=".38" stroke-width="5"/>'
        f'<path d="{MOON}" fill="#fbe9bd"/></g></svg>\n'
    )


HEAD = '<?xml version="1.0" encoding="utf-8"?>\n'
SPACE = 'xmlns:android="http://schemas.android.com/apk/res/android"'


def gradient(kind: str, points: str, colours: list[tuple[float, str]]) -> str:
    items = "".join(f'\n                    <item android:offset="{o}" android:color="{c.upper()}" />' for o, c in colours)
    return f"""
            <aapt:attr name="android:{kind}">
                <gradient {points} android:type="linear">{items}
                </gradient>
            </aapt:attr>"""


def vector(size: int, view: int, scale: float, body: str, note: str) -> str:
    # The mark's middle stands in the middle of the space.
    x, y = n(view / 2 - 256 * scale), n(view / 2 - 246 * scale)
    return (
        f"{HEAD}<!-- {note} Drawn by scripts/build-logo.py. -->\n<vector {SPACE}\n"
        '    xmlns:aapt="http://schemas.android.com/aapt"\n'
        f'    android:width="{size}dp"\n    android:height="{size}dp"\n    android:viewportWidth="{view}"\n    android:viewportHeight="{view}">\n'
        f'    <group android:scaleX="{scale:.5f}" android:scaleY="{scale:.5f}" android:translateX="{x}" android:translateY="{y}">{body}\n    </group>\n</vector>\n'
    )


def launcher() -> str:
    # 72 of the 108 units are seen; the rest is room for the phone's mask.
    sky = gradient("fillColor", 'android:startX="256" android:startY="58" android:endX="256" android:endY="432"', DAWN)
    gold = gradient("strokeColor", 'android:startX="130" android:startY="90" android:endX="390" android:endY="430"', GOLD)
    body = (
        f'\n        <path android:pathData="{WINDOW}" android:strokeWidth="16" android:strokeLineJoin="round">{sky}{gold}\n        </path>'
        f'\n        <path android:pathData="{LINE}" android:strokeWidth="5" android:strokeColor="#61F0D391" android:strokeLineJoin="round" />'
        f'\n        <path android:pathData="{MOON}" android:fillColor="#FBE9BD" />'
    )
    return vector(108, 108, 72 / 512 * 0.94, body, "The window and the moon.")


def plain(size: int, view: int, scale: float, line: int, note: str) -> str:
    moon = crescent(244, 268, 78)
    body = (
        f'\n        <path android:pathData="{WINDOW}" android:strokeWidth="{line}" android:strokeColor="#FFFFFF" android:strokeLineJoin="round" />'
        f'\n        <path android:pathData="{moon}" android:fillColor="#FFFFFF" />'
    )
    return vector(size, view, scale, body, note)


def ground() -> str:
    a, b, c = (colour.upper() for _, colour in GROUND)
    return (
        f'{HEAD}<shape {SPACE} android:shape="rectangle">\n'
        f'    <gradient android:angle="315" android:startColor="{a}" android:centerColor="{b}" android:endColor="{c}" />\n</shape>\n'
    )


if __name__ == "__main__":
    drawable = ROOT / "android/app/src/main/res/drawable"
    (ROOT / "public/icon.svg").write_text(svg(114))
    (drawable / "ic_launcher_mark.xml").write_text(launcher())
    (drawable / "ic_launcher_plain.xml").write_text(plain(108, 108, 72 / 512 * 0.94, 24, "One colour, for themed icons."))
    (drawable / "ic_launcher_ground.xml").write_text(ground())
    (drawable / "ic_mark.xml").write_text(plain(24, 48, 48 / 440, 34, "One colour, for the status bar."))
    # For the PNG files only: square, with room for a round mask.
    Path("/tmp/logo-mask.svg").write_text(svg(0, 0.88))
