# paper-pixel-units

[中文](README.md) | **English**

Describe a unit in one sentence and get a pixel-art unit that turns 360°, peels apart layer by layer, fires and explodes. **It is not a 3D model, it is a stack of paper-thin slices.**

This is a skill for AI coding agents (Claude Code, Codex and other tools that support `SKILL.md`). You can also use it as a plain command-line tool.

## Install

Put the whole `paper-pixel-units` folder in your skill directory:

- Claude Code: `~/.claude/skills/`
- Codex: `~/.codex/skills/`

Then install two Python libraries: `python3 -m pip install pillow numpy`

## Use

Ask your agent:

> Use paper-pixel-units to make an anti-air truck

It splits the unit into parts, writes the image prompts, cuts the slices, assembles them and opens a preview. **Drawing the four views needs an image-generation tool.** If your agent cannot make images, generate them elsewhere from its prompts and hand the pictures back.

To look at the samples without generating anything:

```bash
python3 scripts/paper.py init my-units
python3 scripts/paper.py serve my-units
```

Open http://127.0.0.1:8010/ and click 「拆层」 to peel the unit apart. 「录制演示」 records a video. Drag to rotate, scroll to zoom, press H to hide the interface.

## How it works

Four views → carved into a few dozen horizontal slices → each slice is a real flat picture → stacked up → rendered at low resolution and scaled up by a whole number, so pixels stay crisp.

## Folders

| Path | What is in it |
|---|---|
| `SKILL.md` | The agent's workflow |
| `references/` | Splitting into parts, image prompts, fixing slices, motion recipes |
| `scripts/paper.py` | The command-line tool |
| `assets/viewer/` | The web viewer template |
| `examples/` | Complete tank and gunship samples: views, slices and check sheets |

## Licence

- Code: MIT, see `LICENSE`
- Sample and scenery art (`examples/`, `assets/viewer/scenery/`): CC BY 4.0, please credit. Made with AI image tools and adjusted by hand
- Third party: see `THIRD_PARTY.md`

Units you make with it are yours, no credit needed.
