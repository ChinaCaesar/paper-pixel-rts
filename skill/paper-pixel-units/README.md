# 纸片像素单位 · paper-pixel-units

**中文** | [English](README.en.md)

一句话做出能 360° 旋转、逐层拆开、会开火会爆炸的像素单位。**它不是 3D 模型，是一叠纸片。**

这是一个给 AI 编程助手用的 skill（Claude Code、Codex 等支持 `SKILL.md` 的工具都可以用），也可以当普通命令行工具使用。

## 安装

把整个 `paper-pixel-units` 文件夹放到 skill 目录：

- Claude Code：`~/.claude/skills/`
- Codex：`~/.codex/skills/`

再装两个 Python 库：`python3 -m pip install pillow numpy`

## 用法

对 AI 说：

> 用 paper-pixel-units 做一辆防空车

它会拆部件、写提示词、切片、装配并打开预览。**四视图需要能生成图片的工具**；你的 AI 不能出图时，把它写好的提示词拿到别处生成，再把图片交给它继续。

只想先看效果，不需要出图：

```bash
python3 scripts/paper.py init my-units
python3 scripts/paper.py serve my-units
```

打开 http://127.0.0.1:8010/ ，点「拆层」。点「录制演示」可以导出视频。鼠标拖动旋转，滚轮缩放，H 键隐藏界面。

## 原理

四视图 → 雕刻成几十层水平切片 → 每层是一张真实的水平小图片 → 逐层叠起来 → 低分辨率渲染后整数倍放大，保持像素硬边。

## 目录

| 路径 | 内容 |
|---|---|
| `SKILL.md` | AI 的操作流程 |
| `references/` | 拆部件、出图、切片排错、动作配方 |
| `scripts/paper.py` | 命令行工具 |
| `assets/viewer/` | 网页展示模板 |
| `examples/` | 坦克、炮艇的完整素材：四视图、切片、检查图 |

## 许可

- 代码：MIT，见 `LICENSE`
- 示例和场景素材（`examples/`、`assets/viewer/scenery/`）：CC BY 4.0，使用时请注明出处。素材由 AI 生图工具生成并经人工调整
- 第三方：见 `THIRD_PARTY.md`

你用它做出来的单位归你自己，不需要署名。
