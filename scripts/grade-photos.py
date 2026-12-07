"""Golden-hour colour grade for site photos. Needs numpy and Pillow.

    python3 scripts/grade-photos.py <photo.jpg> --preset golden --light 0.9,0.0
    python3 scripts/grade-photos.py <photo.jpg> --compare      # sheet: original + every preset

Writes <name>-<preset>.jpg next to the input (or --out). Keep the original: point the data
file at the new file, and add "colour-graded" to the photo's `changes` in src/data/credits.ts
(CC licences require noting edits).

Presets:  warm (subtle), golden (natural low sun), dreamy (clouds and haze catch the light
too; good for a hero with text over it, too strong for a row of photos).

What it does: warmth goes on the land (peach-gold in the midtones), blue sky and water keep
their colour, shadows stay a touch cool, plus a light dehaze and a soft highlight glow.
Warming everything evenly was tried first and turned clouds and water cream (looked like an
old print), hence the masks.

Settings used on the site (2026-12-07):
  garranos-peneda-geres     --preset dreamy --light 0.92,0.05 --dehaze 0.5
  pitoes-das-junias-serra   --preset golden --light 0.85,-0.05 --dehaze 0.9
  alto-rabagao              --preset golden --light 0.9,0.0 --dehaze 0.6
  trilho-xertelo-sete-lagoas --preset golden --light 0.3,0.0 --dehaze 0.8
  parapente-larouco         --preset golden --light 0.45,0.15 --dehaze 0.7 --protect-blue 0.6
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

# strength, and multipliers applied on top of the per-photo --sky-warm / --protect-blue
PRESETS = {
    "warm": dict(strength=0.55, sky_warm=1.0, protect_blue=1.0),
    "golden": dict(strength=1.0, sky_warm=1.0, protect_blue=1.0),
    "dreamy": dict(strength=1.35, sky_warm=2.6, protect_blue=0.6),
}


def blur(arr, radius):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(radius)), dtype=np.float32) / 255


def lum(a):
    return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722


def grade(img, s=1.0, light_from=(0.85, 0.15), dehaze=0.5, sky_warm=1.0, protect_blue=1.0):
    """s: strength (0.55 warm, 1.0 golden, 1.35 dreamy). light_from: where the low sun sits,
    x and y from 0 to 1 (may be just off-frame). dehaze: 0 to 1, more for hazy or flat photos.
    sky_warm: how much clouds and haze take the warmth (1 = a hint). protect_blue: 1 keeps blue
    sky and water untouched, lower lets cold blue haze warm up."""
    a = np.asarray(img.convert("RGB"), dtype=np.float32) / 255
    h, w = a.shape[:2]
    big = max(h, w)

    # 1. Clean: dehaze = local contrast at a large radius + set the black point.
    base = blur(a, big / 40)
    a = a + (a - base) * (0.35 * dehaze)
    lo = np.percentile(a, 0.6, axis=(0, 1))
    a = (a - lo * dehaze) / (1 - lo * dehaze)
    a = np.clip(a, 0, 1)

    L = lum(a)[..., None]
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # Masks: blue things (sky, water) keep their colour; neutrals (clouds, haze) get only a hint.
    blue = np.clip((b - np.maximum(r, g * 0.92)) * 5, 0, 1)
    mx, mn = a.max(-1), a.min(-1)
    neutral_bright = np.clip((lum(a) - 0.55) / 0.3, 0, 1) * np.clip(1 - (mx - mn) / (mx + 1e-4) * 4, 0, 1)
    land = (1 - blue * protect_blue) * (1 - neutral_bright * np.clip(1 - 0.35 * sky_warm, 0, 1))
    land = blur(np.repeat(land[..., None], 3, -1), big / 300)[..., :1]

    # 2. Light on the land: peach-gold, strongest in the midtones, shadows stay a touch cool.
    mids = np.clip(L * 2.2, 0, 1) * np.clip((1.15 - L) * 1.6, 0, 1)
    warm = np.array([0.10, 0.035, -0.07]) * s
    a = a * (1 + warm * mids * land)
    shad = np.clip(1 - L * 3, 0, 1)
    a = a * (1 + np.array([-0.015, 0.0, 0.025]) * s * shad)

    # 3. Low sun: a soft warm wash falling off from light_from (on land, a little on sky).
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    lx, ly = light_from
    d = np.sqrt(((xx / w - lx) * (w / big)) ** 2 + ((yy / h - ly) * (h / big)) ** 2)
    fall = np.clip(1 - d / 1.1, 0, 1) ** 1.6
    sun = np.array([1.0, 0.62, 0.34])
    a = a + (sun * fall[..., None] * 0.11 * s) * (0.25 + 0.75 * L) * (0.4 + 0.6 * land)

    # 4. Blue sky/water: slightly cleaner and a little less cyan.
    a = a * (1 + blue[..., None] * np.array([0.0, -0.01, 0.03]) * s)

    # 5. Dreamy glow: screen a blurred copy of the highlights.
    hl = np.clip((lum(a) - 0.55) / 0.45, 0, 1)[..., None] * a
    glow = blur(hl, big / 60) * np.array([1.0, 0.9, 0.7])
    a = 1 - (1 - a) * (1 - glow * 0.26 * s)

    # 6. Tone: soft highlight roll-off, one shared exposure scale, slightly lifted warm blacks.
    a = np.clip(a, 0, 1.2)
    a = a / (1 + 0.18 * s * a)
    a = a / max(float(np.percentile(lum(a), 99.8)) / 0.97, 0.98)
    lift = np.array([0.018, 0.013, 0.008]) * s
    a = lift + a * (1 - lift)

    # 7. Colour: greens toward olive/gold, calmer cyans, a little vibrance.
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    green = np.clip((g - np.maximum(r, b)) * 6, 0, 1)
    a[..., 0] += green * 0.035 * s
    a[..., 2] -= green * 0.02 * s
    cyan = np.clip((b - r) * 3, 0, 1) * np.clip((g - r) * 3, 0, 1)
    a[..., 1] -= cyan * 0.02 * s
    L = lum(a)[..., None]
    mx, mn = a.max(-1, keepdims=True), a.min(-1, keepdims=True)
    satn = (mx - mn) / (mx + 1e-4)
    a = L + (a - L) * (1 + 0.16 * s * (1 - satn))

    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


def apply_preset(img, preset, light, dehaze, sky_warm, protect_blue):
    p = PRESETS[preset]
    return grade(img, p["strength"], light, dehaze, sky_warm * p["sky_warm"], protect_blue * p["protect_blue"])


def label(im, text):
    d = ImageDraw.Draw(im)
    try:
        f = ImageFont.truetype("DejaVuSans-Bold.ttf", max(18, im.width // 40))
    except OSError:
        f = ImageFont.load_default()
    bb = d.textbbox((0, 0), text, font=f)
    d.rectangle((0, 0, bb[2] + 20, bb[3] + 20), fill=(255, 255, 255))
    d.text((10, 10), text, font=f, fill=(20, 20, 20))
    return im


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("photo", type=Path)
    ap.add_argument("--preset", choices=PRESETS, default="golden")
    ap.add_argument("--light", default="0.85,0.15", help="where the low sun sits: x,y from 0 to 1")
    ap.add_argument("--dehaze", type=float, default=0.5)
    ap.add_argument("--sky-warm", type=float, default=1.0)
    ap.add_argument("--protect-blue", type=float, default=1.0)
    ap.add_argument("--out", type=Path, help="output file (default: <name>-<preset>.jpg next to the input)")
    ap.add_argument("--compare", action="store_true", help="write a <name>-compare.jpg sheet of every preset instead")
    args = ap.parse_args()

    img = Image.open(args.photo).convert("RGB")
    light = tuple(float(v) for v in args.light.split(","))
    opts = (light, args.dehaze, args.sky_warm, args.protect_blue)

    if args.compare:
        rows = [("original", img)] + [(p, apply_preset(img, p, *opts)) for p in PRESETS]
        thumbs = []
        for name, im in rows:
            t = im.copy()
            t.thumbnail((1000, 1000))
            thumbs.append(label(t, name))
        sheet = Image.new("RGB", (thumbs[0].width, sum(t.height + 8 for t in thumbs)), "white")
        y = 0
        for t in thumbs:
            sheet.paste(t, (0, y))
            y += t.height + 8
        out = args.out or args.photo.with_name(f"{args.photo.stem}-compare.jpg")
        sheet.save(out, quality=85)
    else:
        out = args.out or args.photo.with_name(f"{args.photo.stem}-{args.preset}.jpg")
        apply_preset(img, args.preset, *opts).save(out, quality=92, optimize=True, subsampling=0)
    print(out)


if __name__ == "__main__":
    main()
