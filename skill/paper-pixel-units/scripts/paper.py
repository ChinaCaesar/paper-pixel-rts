#!/usr/bin/env python3
"""纸片像素单位：从四视图到能在网页里动起来的像素单位。

  paper.py init    <项目目录> [--example tank|gunship|all|none]
  paper.py add     <项目目录> <单位名> --kind ground|air|building --part 部件:尺寸[:选项] ...
  paper.py prompts <项目目录> <单位名>
  paper.py slice   <项目目录> <单位名> [部件 ...]
  paper.py check   <项目目录> [单位名]
  paper.py serve   <项目目录> [--port 8010]

需要 Python 3.9+，slice 另需 Pillow 和 NumPy。
"""
from __future__ import annotations

import argparse
import functools
import http.server
import importlib.util
import json
import re
import shutil
import sys
from pathlib import Path

SKILL = Path(__file__).resolve().parent.parent
VIEWER = SKILL / "assets" / "viewer"
EXAMPLES = SKILL / "examples"

DENSITY = 1.5        # 每个设计格对应多少美术像素；同一个项目里不要改，否则单位之间像素大小不一致
COLOURS = 32
SHADE = 0.15
MAX_SLICES = 160     # 再高也能显示，只是层太多、画面和性能都不划算
NAME = re.compile(r"^[a-z0-9][a-z0-9-]*$")
KINDS = ("ground", "air", "building")
WEAPONS = ("shell", "missile", "arc", "none")

STYLE = {
    "ally": "bright orange #e8642c main armor, gunmetal grey #5b6470 secondary, cyan #56d6e8 glass, white stripes",
    "enemy": "sand khaki #c9a96a main armor, dark olive #4f5236 secondary, dark red #8e2a22 stripes",
}

# 旋转件必须平放：切片是水平的，竖着的风扇切出来只剩横线
FLAT = (" (lying flat like a coin on a table, spinning around the vertical axis: only the TOP view shows the full circle"
        " and the blades; the side, front and back views show just its low rim, height less than half its width, no blades visible)")
PROMPT = """Chunky pixel art orthographic model sheet of {subject}, {style}, with rich 3-tone hue-shifted pixel shading (deep cool-shifted shadows, saturated midtones, bright warm top highlights along ridges and edges), bold 3-4px stripes/accents, and crisp specular pixels on glass. Four views in a clean 1x4 horizontal row on a completely flat solid white background:
1. TOP view looking straight down, front pointing DOWN.
2. SIDE view, front pointing LEFT.
3. FRONT view.
4. BACK view.
Strictly orthographic: zero perspective, zero tilt, zero 3/4 angle. Identical scale across all four views so length, width, and height match pixel for pixel. Bold 1px dark outline around each view, solid flat color clusters, crisp internal panel shading, zero anti-aliasing, zero soft edges, zero cast ground shadows, zero grid lines, zero text, zero logos, generous empty space between views. Every thin part (antenna, barrel, strut) is at least 3 pixels thick. Original design, not resembling any unit from an existing game."""


def die(msg: str):
    sys.exit(f"错误：{msg}")


def read_json(p: Path):
    try:
        return json.loads(p.read_text(encoding="utf-8-sig"))
    except FileNotFoundError:
        die(f"找不到 {p}")
    except json.JSONDecodeError as e:
        die(f"{p} 不是有效的 JSON：第 {e.lineno} 行 {e.msg}")


def write_json(p: Path, data):
    p.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def project(path: str) -> Path:
    root = Path(path).resolve()
    if not (root / "app" / "main.js").is_file():
        die(f"{root} 不是单位项目，请先运行 init")
    return root


def unit_dir(root: Path, name: str) -> Path:
    if not NAME.match(name):
        die(f"名称「{name}」只能用小写字母、数字和短横线")
    d = root / "units" / name
    if not (d / "unit.json").is_file():
        die(f"没有单位「{name}」，请先运行 add")
    return d


def refresh_index(root: Path):
    """展示页的单位列表 = 已经切好片的单位。"""
    names = sorted(p.parent.parent.name for p in (root / "units").glob("*/slices/slices.json"))
    write_json(root / "units" / "index.json", names)


# ---------------------------------------------------------------- 命令

def cmd_init(a):
    root = Path(a.project).resolve()
    if root.exists() and any(root.iterdir()):
        die(f"{root} 不是空目录，不会覆盖已有文件")
    shutil.copytree(VIEWER, root, dirs_exist_ok=True)
    (root / "units").mkdir(exist_ok=True)
    names = [p.name for p in sorted(EXAMPLES.iterdir()) if p.is_dir()] if a.example == "all" else \
            [] if a.example == "none" else [a.example]
    for n in names:
        shutil.copytree(EXAMPLES / n, root / "units" / n)
    refresh_index(root)
    print(f"已创建 {root}，示例：{'、'.join(names) or '无'}")


