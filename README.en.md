# paper-pixel-rts

[中文](README.md) | **English** | [Join the community](#join-the-community) | [Website: Tooliva AI](https://toolivaai.com)

![Arc tower firing](media/battle.gif)

It looks 3D, but there is **not a single 3D model** in it. Every unit is a stack of flat, horizontal pixel-art slices that turns, unfolds, fires and explodes live in the browser.

![The gunship pulled apart into slices](media/slices.jpg)

There are two things in this repository:

| Folder | What is in it |
|---|---|
| `demo/` | The gunship, arc tower, mobile base and airship: source, four-view art, slices, and sound effects synthesized in code |
| `skill/paper-pixel-units/` | A skill for AI coding agents: describe a unit in one sentence and get your own paper-slice version |

This is a scripted showcase, not a full game.

## See it

You need [Node.js](https://nodejs.org/) 20.19 or later.

- Windows: double-click `demo/start.cmd`
- Elsewhere: run `node demo/tools/serve.mjs`, then open http://127.0.0.1:5180/

Keys: `1` full show · `2` airship attack · `3` peel into slices · `4` base unfolds · `5` arc tower rises · `6` chain lightning · `7` airship crash · `M` mute · `H` hide the interface. Drag to look around, scroll to zoom.

The interface follows your browser's language. Add `?lang=en` or `?lang=zh` to the address to choose one.

## Make your own unit

1. Copy the whole `skill/paper-pixel-units` folder into `~/.claude/skills/` (Claude Code) or `~/.codex/skills/` (Codex)
2. Install the Python libraries: `python3 -m pip install pillow numpy`
3. Ask your agent:

> Use paper-pixel-units to make an anti-air truck

Only want the skill? Download it free from [Tooliva AI](https://toolivaai.com/skills/4), no sign-in needed.

Drawing the four views needs an image-generation tool. See the [skill guide](skill/paper-pixel-units/README.en.md) for details. The skill's internal instructions and its viewer are in Chinese; agents follow them fine when you write in English.

## Join the community

Made a unit of your own? Slices coming out crooked? Curious what others are building? Come and chat. Pick whichever app you already use.

<img src="media/community/join-en.png" width="520" alt="Left: QR code for the Telegram group. Right: QR code for the WeChat group">

Scan the left code for Telegram or the right one for WeChat, or [join on Telegram here](https://t.me/+nl9tf8QoX2E4ZWY1).

The WeChat code is replaced from time to time. If it has expired, join on Telegram or open an issue and we will update it.

## More tools for game art

This project is made by the team behind [Tooliva AI](https://toolivaai.com), online art tools for game developers that run in your browser:

| What you want to do | Tool |
|---|---|
| Animate a character | [Animation Editor](https://toolivaai.com/character-workbench/studio) |
| Cut a sheet into separate sprites | [Sprite Cutter](https://toolivaai.com/tools/sprite-cutter) |
| Pack loose images into an atlas | [Sprite Sheet Packer](https://toolivaai.com/tools/texture-packer) |
| Turn a video into frames | [Video to Frames](https://toolivaai.com/video-to-frames) |
| Remove an image background | [Background Removal](https://toolivaai.com/smart-matting) |
| Find more game development skills | [Skill library](https://toolivaai.com/skills) |

## Change the code

```bash
cd demo
npm install
npm run dev
```

| File | What it does |
|---|---|
| `src/stack.ts` | The core: stacks slices into a unit |
| `src/pipeline.ts` | Renders at low resolution, then scales up by a whole number |
| `src/classic/actors.ts`, `gunship.ts` | How each unit moves |
| `src/classic/show.ts` | The show's script and camera |
| `src/classic/arc.ts`, `energy.ts` | Lightning and energy effects |
| `src/classic/synth.ts` | Every sound effect, synthesized in code with no audio files |

Run `sh tools/build.sh` afterwards to refresh `dist/`.

## How it works

1. Draw four views: top, side, front and back
2. Cut them by height into a few dozen slices; the gunship's hull has 41
3. Stack the slices, each a small flat picture, from the bottom up
4. Render at low resolution and scale up by a whole number, so pixels stay crisp

After changing the four views in `demo/`, run these in order:

1. `python3 tools/key_views.py NAME` removes the white background
2. `python3 tools/slice_all.py NAME` cuts the slices
3. `python3 tools/refine_classic.py NAME` rounds shapes that slicing gets wrong, such as the tower's column and crown and the airship's nose. Run it every time you re-slice the airship or the arc tower

## Licence

- Code: [MIT](LICENSE)
- Artwork: [CC BY 4.0](demo/assets/LICENSE), please credit; made with AI image tools and adjusted by hand
- Third-party code: [THIRD_PARTY.md](THIRD_PARTY.md)

Units you make with the skill are yours, no credit needed. All unit designs, names and sounds are original. This project is not affiliated with any commercial game or its owners.
