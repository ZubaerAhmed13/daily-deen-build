"""Draws the logo: a D whose stem is a minaret and whose bowl is the moon.

Writes the SVG for the pages and the vectors for the Android app. The PNG
files are made from public/icon.svg with a browser (see docs in README).
"""

import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def n(value: float) -> str:
    return f"{value:.2f}".rstrip("0").rstrip(".")


# The moon: a circle with a smaller one taken out, cut off beside the tower.
CX, CY, R, K, SHIFT = 242, 284, 146, 0.74, 0.36
TOWER, HALF, TOP, GAP = 150, 25, 40, 17
r = R * K
ox = CX - R * SHIFT
edge = TOWER + HALF + GAP
outer = math.sqrt(R * R - (edge - CX) ** 2)
inner = math.sqrt(r * r - (edge - ox) ** 2)
MOON = (
    f"M{edge} {n(CY - outer)}A{R} {R} 0 1 1 {edge} {n(CY + outer)}"
    f"V{n(CY + inner)}A{n(r)} {n(r)} 0 {int(edge < ox)} 0 {edge} {n(CY - inner)}Z"
)
# The tower: a straight pointed cap, a slimmer top, a balcony and the shaft.
x, w, foot = TOWER, HALF, CY + R
CAP, TOPS, RAIL = TOP + 74, TOP + 80, TOP + 122
DOME = f"M{x} {TOP}L{x + 23} {CAP}H{x - 23}Z"
SHAFT = (
    f"M{x - 17} {TOPS}H{x + 17}V{RAIL}H{x + w + 7}L{x + w} {RAIL + 17}V{foot}"
    f"H{x - w}V{RAIL + 17}L{x - w - 7} {RAIL}H{x - 17}Z"
)


def svg(corner: int, scale: float = 1) -> str:
    move = f' transform="translate({n(256 * (1 - scale))} {n(256 * (1 - scale))}) scale({scale})"' if scale != 1 else ""
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>'
        '<linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f6b57"/><stop offset=".55" stop-color="#0f4337"/><stop offset="1" stop-color="#08261f"/></linearGradient>'
        '<radialGradient id="b" cx=".5" cy=".36" r=".62"><stop offset="0" stop-color="#5fb397" stop-opacity=".5"/><stop offset="1" stop-color="#5fb397" stop-opacity="0"/></radialGradient>'
        '<linearGradient id="c" gradientUnits="userSpaceOnUse" x1="250" y1="90" x2="380" y2="430"><stop offset="0" stop-color="#fff0c6"/><stop offset=".45" stop-color="#eac57a"/><stop offset="1" stop-color="#b98338"/></linearGradient>'
        '<linearGradient id="d" gradientUnits="userSpaceOnUse" x1="120" y1="80" x2="190" y2="430"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#fbe8bd"/><stop offset="1" stop-color="#e2bd77"/></linearGradient></defs>'
        f'<rect width="512" height="512" rx="{corner}" fill="url(#a)"/><rect width="512" height="512" rx="{corner}" fill="url(#b)"/>'
        f'<g{move}><path d="{MOON}" fill="url(#c)"/><path d="{DOME}{SHAFT}" fill="url(#d)"/></g></svg>\n'
    )


def gradient(points: str, stops: list[tuple[float, str]]) -> str:
    items = "".join(f'\n                <item android:offset="{o}" android:color="{c}" />' for o, c in stops)
    return f"""
        <aapt:attr name="android:fillColor">
            <gradient {points} android:type="linear">{items}
            </gradient>
        </aapt:attr>"""


HEAD = '<?xml version="1.0" encoding="utf-8"?>\n'
SPACE = 'xmlns:android="http://schemas.android.com/apk/res/android"'


def launcher(coloured: bool) -> str:
    # 72 of the 108 units are seen; the rest is room for the phone's mask.
    size = 72 / 512 * 0.93
    move = n(54 - 252 * size), n(54 - 238 * size)
    moon = gradient(
        'android:startX="250" android:startY="90" android:endX="380" android:endY="430"',
        [(0, "#FFF0C6"), (0.45, "#EAC57A"), (1, "#B98338")],
    )
    tower = gradient(
        'android:startX="120" android:startY="80" android:endX="190" android:endY="430"',
        [(0, "#FFFAF0"), (0.6, "#FBE8BD"), (1, "#E2BD77")],
    )
    path = lambda data, fill: (
        f'<path android:pathData="{data}">{fill}\n        </path>' if coloured else f'<path android:fillColor="#FFFFFF" android:pathData="{data}" />'
    )
    return (
        f'{HEAD}<!-- Drawn by scripts/build-logo.py. -->\n<vector {SPACE}'
        + (' xmlns:aapt="http://schemas.android.com/aapt"' if coloured else "")
        + f'\n    android:width="108dp"\n    android:height="108dp"\n    android:viewportWidth="108"\n    android:viewportHeight="108">\n'
        f'    <group android:scaleX="{size}" android:scaleY="{size}" android:translateX="{move[0]}" android:translateY="{move[1]}">\n'
        f"        {path(MOON, moon)}\n        {path(DOME + SHAFT, tower)}\n    </group>\n</vector>\n"
    )


def status_bar() -> str:
    # The mark alone, as large as the small space allows.
    size = 48 / 400
    return (
        f"{HEAD}<!-- The logo in one colour for the status bar. Drawn by scripts/build-logo.py. -->\n<vector {SPACE}\n"
        '    android:width="24dp"\n    android:height="24dp"\n    android:viewportWidth="48"\n    android:viewportHeight="48">\n'
        f'    <group android:scaleX="{size}" android:scaleY="{size}" android:translateX="{n(24 - 255 * size)}" android:translateY="{n(24 - 235 * size)}">\n'
        f'        <path android:fillColor="#FFFFFF" android:pathData="{MOON}{DOME}{SHAFT}" />\n    </group>\n</vector>\n'
    )


def ground() -> str:
    return (
        f'{HEAD}<shape {SPACE} android:shape="rectangle">\n'
        '    <gradient android:angle="315" android:startColor="#1F6B57" android:centerColor="#0F4337" android:endColor="#08261F" />\n</shape>\n'
    )


if __name__ == "__main__":
    drawable = ROOT / "android/app/src/main/res/drawable"
    (ROOT / "public/icon.svg").write_text(svg(114))
    (drawable / "ic_launcher_mark.xml").write_text(launcher(True))
    (drawable / "ic_launcher_plain.xml").write_text(launcher(False))
    (drawable / "ic_launcher_ground.xml").write_text(ground())
    (drawable / "ic_mark.xml").write_text(status_bar())
    # For the PNG files only: square, and square with room for a round mask.
    Path("/tmp/logo-square.svg").write_text(svg(0))
    Path("/tmp/logo-mask.svg").write_text(svg(0, 0.86))
