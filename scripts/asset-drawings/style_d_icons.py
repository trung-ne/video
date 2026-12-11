"""Procedurally draw style-d icons (crayon outline + flat fills) with PIL.

Usage: python scripts/asset-drawings/style_d_icons.py --out <dir> [--only fire,school]

Each icon is a list of shapes in a 1254x1254 coordinate space, rendered at 2x
and downsampled. Look matched to public/styles/d/generated-assets/icons:
thick grainy black outline, flat palette fills with light white crayon
hatching, a few coloured scribble accents outside the object.
"""

import argparse
import math
import os
import random

from PIL import Image, ImageChops, ImageDraw, ImageFilter

W = H = 1254
S = 2  # supersampling

INK = (28, 22, 26)
PURPLE = (123, 99, 181)
DEEP = (86, 70, 140)
LAV = (168, 152, 207)
ORANGE = (240, 90, 60)
SALMON = (240, 122, 99)
TEAL = (40, 182, 194)
MUSTARD = (226, 179, 63)
YELLOW = (247, 214, 52)
CREAM = (255, 251, 242)
SILVER = (214, 216, 226)
BROWN = (176, 112, 64)

OUTLINE = 24  # px at 1x


# ── geometry ───────────────────────────────────────────────────────────────
def catmull(points, closed=True, samples=14):
    pts = list(points)
    if closed:
        pts = [pts[-1]] + pts + [pts[0], pts[1]]
    else:
        pts = [pts[0]] + pts + [pts[-1]]
    out = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        for k in range(samples):
            t = k / samples
            t2, t3 = t * t, t * t * t
            x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
            y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
            out.append((x, y))
    if not closed:
        out.append(points[-1])
    return out


def rect(x0, y0, x1, y1, r=0):
    if r <= 0:
        return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
    pts = []
    for cx, cy, a0 in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)):
        for k in range(10):
            a = math.radians(a0 + 90 * k / 9)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def ellipse(cx, cy, rx, ry, n=72, a0=0, a1=360):
    return [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * k / n)),
             cy + ry * math.sin(math.radians(a0 + (a1 - a0) * k / n))) for k in range(n + (0 if a1 - a0 == 360 else 1))]


def wobble(points, amount=3.0, seed=0):
    """Low-frequency hand wobble along a dense path."""
    rnd = random.Random(seed)
    f1, f2 = rnd.uniform(0.02, 0.05), rnd.uniform(0.06, 0.11)
    p1, p2 = rnd.uniform(0, 6.3), rnd.uniform(0, 6.3)
    out = []
    for i, (x, y) in enumerate(points):
        d = amount * (math.sin(i * f1 + p1) + 0.5 * math.sin(i * f2 + p2))
        out.append((x + d * 0.7, y + d))
    return out


def densify(points, closed=True, step=8):
    out = []
    pts = list(points) + ([points[0]] if closed else [])
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(1, int(math.hypot(x1 - x0, y1 - y0) / step))
        for k in range(n):
            out.append((x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n))
    if not closed:
        out.append(pts[-1])
    return out


