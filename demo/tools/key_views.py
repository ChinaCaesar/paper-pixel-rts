"""Cut the white background out of generated four-view sheets.

Reads assets/source/views/NAME.png, writes a transparent assets/source/views-adjusted/NAME.png (the slicer prefers
those). Only white connected to the image edge goes; white stripes inside the outline stay. White that a part fully
encloses in the TOP view (gaps between fan blades) is painted dark with --fill-top.

Usage: python3 -I tools/key_views.py NAME [NAME ...] [--fill-top NAME]
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

SRC = Path(__file__).resolve().parent.parent / "assets" / "source"


def key(name, fill_top):
    im = Image.open(SRC / "views" / f"{name}.png").convert("RGB")
    a = np.array(im)
    near = (a.min(2) > 200) & (np.ptp(a.astype(int), axis=2) < 24)
    # flood from a one-pixel frame around the sheet
    m = Image.fromarray(np.pad(near, 1, constant_values=True).astype(np.uint8) * 255).copy()
    ImageDraw.floodfill(m, (0, 0), 128)
    bg = np.array(m)[1:-1, 1:-1] == 128
    # light anti-aliased fringe next to the background
    for _ in range(2):
        g = np.pad(bg, 1, constant_values=True)
        touch = g[:-2, 1:-1] | g[2:, 1:-1] | g[1:-1, :-2] | g[1:-1, 2:]
        bg |= touch & (a.min(2) > 120) & (np.ptp(a.astype(int), axis=2) < 40)
    if fill_top:
        cols = np.where((~bg).any(0))[0]
        end = cols[np.where(np.diff(cols) > 8)[0][0]]
        hole = near & ~bg
        hole[:, end + 1:] = False
        a[hole] = (30, 32, 40)
    out = np.dstack([a, np.where(bg, 0, 255).astype(np.uint8)])
    (SRC / "views-adjusted").mkdir(exist_ok=True)
    Image.fromarray(out).save(SRC / "views-adjusted" / f"{name}.png")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("names", nargs="+")
    p.add_argument("--fill-top", action="append", default=[])
    a = p.parse_args()
    for n in a.names:
        key(n, n in a.fill_top)
