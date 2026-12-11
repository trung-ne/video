"""cat_riot_police for style d: cat_police with a riot helmet and a clear shield.

Usage: python scripts/asset-drawings/style_d_riot_police.py --out <file.png>

Keeps the original cat (pose, face, scarf, stop paw) and draws the riot kit
over it with the same crayon renderer as style_d_icons.py.
"""

import argparse
import os
import sys

from PIL import Image

sys.path.insert(0, os.path.dirname(__file__))
from style_d_icons import (CREAM, DEEP, INK, PURPLE, TEAL, Canvas, H, S, W,  # noqa: E402
                           ellipse, rect)

BASE = os.path.join("public", "styles", "d", "generated-assets", "characters", "cat_police.png")
SHIELD = (196, 232, 238)
PAW = (190, 178, 226)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", required=True)
    args = parser.parse_args()

    base = Image.open(BASE).convert("RGBA")
    c = Canvas(seed=77)

    # Helmet: dome over the cap, brim on the brow, visor flipped up.
    dome = ellipse(632, 285, 215, 205, n=48, a0=180, a1=360)
    c.shape(dome + [(847, 300), (417, 300)], DEEP, hatch=0.3)
    c.shape(rect(400, 262, 864, 318, 22), PURPLE, hatch=0.2, width=20)
    visor = ellipse(632, 265, 190, 150, n=36, a0=200, a1=340)
    inner = list(reversed(ellipse(632, 265, 190, 95, n=36, a0=200, a1=340)))
    c.shape(visor + inner, TEAL, hatch=0.4, width=16)
    c.line([(540, 150), (600, 132)], width=10, color=CREAM, rough=False)
    # chin strap down the cheeks
    c.line([(430, 312), (470, 440)], width=12)
    c.line([(834, 312), (794, 440)], width=12)

    # Clear shield held in front of the clipboard arm.
    shield = rect(650, 520, 1020, 1040, 46)
    c.fill(shield, SHIELD, hatch=0.25)
    c.line(shield, width=24, closed=True)
    c.shape(rect(690, 600, 980, 640, 12), INK, hatch=0, width=10)
    c.line([(720, 900), (820, 700)], width=16, color=CREAM, rough=False)
    c.line([(760, 960), (880, 720)], width=11, color=CREAM, rough=False)
    # paw gripping the shield edge
    c.shape(ellipse(662, 790, 46, 58, n=30), PAW, hatch=0, width=18)
    for y in (770, 800):
        c.line([(632, y), (660, y + 4)], width=9)

    overlay = c.img.resize((W, H), Image.LANCZOS)
    if base.size != (W, H):
        raise SystemExit(f"{BASE} is {base.size}, expected {(W, H)}")
    base.alpha_composite(overlay)
    base.save(args.out, "PNG", optimize=True)
    print(args.out)


if __name__ == "__main__":
    main()
