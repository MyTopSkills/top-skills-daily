# Ep. 69 · wet-pixels (2026-12-31)

**Repository:** https://github.com/DeadInternetStudios/wet-pixels
**Category:** Design & UI
**Date:** 2026-12-31

**Summary:** Pixel art that catches light — install it in Claude Code / Codex to draw, animate and export sprite sheets, then the same pixels take real-time 3D light, weather and day-night shifts in Godot, with reflections on rainy ground.
**Publisher:** Dead Internet Studios (creator: numbers)
**License:** MIT (currently 0.2.0 alpha.1, experimental)

## Why this pick

- **Brand new and exploding:** created 2026-12-30T17:21:59Z; measured **1,933 stars / 192 forks** on 2026-12-31 08:56 Asia/Shanghai; Upstar ranked it #1 for 24h star growth (+1,758, 2026-12-30 23:52 UTC).
- **A new idea:** not another image generator — 2D pixels stay linked to their original layers and act as smart, lightable objects in the engine.
- **X, honestly recorded:** no hot X post found; this episode uses official examples (Moon Gate fox block, bundled ghost).

## What it does

- Type `/pixel ...` in Claude Code or `$pixel ...` in Codex; the agent drives the same local Python tools.
- Draw, animate and export sprite sheets (PNG + actor.json frame data, WebP) without Godot; import ZIP / Aseprite packs, check sliding feet, keep original timing.
- Pixel tracing: every pixel links back to its layer; see which poses a color fix affects before applying it.
- Godot 4.8 real-time rendering: 3D light, rain/snow, day-night at a key press, wet-ground reflections, moving leaf shadows, hand sockets that hold a lantern/sword/rod through a walk cycle.
- Targets: inconsistent style/pixel size/palette, sliding feet, jitter, flickering outlines, broken parallax, static shadows, rain through roofs.

**Honest limits:** alpha release; light/weather/depth controls are partly experimental.

## Use cases

1. Indie game characters: draw + walk cycle + sprite sheet in one flow.
2. Day-night and weather systems without redrawing the scene.
3. Reviving old art packs: check foot sliding, unify palettes.
4. Mood scenes like the neon laundromat rain reflection (official Spin Cycle still).
5. Teaching: click a pixel, trace it to its layer.

## Architecture

No architecture diagram in the README; text flow from the repo:

```
User /pixel or $pixel -> agent calls local tools via skills/pixel
-> pixel.py / Python toolkit draws, animates, traces layers
-> export PNG/JSON/WebP sprite sheets (any engine)
-> or Godot 4.8 stage: real-time light/weather/day-night
```

## Install / Usage

- Send the repo link to your agent and ask it to install the skill and run the health check; try the bundled ghost first.
- Manual: Python 3.10+, Pillow 10+, `python -m pip install .` then `pixel doctor`; live lighting needs Godot 4.8 stable.

## Heat sources

- GitHub repo page measured 2026-12-31 08:56 CST: 1,933 stars, 192 forks, MIT, created 2026-12-30; README read in full.
- Upstar 24h chart #1 (+1,758); no hot X post found.

## 抖音文案
- 标题：像素画，开始吃光了
- 正文：wet-pixels 是个像素画 AI Skill：给 Claude Code / Codex 装上就能画、做动画、导出精灵图，进 Godot 后光照天气昼夜实时变，雨天地面还会反光。昨天刚建仓，一天冲到 1,933 星。源码在 DeadInternetStudios/wet-pixels。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #像素画 #游戏开发

## YouTube 文案
- Title: Pixel Art That Catches Light — 1,933 Stars in a Day
- Description: wet-pixels is an agent skill for Claude Code and Codex that draws, animates and exports pixel art, then lights the same pixels in Godot with real-time 3D light, weather and day-night shifts. Launched yesterday, it already hit 1,933 stars. Source: DeadInternetStudios/wet-pixels.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #PixelArt #Godot

## Video & Publishing

- X: https://x.com/ITopSkills/status/2138441748972286059
- YouTube: https://www.youtube.com/watch?v=tJTPqz1-yDM

*From the 2026-12-31 daily report; stars measured that day. Ep. 69, 69 straight days since 2026-10-24.*
