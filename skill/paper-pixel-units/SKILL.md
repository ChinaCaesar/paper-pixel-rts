---
name: paper-pixel-units
description: 制作“纸片像素单位”（sprite stacking / 切片堆叠）：从一句描述到能在网页里 360° 旋转、逐层拆开、移动、开火和爆炸的像素 3D 单位。用户想做像素 3D 或伪 3D 的坦克、飞机、建筑等游戏单位，想把四视图变成切片，或提到“纸片像素”“切片堆叠”“sprite stacking”时使用。不用于真 3D 建模、普通逐帧像素动画或制作完整游戏。
---

# 纸片像素单位

把一个物体画成顶、侧、前、后四张正交图，切成几十层水平薄片，再逐层叠回去。画面是像素画，却能转到任意角度。

交付物是一个网页项目：打开就能看到单位在雪地上旋转、拆层合拢、组装、移动、开火、受击和摧毁，并能一键录成视频。

## 需要什么

- Python 3.9 以上，加 Pillow 和 NumPy：`python3 -m pip install pillow numpy`
- 支持 WebGL2 的新版 Chrome 或 Edge
- **能生成图片的工具**。当前环境没有时，把第 2 步的提示词交给用户去别处出图，拿到 PNG 后从第 3 步继续。不要用代码画几何图形冒充四视图。

下文的 `paper.py` 指本 skill 目录下的 `scripts/paper.py`，请用完整路径运行。Windows 上把 `python3` 换成 `python`。 用 PowerShell 改 `unit.json` 容易弄坏中文，请用编辑工具或 Python 按 UTF-8 写入。

## 流程

### 1. 拆部件

先读 [references/design.md](references/design.md)，决定这个单位分几个部件、各多大。用户只给了名字时，自己定外形和配色并说明，不必逐项追问。

```bash
python3 paper.py init my-units                 # 新项目，自带坦克和炮艇两个示例
python3 paper.py add my-units aa-truck --title 防空车 --kind ground --weapon shell \
  --part hull:46 --part gun:26:aim
```

`部件:尺寸[:选项]`，尺寸是最长水平边的设计格数。选项：`aim` 会瞄准和后坐，`spin` 持续旋转，`round` 圆形截面。第一个部件是主体。

然后编辑 `units/<单位>/unit.json`，把每个部件的 `describe` 写成英文外形描述。

### 2. 出四视图

```bash
python3 paper.py prompts my-units aa-truck      # 写出 units/aa-truck/prompts.md
```

逐个部件出图，存成 `units/<单位>/views/<部件>.png`。提示词**原样使用**：视图顺序和朝向改了，切出来就是错的。

出图后先看一眼再切：正好四个视图、顶视图车头朝下、侧视图车头朝左、没有文字和投影。不合格直接重出，切片修不好坏图。细则见 [references/prompts.md](references/prompts.md)。

### 3. 切片并检查

```bash
python3 paper.py slice my-units aa-truck        # 可在末尾加部件名，只切其中几个
python3 paper.py check my-units
```

**必须打开 `units/<单位>/check/<部件>.png` 亲眼看**：8 个角度都要像同一个物体。命令没有报错不代表造型正确，前后画反、比例失真都只能看出来。

输出里的 `A1`～`A8` 和看图发现的 `B` 类问题，对照 [references/slicing.md](references/slicing.md) 处理。

### 4. 装配和预览

```bash
python3 paper.py serve my-units                 # 打开 http://127.0.0.1:8010/
```

对照检查：部件有没有装歪、悬空或陷进去；炮口位置对不对；拆层再合拢是否完整。位置用 `unit.json` 的 `mount`、`pivot`、`muzzles` 调整，字段说明见 [references/design.md](references/design.md#unitjson)。

看不到浏览器画面时，如实说明这一步没有验证，请用户打开确认，不要声称效果没问题。

### 5. 招牌动作（按需）

通用动作对多数单位已经够用。用户要“基地展开”“飞艇投弹”“磁暴蓄能”这类专属动作时，读 [references/motion.md](references/motion.md)，在单位目录写一个 `motion.js`。每个单位先只做一个招牌动作。

### 6. 交付

告诉用户：项目路径、启动命令、哪些检查过、哪些没有。提醒可以点「录制演示」导出视频；画面尺寸跟随浏览器窗口，按像素倍率取整，可能多出几个像素。

## 底线

- **原创外形**：可以借鉴类型（坦克、飞艇、电塔），不复制现有游戏的单位、阵营标志、名称和语音。用户点名要某款游戏的单位时，做同类型的原创设计，并说明。
- **一个项目一个密度**：不要改 `paper.py` 里的 `DENSITY`，也不要手动缩放切片图，否则单位之间像素大小不一致。
- **不改 `scripts/vendor/`**：那是第三方切片工具，问题在四视图和参数上解决。
- 重新切片会覆盖 `slices/` 和 `check/`，不会动 `views/` 和 `unit.json`。