def parse_part(text: str) -> dict:
    bits = text.split(":")
    if len(bits) < 2 or not NAME.match(bits[0]):
        die(f"部件「{text}」写法应为 部件:尺寸[:选项]，例如 turret:32:aim")
    try:
        size = float(bits[1])
    except ValueError:
        die(f"部件「{text}」的尺寸不是数字")
    if not 4 <= size <= 200:
        die(f"部件「{bits[0]}」的尺寸应在 4～200 设计格之间")
    part = {"id": bits[0], "size": int(size) if size.is_integer() else size, "describe": "TODO"}
    for opt in bits[2:]:
        if opt == "round":
            part["round"] = True
        elif opt in ("aim", "spin"):
            part["motion"] = opt
        else:
            die(f"未知选项「{opt}」，可用：round、aim、spin")
    return part


def cmd_add(a):
    root = project(a.project)
    if not NAME.match(a.unit):
        die("单位名只能用小写字母、数字和短横线")
    d = root / "units" / a.unit
    if d.exists():
        die(f"{d} 已存在，不会覆盖")
    parts = [parse_part(t) for t in a.part]
    if len({p["id"] for p in parts}) != len(parts):
        die("部件名重复")
    for p in parts[1:]:
        p["parent"] = parts[0]["id"]
        p["mount"] = "auto"
        if p.get("motion") == "aim":
            p["pivot"] = "auto"
    unit = {"title": a.title or a.unit, "kind": a.kind, "team": a.team, "weapon": a.weapon, "parts": parts}
    (d / "views").mkdir(parents=True)
    write_json(d / "unit.json", unit)
    print(f"已创建 {d / 'unit.json'}\n下一步：把每个部件的 describe 改成英文外形描述，再运行 prompts")


def cmd_prompts(a):
    d = unit_dir(project(a.project), a.unit)
    unit = read_json(d / "unit.json")
    out = [f"# {unit['title']}：四视图提示词\n",
           "每个部件单独生成一张横版 PNG，存到对应文件名。提示词原样使用，不要改写。\n"]
    for p in unit["parts"]:
        desc = p.get("describe", "").strip()
        if not desc or desc == "TODO":
            die(f"部件「{p['id']}」还没有填写 describe（英文外形描述）")
        style = unit.get("style") or STYLE.get(unit.get("team", "ally"), STYLE["ally"])
        if p.get("motion") == "spin":
            desc += FLAT
        out += [f"## {p['id']} → `views/{p['id']}.png`\n", "```text", PROMPT.format(subject=desc, style=style), "```\n"]
    (d / "prompts.md").write_text("\n".join(out), encoding="utf-8")
    print(f"已写入 {d / 'prompts.md'}（{len(unit['parts'])} 个部件）")


