"""Tile contact-sheet stills into labelled sheets. Usage: contact_sheet_tile.py index.json [cols]"""
import json, os, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

index_path = sys.argv[1]
cols = int(sys.argv[2]) if len(sys.argv) > 2 else 3
root = os.path.dirname(index_path)
index = json.load(open(index_path, encoding="utf-8"))

def font(size):
    for f in ("segoeui.ttf", "arial.ttf"):
        p = os.path.join("C:/Windows/Fonts", f)
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

F, FB = font(17), font(19)
TW = 640
LABEL_H = 78
PAD = 8
mmss = lambda s: "%02d:%02d" % (int(s // 60), int(s % 60))

for sheet in index:
    tiles = []
    for sc in sheet["scenes"]:
        n = len(sc["stills"])
        for k, st in enumerate(sc["stills"]):
            tiles.append((sc, k + 1, n, os.path.join(root, st)))
    rows = (len(tiles) + cols - 1) // cols
    th = TW * 9 // 16
    W = cols * (TW + PAD) + PAD
    H = rows * (th + LABEL_H + PAD) + PAD
    img = Image.new("RGB", (W, H), (32, 32, 36))
    d = ImageDraw.Draw(img)
    for i, (sc, k, n, path) in enumerate(tiles):
        x = PAD + (i % cols) * (TW + PAD)
        y = PAD + (i // cols) * (th + LABEL_H + PAD)
        d.text((x, y), "#%d  %s  [%d/%d]  %s-%s" % (sc["index"], sc["id"], k, n, mmss(sc["startSec"]), mmss(sc["endSec"])), font=FB, fill=(255, 220, 90))
        narr = sc["narration"].replace("\n", " ")[:90]
        for li, line in enumerate(textwrap.wrap(narr, 62)[:2]):
            d.text((x, y + 26 + li * 22), line, font=F, fill=(225, 225, 225))
        im = Image.open(path).convert("RGB").resize((TW, th), Image.LANCZOS)
        img.paste(im, (x, y + LABEL_H))
        d.rectangle([x - 1, y + LABEL_H - 1, x + TW, y + LABEL_H + th], outline=(90, 90, 100))
    img.save(os.path.join(root, sheet["sheet"]))
    print("wrote", sheet["sheet"], img.size)
