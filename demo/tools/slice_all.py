"""Slice every four-view sheet at one shared world pixel density.

The ply2d slicer defaults every sheet to 36 slices, so a rock and a building
come out the same height. Here each asset gets its slice count from its design
size (largest horizontal dimension in grid units) times K art
pixels per unit, keeping the sheet's own drawn proportions.

Usage: python3 -I tools/slice_all.py [name ...]   (run from demo/)
"""
import json, subprocess, sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SLICER = ROOT / "tools" / "vendor" / "views_to_slices.py"
SRC = ROOT / "assets" / "source"
OUT = ROOT / "assets" / "stacks"
CHECK = ROOT / "assets" / "check"
K = 1.5  # art pixels per design grid unit

# name: (largest horizontal design size, extra slicer flags)
ASSETS = {
    "tank-ally-hull": (48, []),
    "tank-ally-turret": (32, []),
    "tank-enemy-hull": (54, []),
    "tank-enemy-turret": (36, []),
    "gunship-body": (52, []),
    "gunship-duct": (18, ["--round"]),
    "prop-pine-a": (20, ["--round"]),
    "prop-pine-b": (16, ["--round"]),
    "prop-pine-c": (26, ["--round"]),
    "prop-rock-a": (16, ["--round"]),
    "prop-rock-b": (24, ["--round"]),
    "prop-rock-c": (10, ["--round"]),
    "prop-windsock": (16, []),
    "prop-barricade": (30, []),
    "prop-crates": (20, []),
    "prop-barrels": (14, []),
    # classic elements
    "airship-hull": (200, []),
    "airship-duct": (34, ["--round"]),
    "airship-bomb": (18, []),
    "arc-tower": (55, []),
    "arc-ring": (33, ["--round"]),
    "arc-crown": (46, []),
    "base-vehicle": (88, []),
    "base-yard": (100, []),
    "base-crane-low": (60, []),
    "base-crane-high": (56, []),
}


def view_boxes(path):
    """Width/height of the four views, left to right (alpha > 128)."""
    al = np.array(Image.open(path).convert("RGBA"))[..., 3] > 128
    cols = al.any(0)
    boxes, x = [], 0
    while x < len(cols):
        if cols[x]:
            s = x
            while x < len(cols) and cols[x]:
                x += 1
            if x - s > 15:
                rows = np.where(al[:, s:x].any(1))[0]
                boxes.append((x - s, rows[-1] - rows[0] + 1))
        x += 1
    return boxes


def source(name):
    adj = SRC / "views-adjusted" / f"{name}.png"
    return adj if adj.exists() else SRC / "views" / f"{name}.png"


def main(names):
    OUT.mkdir(parents=True, exist_ok=True)
    CHECK.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT / "stacks.json"
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
    for name in names:
        size, flags = ASSETS[name]
        src = source(name)
        boxes = view_boxes(src)
        if len(boxes) != 4:
            sys.exit(f"{name}: expected 4 views, found {len(boxes)}")
        (tw, tl), (sw, sh), (fw, fh), _ = boxes
        scale = K * size / max(sw, fw)
        slices = max(4, round(sh * scale))
        strip = OUT / f"{name}.png"
        cmd = [sys.executable, "-I", str(SLICER), str(src), str(strip),
               "--order", "reading", "--top-nose", "down", "--colours", "32",
               "--shade", "0.15", "--slices", str(slices),
               "--preview", str(CHECK / f"{name}-check.png"), *flags]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode:
            sys.exit(f"{name}: slicer failed\n{res.stderr}")
        im = Image.open(strip)
        w, h = im.width // slices, im.height
        assert im.width % slices == 0, f"{name}: strip width {im.width} not divisible by {slices}"
        manifest[name] = {"file": strip.name, "slices": slices, "w": w, "h": h,
                          "source": str(src.relative_to(ROOT))}
        warn = [l for l in res.stdout.splitlines() + res.stderr.splitlines() if "warning" in l]
        print(f"{name:20s} {slices:3d} slices of {w}x{h}  <- {src.parent.name}/{src.name}"
              + ("".join("\n    " + l for l in warn)))
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    main(sys.argv[1:] or list(ASSETS))