def load_slicer():
    try:
        import numpy  # noqa: F401
        import PIL  # noqa: F401
    except ImportError as e:
        die(f"缺少 {e.name}，请先安装：python3 -m pip install pillow numpy")
    spec = importlib.util.spec_from_file_location("views_to_slices", SKILL / "scripts" / "vendor" / "views_to_slices.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def slice_part(v2s, d: Path, part: dict) -> tuple[dict, list[str]]:
    import numpy as np
    from PIL import Image

    pid = part["id"]
    src = d / "views" / f"{pid}.png"
    if not src.is_file():
        die(f"缺少四视图 {src}")
    clean = v2s.remove_background(np.array(Image.open(src).convert("RGBA")), tol=part.get("bgTolerance", 28))
    try:
        top, side, front, _back = v2s.find_views(clean, order="reading")
    except ValueError as e:
        die(f"部件「{pid}」没有找到正好 4 个视图（对照 references/slicing.md 的 A1）\n  {e}")

    # 切片数由设计尺寸决定，这样坦克、树和楼的像素一样大
    scale = DENSITY * part["size"] / max(side.shape[1], front.shape[1])
    n = max(4, round(side.shape[0] * scale))
    warns: list[str] = []
    if n > MAX_SLICES:
        die(f"部件「{pid}」会切成 {n} 层，超过 {MAX_SLICES}；请减小 size，或把高处拆成另一个部件")
    raw: list[str] = []
    vol, views = v2s.views_to_slices(
        clean, slices=n, top_nose="down", side_nose="left", order="reading", colours=COLOURS,
        shade=SHADE, round_=bool(part.get("round")), bevel=int(part.get("bevel", 0)), warnings_out=raw)
    warns += [f"A2 视图比例不一致：{w}" for w in raw]
    warns += [f"A3 第 {a}～{b} 层有 1 像素宽的细件，转动时会闪烁" for a, b in v2s.thin_runs(vol)]

    solid = vol[..., 3] > 0
    empty = [z for z in range(len(vol)) if not solid[z].any()]
    if empty:
        warns.append(f"A4 有 {len(empty)} 层是空的（第一处在第 {empty[0]} 层），部件会断开")
    ys, xs = np.nonzero(solid.any(0))
    if len(xs) == 0:
        die(f"部件「{pid}」切片后没有任何像素（A4）")
    h, w = solid.shape[1:]
    off = max(abs(xs.mean() - (w - 1) / 2) / w, abs(ys.mean() - (h - 1) / 2) / h)
    if off > 0.12 and part.get("motion") == "spin":
        warns.append(f"A5 重心偏离中心 {off:.0%}，旋转会甩动；请设置 pivot 或重画居中")

    for sub in ("slices", "check"):
        (d / sub).mkdir(exist_ok=True)
    Image.fromarray(np.concatenate(list(vol), axis=1)).save(d / "slices" / f"{pid}.png")
    v2s.build_preview(vol, views, d / "check" / f"{pid}.png")
    return {"slices": int(vol.shape[0]), "w": int(vol.shape[2]), "h": int(vol.shape[1])}, warns


def cmd_slice(a):
    root = project(a.project)
    d = unit_dir(root, a.unit)
    problems = validate_unit(d, need_slices=False)
    if problems:
        die("unit.json 有问题：\n  " + "\n  ".join(problems))
    unit = read_json(d / "unit.json")
    ids = [p["id"] for p in unit["parts"]]
    for want in a.parts:
        if want not in ids:
            die(f"unit.json 里没有部件「{want}」")
    v2s = load_slicer()
    meta_path = d / "slices" / "slices.json"
    meta = read_json(meta_path) if meta_path.is_file() else {}
    count = 0
    for part in unit["parts"]:
        if a.parts and part["id"] not in a.parts:
            continue
        info, warns = slice_part(v2s, d, part)
        meta[part["id"]] = info
        print(f"{part['id']}：{info['slices']} 层，每层 {info['w']}×{info['h']}，检查图 {d / 'check' / (part['id'] + '.png')}")
        for w in warns:
            print(f"  注意 {w}")
        count += len(warns)
    write_json(meta_path, {k: meta[k] for k in ids if k in meta})
    refresh_index(root)
    print(f"完成，{count} 条注意。请打开检查图逐张看，再启动 serve")


def validate_unit(d: Path, need_slices: bool = True) -> list[str]:
    unit = read_json(d / "unit.json")
    bad: list[str] = []
    if unit.get("kind") not in KINDS:
        bad.append(f"kind 应为 {' / '.join(KINDS)}")
    if unit.get("weapon", "none") not in WEAPONS:
        bad.append(f"weapon 应为 {' / '.join(WEAPONS)}")
    parts = unit.get("parts") or []
    if not parts:
        return bad + ["parts 是空的"]
    seen: set[str] = set()
    for i, p in enumerate(parts):
        pid = p.get("id", "")
        if not NAME.match(pid) or pid in seen:
            bad.append(f"第 {i + 1} 个部件的 id 无效或重复")
            continue
        if not isinstance(p.get("size"), (int, float)) or not 4 <= p["size"] <= 200:
            bad.append(f"{pid}：size 应为 4～200 的数字")
        parent = p.get("parent")
        if i == 0 and parent:
            bad.append(f"{pid}：第一个部件是主体，不能有 parent")
        if i > 0 and parent not in seen:
            bad.append(f"{pid}：parent 必须是排在它前面的部件")
        if p.get("motion") not in (None, "aim", "spin"):
            bad.append(f"{pid}：motion 只能是 aim 或 spin")
        for key in ("mount", "pivot"):
            v, size = p.get(key, "auto"), 3 if key == "mount" else 2
            if v != "auto" and not is_vec(v, size):
                bad.append(f"{pid}：{key} 应为 \"auto\" 或 {size} 个数字")
        for v in p.get("mounts", []):
            if not is_vec(v, 3):
                bad.append(f"{pid}：mounts 里每一项应为 3 个数字")
        for v in p.get("muzzles", []):
            if not is_vec(v, 3):
                bad.append(f"{pid}：muzzles 里每一项应为 3 个数字")
        seen.add(pid)
    if unit.get("script") and not (d / unit["script"]).is_file():
        bad.append(f"找不到动作脚本 {unit['script']}")
    if need_slices:
        meta_path = d / "slices" / "slices.json"
        if not meta_path.is_file():
            return bad + ["还没有切片，请运行 slice"]
        meta = read_json(meta_path)
        for pid in seen:
            strip = d / "slices" / f"{pid}.png"
            if pid not in meta or not strip.is_file():
                bad.append(f"{pid}：缺少切片")
                continue
            head = strip.read_bytes()[:24]  # PNG 头里就有宽高，不必为检查安装 Pillow
            size = (int.from_bytes(head[16:20], "big"), int.from_bytes(head[20:24], "big"))
            m = meta[pid]
            if size != (m["w"] * m["slices"], m["h"]):
                bad.append(f"{pid}：切片图 {size[0]}×{size[1]} 与 slices.json 不一致，请重新切片")
    return bad


def unit_hints(d: Path) -> list[str]:
    """能预览但多半装错或画错的地方。"""
    unit, meta = read_json(d / "unit.json"), read_json(d / "slices" / "slices.json")
    out: list[str] = []
    for p in unit["parts"]:
        pid, m = p["id"], meta[p["id"]]
        if p.get("motion") == "spin":
            if m["slices"] > max(m["w"], m["h"]):
                out.append(f"A6 {pid}：旋转件比它的宽度还高，多半画成了竖着的圆盘；请按 prompts.md 重出平放的四视图")
            if not p.get("round"):
                out.append(f"A7 {pid}：旋转件没有写 \"round\": true，圆形会切成方块")
        at = p.get("mounts", [])
        near = [(a, b) for i, a in enumerate(at) for b in at[i + 1:]
                if ((a[0] - b[0]) ** 2 + (a[2] - b[2]) ** 2) ** 0.5 < max(m["w"], m["h"]) * 0.7 and abs(a[1] - b[1]) < m["slices"]]
        if near:
            out.append(f"A8 {pid}：有 {len(near)} 对安装位置重叠，例如 {near[0][0]} 和 {near[0][1]}；mounts 是 [右, 上, 前]，不要把高度当成左右")
    return out


def is_vec(v, n: int) -> bool:
    return isinstance(v, list) and len(v) == n and all(isinstance(x, (int, float)) for x in v)


def cmd_check(a):
    root = project(a.project)
    names = [a.unit] if a.unit else [p.parent.name for p in sorted((root / "units").glob("*/unit.json"))]
    failed = False
    for n in names:
        bad = validate_unit(unit_dir(root, n))
        failed |= bool(bad)
        hints = [] if bad else unit_hints(unit_dir(root, n))
        print(f"{n}：{'未通过' if bad else f'能预览，但有 {len(hints)} 处要处理' if hints else '通过'}")
        for b in bad + hints:
            print(f"  {b}")
    if not names:
        die("项目里还没有单位")
    sys.exit(1 if failed else 0)


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".json": "application/json"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")  # 重新切片后刷新就能看到
        super().end_headers()

    def log_message(self, *args):
        pass


def cmd_serve(a):
    root = project(a.project)
    refresh_index(root)
    try:
        srv = http.server.ThreadingHTTPServer(("127.0.0.1", a.port), functools.partial(Handler, directory=str(root)))
    except OSError as e:
        die(f"端口 {a.port} 打不开（{e.strerror}），换一个：--port {a.port + 1}")
    print(f"打开 http://127.0.0.1:{a.port}/ ，按 Ctrl+C 停止", flush=True)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


def main():
    for s in (sys.stdout, sys.stderr):  # Windows 控制台默认编码写不出中文
        if hasattr(s, "reconfigure"):
            s.reconfigure(encoding="utf-8", errors="replace")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("init", help="新建项目")
    c.add_argument("project")
    c.add_argument("--example", choices=["tank", "gunship", "all", "none"], default="all")
    c.set_defaults(fn=cmd_init)
    c = sub.add_parser("add", help="新增单位")
    c.add_argument("project")
    c.add_argument("unit")
    c.add_argument("--kind", choices=KINDS, required=True)
    c.add_argument("--part", action="append", required=True, metavar="部件:尺寸[:选项]")
    c.add_argument("--title")
    c.add_argument("--team", choices=list(STYLE), default="ally")
    c.add_argument("--weapon", choices=WEAPONS, default="none")
    c.set_defaults(fn=cmd_add)
    c = sub.add_parser("prompts", help="生成四视图提示词")
    c.add_argument("project")
    c.add_argument("unit")
    c.set_defaults(fn=cmd_prompts)
    c = sub.add_parser("slice", help="四视图切片")
    c.add_argument("project")
    c.add_argument("unit")
    c.add_argument("parts", nargs="*")
    c.set_defaults(fn=cmd_slice)
    c = sub.add_parser("check", help="检查单位文件")
    c.add_argument("project")
    c.add_argument("unit", nargs="?")
    c.set_defaults(fn=cmd_check)
    c = sub.add_parser("serve", help="本机预览")
    c.add_argument("project")
    c.add_argument("--port", type=int, default=8010)
    c.set_defaults(fn=cmd_serve)
    a = p.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