# ── rendering ──────────────────────────────────────────────────────────────
class Canvas:
    def __init__(self, seed):
        self.img = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0))
        self.rnd = random.Random(seed)
        self.seed = seed
        noise = Image.effect_noise((W * S // 3, H * S // 3), 64).resize((W * S, H * S), Image.BILINEAR)
        self.noise = noise
        self.fine = Image.effect_noise((W * S, H * S), 90)

    def _mask(self, pts):
        m = Image.new("L", self.img.size, 0)
        ImageDraw.Draw(m).polygon([(x * S, y * S) for x, y in pts], fill=255)
        return m

    def _paint(self, color, mask):
        layer = Image.new("RGBA", self.img.size, color + (255,))
        layer.putalpha(mask)
        self.img.alpha_composite(layer)

    def fill(self, pts, color, hatch=0.35, grain=True):
        pts = wobble(densify(pts), 2.0, self.rnd.randint(0, 9999))
        mask = self._mask(pts)
        self._paint(color, mask)
        if hatch > 0:
            box = mask.getbbox()
            if box:
                h = Image.new("L", self.img.size, 0)
                d = ImageDraw.Draw(h)
                area = (box[2] - box[0]) * (box[3] - box[1]) / (S * S)
                for _ in range(int(area / 900 * hatch)):
                    x = self.rnd.uniform(box[0], box[2])
                    y = self.rnd.uniform(box[1], box[3])
                    length = self.rnd.uniform(28, 70) * S
                    d.line((x, y, x + length * 0.82, y - length * 0.57), fill=self.rnd.randint(110, 190), width=int(self.rnd.uniform(3, 6) * S))
                h = ImageChops.multiply(h, mask.filter(ImageFilter.MinFilter(9)))
                self._paint((255, 255, 255), h)
        if grain:
            speck = self.fine.point(lambda v: 70 if v > 222 else 0)
            self._paint((255, 255, 255), ImageChops.multiply(speck, mask))

    def line(self, pts, width=OUTLINE, color=INK, closed=False, smooth=False, rough=True):
        path = catmull(pts, closed=closed) if smooth else list(pts) + ([pts[0]] if closed else [])
        path = wobble(densify(path, closed=False), 2.2, self.rnd.randint(0, 9999))
        m = Image.new("L", self.img.size, 0)
        d = ImageDraw.Draw(m)
        sp = [(x * S, y * S) for x, y in path]
        w = int(width * S)
        d.line(sp, fill=255, width=w, joint="curve")
        for x, y in (sp[0], sp[-1]):
            d.ellipse((x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=255)
        if rough:
            m = m.filter(ImageFilter.GaussianBlur(2.5 * S))
            # Only the blurred edge band can cross the threshold: m=0 + noise/2 - 64 < 128.
            m = ImageChops.add(m, self.noise.point(lambda v: v // 2), scale=1.0, offset=-64).point(lambda v: 255 if v > 128 else 0)
            holes = self.fine.point(lambda v: 0 if v > 236 else 255)
            m = ImageChops.multiply(m, holes).filter(ImageFilter.GaussianBlur(0.6 * S))
        self._paint(color, m)

    def shape(self, pts, color, hatch=0.35, width=OUTLINE, smooth=False, grain=True):
        path = catmull(pts) if smooth else pts
        self.fill(path, color, hatch, grain)
        self.line(path, width, closed=True)

    def dot(self, cx, cy, r, color=INK):
        self.fill(ellipse(cx, cy, r, r, 24), color, hatch=0, grain=False)

    def scribble(self, x, y, color, length=120, angle=-20, n=2, gap=22):
        a = math.radians(angle)
        for k in range(n):
            ox, oy = -math.sin(a) * gap * k, math.cos(a) * gap * k
            jitter = self.rnd.uniform(-12, 12)
            p0 = (x + ox + jitter, y + oy)
            p1 = (p0[0] + length * math.cos(a), p0[1] + length * math.sin(a))
            self.line([p0, p1], width=13, color=color)

    def save(self, path):
        out = self.img.resize((W, H), Image.LANCZOS)
        out.save(path, "PNG", optimize=True)


# ── icons ──────────────────────────────────────────────────────────────────
def fire(c):
    outer = [(627, 150), (700, 300), (790, 250), (800, 380), (905, 470), (930, 700), (880, 900), (760, 1030), (627, 1060),
             (494, 1030), (374, 900), (324, 700), (360, 520), (440, 420), (470, 300), (540, 380)]
    c.shape(outer, ORANGE, hatch=0.5, smooth=True)
    inner = [(627, 470), (690, 600), (760, 590), (780, 760), (740, 900), (627, 960), (514, 900), (474, 760), (520, 640), (570, 650)]
    c.shape(inner, YELLOW, hatch=0.3, smooth=True, width=18)
    core = [(627, 720), (670, 820), (660, 900), (627, 925), (594, 900), (584, 820)]
    c.shape(core, CREAM, hatch=0, smooth=True, width=14)
    c.scribble(240, 470, TEAL, angle=-70, length=110)
    c.scribble(960, 300, PURPLE, angle=-60, length=110)


def school(c):
    c.scribble(170, 900, TEAL, angle=-15, length=130)
    c.scribble(1000, 380, SALMON, angle=-20, length=120)
    # body + wings
    c.shape(rect(230, 620, 1024, 1050), LAV, hatch=0.25)
    c.shape(rect(430, 470, 824, 1050), LAV, hatch=0.25)
    # pediment roof
    c.shape([(380, 485), (627, 270), (874, 485)], ORANGE, hatch=0.5)
    c.shape([(200, 640), (452, 560), (452, 640)], ORANGE, hatch=0.4, width=20)
    c.shape([(802, 560), (1054, 640), (802, 640)], ORANGE, hatch=0.4, width=20)
    # clock
    c.shape(ellipse(627, 410, 52, 52), CREAM, hatch=0, width=18)
    c.line([(627, 410), (627, 375)], width=12)
    c.line([(627, 410), (655, 420)], width=12)
    # flag on the roof
    c.line([(627, 280), (627, 140)], width=16)
    c.shape([(633, 145), (745, 175), (633, 210)], TEAL, hatch=0.2, width=14)
    # door
    c.shape(ellipse(627, 920, 62, 62, n=24, a0=180, a1=360) + [(689, 1050), (565, 1050)], CREAM, hatch=0)
    # windows
    for x in (290, 900):
        for y in (690, 860):
            c.shape(rect(x - 3, y, x + 70, y + 90, 6), TEAL, hatch=0.2, width=16)
    for x in (480, 704):
        c.shape(rect(x, 560, x + 70, 660, 6), TEAL, hatch=0.2, width=16)
    c.line([(200, 1052), (1054, 1052)], width=OUTLINE)


def yellow_vest(c):
    c.scribble(170, 420, PURPLE, angle=-65, length=120)
    c.scribble(960, 860, TEAL, angle=-20, length=120)
    left = [(520, 230), (470, 250), (330, 330), (300, 480), (340, 560), (330, 1040), (612, 1060), (612, 600), (560, 460)]
    right = [(1254 - x, y) for x, y in left]
    c.shape(left, YELLOW, hatch=0.35)
    c.shape(right, YELLOW, hatch=0.35)
    # reflective stripes (silver with ink edges)
    for y in (760, 900):
        c.shape([(336, y), (612, y + 8), (612, y + 62), (334, y + 54)], SILVER, hatch=0.2, width=14)
        c.shape([(642, y + 8), (918, y), (920, y + 54), (642, y + 62)], SILVER, hatch=0.2, width=14)
    # zip line + collar
    c.line([(627, 600), (627, 1050)], width=12)
    c.line([(520, 230), (627, 300), (734, 230)], width=18, smooth=True)


def chip(c):
    c.scribble(180, 300, SALMON, angle=-65, length=110)
    c.scribble(970, 950, TEAL, angle=-20, length=120)
    # pins
    for k in range(5):
        o = 400 + k * 113
        c.shape(rect(o - 22, 210, o + 22, 330, 8), MUSTARD, hatch=0, width=14)
        c.shape(rect(o - 22, 924, o + 22, 1044, 8), MUSTARD, hatch=0, width=14)
        c.shape(rect(210, o - 22, 330, o + 22, 8), MUSTARD, hatch=0, width=14)
        c.shape(rect(924, o - 22, 1044, o + 22, 8), MUSTARD, hatch=0, width=14)
    c.shape(rect(300, 300, 954, 954, 40), DEEP, hatch=0.3)
    c.shape(rect(450, 450, 804, 804, 20), TEAL, hatch=0.35)
    # circuit traces on the die
    for y in (540, 627, 714):
        c.line([(500, y), (754, y)], width=10, color=CREAM, rough=False)
    c.dot(380, 380, 22, CREAM)


def tv(c):
    c.scribble(150, 330, SALMON, angle=-65, length=110)
    c.scribble(1000, 980, PURPLE, angle=-15, length=130)
    # antenna
    c.line([(560, 330), (470, 170)], width=16)
    c.line([(694, 330), (790, 160)], width=16)
    c.dot(470, 170, 22, MUSTARD)
    c.dot(790, 160, 22, MUSTARD)
    # legs
    c.shape([(380, 900), (430, 900), (370, 1060), (330, 1060)], PURPLE, hatch=0, width=18)
    c.shape([(824, 900), (874, 900), (924, 1060), (884, 1060)], PURPLE, hatch=0, width=18)
    c.shape(rect(200, 320, 1054, 930, 60), LAV, hatch=0.3)
    c.shape(rect(270, 390, 984, 860, 30), TEAL, hatch=0.45)
    # screen glare
    c.line([(330, 560), (420, 450)], width=16, color=CREAM, rough=False)
    c.line([(340, 640), (480, 470)], width=12, color=CREAM, rough=False)


def smartphone(c):
    c.scribble(230, 330, TEAL, angle=-70, length=120)
    c.scribble(930, 980, SALMON, angle=-20, length=120)
    c.shape(rect(400, 150, 854, 1100, 70), PURPLE, hatch=0.3)
    c.shape(rect(445, 255, 809, 975, 18), TEAL, hatch=0.45)
    c.shape(rect(560, 195, 694, 222, 12), INK, hatch=0, width=8)
    c.dot(627, 1035, 30, CREAM)
    # app tiles
    for i, color in enumerate((MUSTARD, SALMON, CREAM, LAV, MUSTARD, CREAM)):
        x = 490 + (i % 3) * 100
        y = 330 + (i // 3) * 110
        c.shape(rect(x, y, x + 74, y + 74, 14), color, hatch=0, width=12)
    c.line([(480, 820), (580, 700)], width=14, color=CREAM, rough=False)


def ship(c):
    c.scribble(160, 360, PURPLE, angle=-60, length=110)
    c.scribble(1010, 300, SALMON, angle=-70, length=110)
    # containers
    colors = [TEAL, MUSTARD, SALMON, LAV, TEAL, MUSTARD, SALMON, LAV]
    for i in range(4):
        c.shape(rect(310 + i * 118, 600, 420 + i * 118, 700, 4), colors[i], hatch=0.3, width=16)
        c.shape(rect(330 + i * 118, 500, 440 + i * 118, 600, 4), colors[i + 3], hatch=0.3, width=16)
    # bridge
    c.shape(rect(810, 440, 960, 700, 6), CREAM, hatch=0)
    c.shape(rect(840, 480, 930, 540, 4), TEAL, hatch=0, width=14)
    c.shape(rect(860, 360, 910, 440, 4), ORANGE, hatch=0.2, width=16)
    # hull
    c.shape([(170, 700), (1084, 700), (990, 900), (280, 900)], ORANGE, hatch=0.45)
    c.line([(225, 760), (1050, 760)], width=12, color=CREAM, rough=False)
    # waves
    wave = [(120 + k * 40, 960 + (20 if k % 2 else -10)) for k in range(26)]
    c.line(wave, width=20, color=TEAL, smooth=True)
    wave2 = [(200 + k * 40, 1035 + (16 if k % 2 else -8)) for k in range(22)]
    c.line(wave2, width=16, color=TEAL, smooth=True)


def fish(c):
    c.scribble(200, 330, TEAL, angle=-15, length=130)
    c.scribble(980, 930, PURPLE, angle=-20, length=120)
    # string it hangs from (dried fish)
    c.line([(470, 140), (470, 470)], width=12)
    c.line([(470, 140), (370, 140), (570, 140)], width=12)
    body = [(470, 470), (580, 560), (640, 720), (610, 900), (520, 1010), (470, 1030), (420, 1010), (330, 900), (300, 720), (360, 560)]
    # tail
    c.shape([(470, 1000), (560, 1130), (380, 1130)], MUSTARD, hatch=0.3, width=20)
    # fins
    c.shape([(600, 650), (720, 690), (630, 790)], MUSTARD, hatch=0.3, width=18)
    c.shape(body, BROWN, hatch=0.45, smooth=True)
    c.shape(ellipse(470, 620, 34, 34), CREAM, hatch=0, width=14)
    c.dot(470, 622, 14)
    for y in (760, 840, 920):
        c.line([(385, y), (470, y + 30), (555, y)], width=12, smooth=True)
    # a second, smaller fish beside it
    body2 = [(800, 420), (890, 500), (935, 640), (910, 790), (840, 880), (800, 895), (760, 880), (690, 790), (665, 640), (710, 500)]
    c.line([(800, 140), (800, 420)], width=12)
    c.line([(700, 140), (900, 140)], width=12)
    c.shape([(800, 870), (870, 970), (730, 970)], MUSTARD, hatch=0.3, width=18)
    c.shape(body2, SALMON, hatch=0.45, smooth=True)
    c.shape(ellipse(800, 545, 28, 28), CREAM, hatch=0, width=12)
    c.dot(800, 547, 12)
    for y in (660, 730):
        c.line([(730, y), (800, y + 26), (870, y)], width=11, smooth=True)


ICONS = {
    "props-fire": fire,
    "props-school": school,
    "props-yellow-vest": yellow_vest,
    "props-chip": chip,
    "props-tv": tv,
    "props-smartphone": smartphone,
    "props-ship": ship,
    "props-fish": fish,
}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", required=True)
    parser.add_argument("--only", default="")
    args = parser.parse_args()
    os.makedirs(args.out, exist_ok=True)
    wanted = [name for name in args.only.split(",") if name] or list(ICONS)
    for index, name in enumerate(ICONS):
        if name not in wanted:
            continue
        canvas = Canvas(seed=1000 + index)
        ICONS[name](canvas)
        canvas.save(os.path.join(args.out, f"{name}.png"))
        print(name)


if __name__ == "__main__":
    main()
