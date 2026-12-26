# 纸片像素风 RTS 演示 · paper-pixel-rts

**中文** | [English](README.en.md) | [加入交流群](#加入交流群) | [官网 Tooliva AI](https://toolivaai.com/zh)

![磁暴塔放电](media/battle.gif)

看着像 3D，其实**没有一个 3D 模型**：每个单位都是一叠水平的像素纸片，在浏览器里实时旋转、展开、开火、爆炸。

![炮艇拉开成一层层纸片](media/slices.jpg)

仓库里有两样东西：

| 目录 | 内容 |
|---|---|
| `demo/` | 炮艇、磁暴塔、基地车、飞艇的完整演示：源码、四视图、切片、代码合成的音效 |
| `skill/paper-pixel-units/` | 给 AI 编程助手用的 skill：说一句话，做出你自己的纸片单位 |

这是一段固定脚本的效果演示，不是完整游戏。

## 先看效果

需要 [Node.js](https://nodejs.org/) 20.19 或更高版本。

- Windows：双击 `demo/start.cmd`
- 其他系统：运行 `node demo/tools/serve.mjs`，再打开 http://127.0.0.1:5180/

按键：`1` 完整演出 · `2` 飞艇压境 · `3` 拆成纸片 · `4` 基地车展开 · `5` 磁暴塔升起 · `6` 电弧连劈 · `7` 击落飞艇 · `M` 静音 · `H` 隐藏界面。拖动画面看四周，滚轮缩放。

界面语言跟随浏览器，也可以在网址后加 `?lang=zh` 或 `?lang=en` 指定。

## 做你自己的单位

1. 把 `skill/paper-pixel-units` 整个文件夹复制到 `~/.claude/skills/`（Claude Code）或 `~/.codex/skills/`（Codex）
2. 装 Python 库：`python3 -m pip install pillow numpy`
3. 对 AI 说：

> 用 paper-pixel-units 做一辆防空车

只想要 skill，不想下载整个仓库？可以在 [Tooliva AI 的 Skill 页面](https://toolivaai.com/zh/skills/4)免费下载，不用登录。

画四视图需要能生成图片的工具。详细用法见 [skill 说明](skill/paper-pixel-units/README.md)。

## 加入交流群

做出了自己的单位、切片切歪了，或者想看看别人做了什么，都欢迎进群聊。两个群选你顺手的就行。

<img src="media/community/join-zh.png" width="520" alt="左边是微信群二维码，右边是 Telegram 群二维码">

微信扫左边，Telegram 扫右边，也可以[点这里加入 Telegram 群](https://t.me/+nl9tf8QoX2E4ZWY1)。

微信群二维码会定期更换。扫码提示过期的话，可以先进 Telegram 群，或提一个 Issue 提醒我们更新。

## 更多做游戏素材的工具

这个项目由 [Tooliva AI](https://toolivaai.com/zh) 团队制作。我们做的是给游戏开发者用的在线素材工具，打开浏览器就能用：

| 你想做的事 | 工具 |
|---|---|
| 做角色动画 | [角色动画编辑器](https://toolivaai.com/zh/character-workbench/studio) |
| 把一张大图切成单个素材 | [精灵图切割](https://toolivaai.com/zh/tools/sprite-cutter) |
| 把零散图片打包成图集 | [智能精灵图打包](https://toolivaai.com/zh/tools/texture-packer) |
| 把视频变成序列帧 | [视频转序列帧](https://toolivaai.com/zh/video-to-frames) |
| 抠掉图片背景 | [智能抠图](https://toolivaai.com/zh/smart-matting) |
| 找更多游戏开发 skill | [Skill 资源库](https://toolivaai.com/zh/skills) |

## 改代码

```bash
cd demo
npm install
npm run dev
```

| 文件 | 管什么 |
|---|---|
| `src/stack.ts` | 核心：把切片叠成单位 |
| `src/pipeline.ts` | 低分辨率渲染，再整数倍放大 |
| `src/classic/actors.ts`、`gunship.ts` | 每个单位的动作 |
| `src/classic/show.ts` | 演出脚本和镜头 |
| `src/classic/arc.ts`、`energy.ts` | 电弧和能量效果 |
| `src/classic/synth.ts` | 全部音效，代码合成，没有外部音频 |

改完运行 `sh tools/build.sh` 更新 `dist/`。

## 原理

1. 画出顶、侧、前、后四张视图
2. 按高度切成几十层，炮艇机身是 41 层
3. 每层是一张水平小图片，从下往上叠
4. 低分辨率渲染，整数倍放大，像素边缘保持硬朗

修改 `demo/` 的四视图后，按顺序运行：

1. `python3 tools/key_views.py 名字`：抠掉白底
2. `python3 tools/slice_all.py 名字`：切片
3. `python3 tools/refine_classic.py 名字`：修圆塔柱、塔冠、艇首这类切不准的形状。飞艇和磁暴塔每次重新切片后都要运行

## 许可

- 代码：[MIT](LICENSE)
- 图片素材：[CC BY 4.0](demo/assets/LICENSE)，使用时请注明出处；素材由 AI 生图工具生成，并经人工调整
- 第三方代码：[THIRD_PARTY.md](THIRD_PARTY.md)

你用 skill 做出来的单位归你自己，不需要署名。单位造型、名称、音效均为原创，本项目与任何商业游戏及其权利方无关。
