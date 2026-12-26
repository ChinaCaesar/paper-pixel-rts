"""Shapes the four-view carving cannot get right, fixed or drawn slice by slice.

A four-view carve only keeps what every silhouette allows, so a round column comes out square and the gaps between
three prongs fill up. Run after slice_all.py (each pass starts from the freshly sliced strip):
  arc-tower   round column and cap
  arc-crown   drawn: cup, cyan disc, three curved prongs
  base-panel  drawn: striped armour wall
  airship-hull  nose and tail rounded in cross-section
Usage: python3 -I tools/refine_classic.py [name ...]
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets" / "stacks"
MAN = json.loads((OUT / "stacks.json").read_text())
INK, GUN, GUN_D, GUN_L = (24, 26, 34), (91, 100, 112), (62, 68, 80), (132, 142, 156)
ORG, ORG_D, ORG_L = (240, 108, 24), (178, 66, 18), (255, 158, 58)
WHITE, CYAN, CYAN_L, AMBER = (244, 246, 250), (40, 214, 236), (176, 250, 255), (255, 196, 60)


def load(n):
    a = np.array(Image.open(OUT / f"{n}.png").convert("RGBA"))
    m = MAN[n]
    return np.stack([a[:, i * m["w"]:(i + 1) * m["w"]] for i in range(m["slices"])])


def save(n, v, source):
    s, h, w, _ = v.shape
    v[..., 3] = np.where(v[..., 3] > 128, 255, 0)
    Image.fromarray(np.concatenate(list(v), axis=1)).save(OUT / f"{n}.png")
    MAN[n] = {"file": f"{n}.png", "slices": s, "w": w, "h": h, "source": source}
    print(f"{n:14s} {s} slices of {w}x{h}")


def grid(h, w):
    yy, xx = np.mgrid[:h, :w]
    return xx - (w - 1) / 2, yy - (h - 1) / 2


def tower():
    v = load("arc-tower")
    s, h, w, _ = v.shape
    area = (v[..., 3] > 128).sum((1, 2))
    col0 = next(i for i in range(s) if area[i] < area[0] * 0.3)  # first slice of the bare column
    ys, xs = np.where(v[(col0 + s) // 2, ..., 3] > 128)
    cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
    r_col = (xs.max() - xs.min() + 1) / 2
    yy, xx = np.mgrid[:h, :w]
    d = np.hypot(xx - cx, yy - cy)
    ang = np.arctan2(yy - cy, xx - cx)
    for i in range(col0, s):
        ys, xs = np.where(v[i, ..., 3] > 128)
        r = max(xs.max() - xs.min() + 1, ys.max() - ys.min() + 1) / 2
        cap = r > r_col + 1.5
        v[i][d > r] = 0
        on = d <= r
        # fluted metal: eight panels, a cyan light slot on every other one
        k = np.floor((ang / (2 * np.pi) + 1 / 16) * 8).astype(int) % 8
        rim = on & (d > r - 1.6)
        frac = ((ang / (2 * np.pi) + 1 / 16) * 8) % 1
        base = np.where((k % 2 == 0)[..., None], GUN, GUN_D)
        v[i][rim, :3] = base[rim]
        if cap:
            v[i][rim, :3] = GUN_L if i > s - 4 else GUN
        else:
            band = (i - col0) % 22
            slot = rim & (k % 2 == 0) & (frac > 0.2) & (frac < 0.8)
            if 3 < band < 18:
                v[i][slot, :3] = CYAN if 4 < band < 17 else INK
            if band in (0, 21):
                v[i][rim, :3] = INK
        v[i][on, 3] = 255
    save("arc-tower", v, "assets/source/views-adjusted/arc-tower.png + tools/refine_classic.py")
    print("   column from slice", col0, "radius", r_col, "centre", cx - (w - 1) / 2, cy - (h - 1) / 2)


def crown():
    w = h = 71
    s = 56
    x, y = grid(h, w)
    d, ang = np.hypot(x, y), np.arctan2(x, y)  # 0 = front
    v = np.zeros((s, h, w, 4), np.uint8)
    # cup
    for i in range(15):
        r = 15 + min(i, 6) * 1.1
        on = d <= r
        c = np.zeros((h, w, 3), int)
        c[:] = GUN_D if i < 6 else GUN
        c[d > r - 1.2] = INK if i in (0, 6, 14) else (GUN_D if i < 6 else GUN_L if i > 12 else GUN)
        if i >= 14:
            c[d < r - 4] = CYAN
            c[d < r - 9] = CYAN_L
        v[i][on, :3] = c[on]
        v[i][on, 3] = 255
    # prongs: out from the rim, up, and bending in over the core
    for i in range(6, s):
        t = (i - 6) / (s - 7)
        rad = 19 + 12.5 * np.sin(np.pi * min(1, t * 1.06 + 0.06)) - 5 * t ** 3
        thick = 6.2 - 2.6 * t
        half = 7.6 - 3.4 * t
        for k in range(3):
            a = k * 2 * np.pi / 3
            u = x * np.sin(a) + y * np.cos(a) - rad  # outward
            q = x * np.cos(a) - y * np.sin(a)  # sideways
            on = (np.abs(u) <= thick) & (np.abs(q) <= half)
            c = np.zeros((h, w, 3), int)
            c[:] = GUN_D
            c[u > -1] = ORG
            c[(u > -1) & (q > half - 2.2)] = ORG_D
            c[u > thick - 1.5] = ORG_L if i > s * 0.55 else ORG
            c[np.abs(q) > half - 1] = ORG_D
            if i % 14 == 5:
                c[u > -1] = INK
            if i >= s - 3:
                c[:] = CYAN_L
            c[u < -thick + 1.4] = CYAN if 18 < i and i % 6 < 3 else GUN_D
            v[i][on, :3] = c[on]
            v[i][on, 3] = 255
    save("arc-crown", v, "tools/refine_classic.py (after assets/source/views/arc-crown.png)")


def panel():
    w, h, s = 10, 104, 30
    x, y = grid(h, w)
    v = np.zeros((s, h, w, 4), np.uint8)
    v[..., 3] = 255
    for i in range(s):
        c = np.zeros((h, w, 3), int)
        c[:] = GUN_D
        frame = i < 4 or i >= s - 3
        face = x > 1.5
        c[face] = GUN if frame else ORG
        if not frame:
            stripe = ((y + i) % 13 < 5) & (np.abs(y) < 28)
            c[face & stripe] = WHITE
            c[face & (np.abs(y) > 46)] = GUN
            c[face & (np.abs(np.abs(y) - 41) < 2.5) & (10 < i < 18)] = AMBER
            c[face & (np.abs(np.abs(y) - 32) < 1)] = ORG_D
            c[x < -3] = GUN
        if i in (0, 3, s - 1):
            c[np.abs(x) > 4] = INK
        if i == s - 1:
            c[np.abs(x) < 4] = GUN_L
        v[i][..., :3] = c
    save("base-panel", v, "tools/refine_classic.py")


def hull():
    v = load("airship-hull")
    s, h, w, _ = v.shape
    on = v[..., 3] > 128
    side = on.any(2)  # slice, z
    # what the TOP view shows at each pixel: the rounded shoulders get this colour instead of the slice insides
    top = np.take_along_axis(v[..., :3], (s - 1 - on[::-1].argmax(0))[None, ..., None], 0)[0].astype(float)
    x = np.arange(w) - (w - 1) / 2
    cut = 0
    for y in range(h):
        nose = y > h * 0.8
        tail = h * 0.14 < y < h * 0.36
        if not (nose or tail):
            continue
        zs = np.where(side[:, y])[0]
        if len(zs) < 6:
            continue
        lo = zs.min()
        # the tail fin stands on the hull: use the wide part as the body
        width = on[:, y].sum(1)
        body = np.where(width > width.max() * 0.45)[0]
        lo, hi = body.min(), body.max()
        hw = max(3, min(width.max() / 2, 36))
        yc, hh = (lo + hi) / 2, (hi - lo + 1) / 2 + 0.5
        for z in range(lo, hi + 1):
            lim = hw * np.sqrt(max(0, 1 - ((z - yc) / hh) ** 2)) + 1.5
            keep = np.abs(x) <= lim
            if tail:
                keep |= np.abs(x) > 37  # stabilisers
            cut += int((on[z, y] & ~keep).sum())
            v[z, y, ~keep, 3] = 0
            if z > yc - hh * 0.25:
                shell = on[z, y] & keep & (np.abs(x) <= hw) & (np.abs(x) > lim - 9)
                shade = 0.8 + 0.2 * min(1, max(0, (z - yc) / hh + 0.3))
                v[z, y, shell, :3] = top[y, shell] * shade
    # the round mounting pads: the turning ducts are separate stacks and take their place
    front = np.arange(h) - (h - 1) / 2
    pads = (np.abs(x)[None, :] > 46) & ((np.abs(front - 75) < 26) | (np.abs(front + 12) < 26))[:, None]
    zs = np.where((on & pads[None]).any((1, 2)))[0]
    print("   mounting pads were at slices", zs.min(), "-", zs.max())
    v[:, pads, 3] = 0
    save("airship-hull", v, "assets/source/views-adjusted/airship-hull.png + tools/refine_classic.py")
    print("   voxels removed", cut)


PASSES = {"arc-tower": tower, "arc-crown": crown, "base-panel": panel, "airship-hull": hull}
if __name__ == "__main__":
    for n in sys.argv[1:] or PASSES:
        PASSES[n]()
    (OUT / "stacks.json").write_text(json.dumps(MAN, indent=2, ensure_ascii=False) + "\n")
