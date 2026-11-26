#!/usr/bin/env python3
"""Copies the Gig Poster store slides (8 slides since app 2.0: coach, pitchslider, hero, puretone, octaves, levels, melodies, themes) into public/screens-gig/<locale>/ for the poster look of the page.

Source: ../marketing-videos/promo-shots-scene-test/<locale>/NN-<key>-1320x2868.png (built by
marketing-videos/synthcut/build_shots_scene.py). Written as 720 px wide JPEGs (next/image scales them further),
plus the Gig Poster app icon as public/app-icons/gig-poster.png in the size of the other icons.

    python3 scripts/copy-gig-screens.py        # needs Pillow
"""
import glob
import os

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "../../marketing-videos/promo-shots-scene-test")
OUT = os.path.join(HERE, "../public/screens-gig")
LOCALES = ["en", "de", "fr", "es", "ja", "zh-Hans"]
WIDTH = 720

for loc in LOCALES:
    files = sorted(glob.glob(os.path.join(SRC, loc, "*-1320x2868.png")))
    if len(files) != 8:
        raise SystemExit(f"{loc}: expected 8 slides, found {len(files)}")
    os.makedirs(os.path.join(OUT, loc), exist_ok=True)
    keep = {os.path.basename(f).replace("-1320x2868.png", ".jpg") for f in files}
    for old in os.listdir(os.path.join(OUT, loc)):  # drop slides that are no longer part of the set
        if old not in keep:
            os.remove(os.path.join(OUT, loc, old))
    for f in files:
        name = os.path.basename(f).replace("-1320x2868.png", ".jpg")        # 01-hero.jpg ...
        im = Image.open(f).convert("RGB")
        im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
        im.save(os.path.join(OUT, loc, name), quality=86, optimize=True, progressive=True)
    print(loc, "ok")

icon = Image.open(os.path.join(HERE, "../../app_icons/icon_gig_poster.png")).convert("RGB")
icon.resize((1254, 1254), Image.LANCZOS).save(os.path.join(HERE, "../public/app-icons/gig-poster.png"), optimize=True)
print("icon ok")
