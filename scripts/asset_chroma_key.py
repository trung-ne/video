"""Turn one model-drawn asset on a flat chroma background into production art.

Usage:
  python scripts/asset_chroma_key.py --input raw.png --output out.png \
      --width 1254 --height 1254 --fill 0.80 [--key 00ff00] [--references a.png b.png]

Steps: key the background colour out to alpha (soft edge), remove green spill
from the edge pixels, crop to the subject, then centre it on a transparent
canvas of the production size so its longest side covers `fill` of the canvas.
When reference assets are given, `fill` becomes their median subject size, so
a new icon sits at the same visual scale as the rest of the library.

Prints one JSON line: {"ok": true, "bbox": [...], "fill": f, "opaque": ratio}.
Exits 2 when keying leaves no subject or keeps almost the whole canvas (the
model ignored the background instruction), so the caller can retry.
"""

import argparse
import json
import sys


def median(values):
    ordered = sorted(values)
    return ordered[len(ordered) // 2] if ordered else None


def reference_fill(paths, Image):
    fills = []
    for path in paths:
        try:
            image = Image.open(path).convert("RGBA")
        except OSError:
            continue
        box = image.getchannel("A").point(lambda a: 255 if a > 16 else 0).getbbox()
        if box:
            fills.append(max(box[2] - box[0], box[3] - box[1]) / max(image.size))
    value = median(fills)
    return min(0.95, max(0.4, value)) if value else None


def key_out(image, key, Image):
    """Alpha from distance to the key colour; despill edges toward neutral."""
    rgba = image.convert("RGBA")
    kr, kg, kb = key
    pixels = rgba.load()
    width, height = rgba.size
    inner, outer = 60.0, 150.0  # colour distance: <= inner fully keyed, >= outer fully kept
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            distance = ((r - kr) ** 2 + (g - kg) ** 2 + (b - kb) ** 2) ** 0.5
            if distance <= inner:
                pixels[x, y] = (0, 0, 0, 0)
                continue
            alpha = 1.0 if distance >= outer else (distance - inner) / (outer - inner)
            # Spill: the channel the key dominates must not exceed the others.
            if kg >= kr and kg >= kb and g > max(r, b):
                g = max(r, b)
            elif kb >= kr and kb >= kg and b > max(r, g):
                b = max(r, g)
            elif kr >= kg and kr >= kb and r > max(g, b):
                r = max(g, b)
            pixels[x, y] = (r, g, b, int(round(a * alpha)))
    return rgba


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True)
    parser.add_argument("--output", required=True)
    parser.add_argument("--width", type=int, required=True)
    parser.add_argument("--height", type=int, required=True)
    parser.add_argument("--fill", type=float, default=0.8)
    parser.add_argument("--key", default="00ff00")
    parser.add_argument("--references", nargs="*", default=[])
    args = parser.parse_args()

    from PIL import Image

    key = tuple(int(args.key[i:i + 2], 16) for i in (0, 2, 4))
    source = Image.open(args.input)
    # Keying is per-pixel Python; work at <= 1024px and upscale the crop after.
    source.thumbnail((1024, 1024))
    keyed = key_out(source, key, Image)

    mask = keyed.getchannel("A").point(lambda a: 255 if a > 16 else 0)
    opaque = mask.histogram()[255] / (keyed.size[0] * keyed.size[1])
    box = mask.getbbox()
    if not box or opaque < 0.01 or opaque > 0.9:
        print(json.dumps({"ok": False, "reason": "background not keyed", "opaque": round(opaque, 4)}))
        sys.exit(2)

    subject = keyed.crop(box)
    fill = reference_fill(args.references, Image) or args.fill
    longest = max(subject.size)
    target = fill * min(args.width, args.height)
    scale = target / longest
    size = (max(1, round(subject.size[0] * scale)), max(1, round(subject.size[1] * scale)))
    # Never overflow a non-square canvas (scenes are not keyed, but be safe).
    if size[0] > args.width or size[1] > args.height:
        shrink = min(args.width / size[0], args.height / size[1])
        size = (max(1, int(size[0] * shrink)), max(1, int(size[1] * shrink)))
    subject = subject.resize(size, Image.LANCZOS)

    canvas = Image.new("RGBA", (args.width, args.height), (0, 0, 0, 0))
    canvas.alpha_composite(subject, ((args.width - size[0]) // 2, (args.height - size[1]) // 2))
    canvas.save(args.output, "PNG", optimize=True)
    print(json.dumps({"ok": True, "bbox": list(box), "fill": round(fill, 4), "opaque": round(opaque, 4)}))


if __name__ == "__main__":
    main()
