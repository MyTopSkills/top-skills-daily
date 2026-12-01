# Ep. 11 · pixelfx (2026-11-03)

**Repository:** https://github.com/patch-gg/pixelfx
**Category:** Design & UI
**Date:** 2026-11-03

**Summary:** 244 pixel-art game effects, each one drawn by a small piece of code, plus a Claude Code skill that helps you find effects, use effects, and export effects — and build new ones on a "draft → render → review the sample sheet → revise" loop.

## Why this pick

- **A brand-new repo, made public last week**: the repo page shows it was created on **2026-10-30** — only 4 days ago.
- **Growing fast**: a third-party review recorded about 2,000 stars on 2026-11-01; on 2026-11-03 the repo page showed **3,505 stars and 474 forks** — roughly 1,500 new stars in two days (during verification, GitHub's caches showed forks fluctuating between 471–475, still climbing fast; the screen recording showed 475).
- **A change of lane**: Episodes 6–9 were four design skills in a row, and Episode 10 was about memory — this one switches to the game-dev lane, a "game feel" toolkit for indie developers and game jams, with no overlap with earlier episodes.
- **Data sources and dates**: star count, fork count, creation date, and license were all measured live on the GitHub repo page on 2026-11-03; the ~2,000 stars on Nov 1 comes from an explainx.ai review.

## What it does

pixelfx is not a pile of PNG animation assets — it is a "draw effects with code" library plus a skill that teaches Claude Code how to use it:

**1. 244 ready-made effects in 21 categories**

The categories listed in the README table: moves (12), fire (12), explosions (12), water (12), ice (10), lightning (11), sci-fi (12), melee (12), impacts (11), projectiles (13), spawn & death (10), arcane (12), holy (10), shadow (12), status (13), nature (13), weather (12), ui (12), pickups (11), transitions (10), critters (12). Each effect is one file at `src/fx/<category>/<name>.js`.

**2. Code draws the frames: recolorable, mirrorable, tiny**

Each effect is a function that draws frames — not an image. Three advantages: change the `palette` (a set of colors from dark to bright) and the effect changes color — fire can burn blue, healing can glow pink — without touching the code; the same code looks identical at any frame rate; and there are no sprite-sheet files to carry around — it renders straight in the browser, with zero dependencies (supports canvas, Phaser, PixiJS, Kaplay, three.js).

**3. Characters "perform", not just wear an effect**

61 character effects and 12 full moves come with a "performance" timeline: wind-up → a brief freeze on hit → recovery, and the target recoils after being hit. Use `createAct` instead of `createFx` to play the character and the target together; the README puts it this way: an effect alone looks like a sticker — what really sells the impact is the body's movement.

**4. Skill + toolchain: find, use, export, and make new ones — all covered**

- **Find and use**: once the skill is installed, just say it in plain words, like "add a frost nova to my mage's ultimate", "make five takes on a coin pickup sparkle and show me the best two", or "this hit feels floaty, make it punchier".
- **Export**: `node tools/render.mjs ice/frost-nova --sheet` exports a transparent sprite sheet + Aseprite-style JSON, importable in Godot, Unity, GameMaker, Defold, LÖVE, and Bevy; `node tools/sheets.mjs` exports the whole library at once.
- **Make new ones**: `node tools/new.mjs arcane/my-spell` creates a starting point → `node tools/render.mjs` renders a sample (contact sheet) → `node tools/check.mjs` checks for overflow, seams, unfixed random numbers, and slow frames → look at the sheet, fix the worst part, render again, and repeat until you're happy. The author's method follows Hugo Duprez's (Sprite Fusion) pixel-effect approach: code is clay, trust your eyes, feed it plenty of references.

**5. How it works under the hood (the README's "how it works" section)**

- **Two kinds of effects**: pure effects only export `draw(p, t, o)` (the frame at second t is determined by t alone, so loops are seamless); simulation effects export `create(o)` and step real particles, debris, and lighting at 120 Hz, so sparks bounce and smoke rolls identically at any frame rate.
- **Two buffers**: `color` handles pixels (opaque, dithered, or translucent) and `light` handles the additive glow layered on top — hot things look hot because of the light layer.
- **All seeds fixed**: every random number comes from the effect's own seed, so frame 40 renders the same every time — an agent can render it and check it itself.
- **Local space + skeleton**: effects are drawn around their own origin, and the caller places, mirrors, and rotates them; character effects are drawn on a 24×38 standard dummy, a 3D skeleton (fixed bone lengths, pelvis–spine–shoulders) that poses in 12 fps steps while particles run at full speed, like the rhythm of hand-drawn sprites.

**Honest limitations**: the repo is only 4 days old, so there is no long-term stability record, the API may still change — pin a commit for important projects; character effects are drawn for the standard dummy, so a different character design needs to be regenerated; the Patch Pixel font is outside the MIT license, so read NOTICE.md before bundling; the skill comes from a new author's marketplace — read `skills/pixelfx` and the tool scripts before enabling it (as with any third-party skill).

## Typical use cases

1. **Indie games / game jams — instant game feel**: in a 48-hour jam there is no time to draw explosions, hit reactions, and pickup sparkles frame by frame — call the ready-made effects from the library and get the feedback for slashing, smashing, exploding, and collecting coins all at once.
2. **Browser games — quick feedback**: a few lines of code in a Phaser / PixiJS / Kaplay project add an effect — an impact flash on a sword swing, dust on landing, stars on pickup — no asset pipeline needed.
3. **Reskinning or recoloring an existing game**: change the palette and the same effects go from "flame red" to "frost blue", so holiday event skins or different factions' skill colors need no redrawing.
4. **Exporting sprite sheets for Godot / Unity**: when you're not going the browser route, use `--sheet` to export transparent PNGs + JSON and import them into your engine of choice — the art pipeline stays unchanged.
5. **Letting an agent batch-produce effect variants**: say "make five different colorways of this ice explosion so I can compare them" and the skill runs the render → review the sheet → revise loop — you just pick, no frame-by-frame tuning.

## Architecture

The repo README has **no architecture or flow diagram** (only an animated grid of effects and a dummy move chart at the top), so there is no image here — the architecture below is verified in words against the README's "how it works", "use one", "acting", and "make your own" sections:

```
What you want, in plain words
        │
        ▼
┌─ Skill layer: skills/pixelfx ──────────────────────┐
│  Claude Code plugin / skill: find effects, use      │
│  effects, export sprite sheets, make new effects    │
│  on a sample-driven loop                            │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Invocation layer: src/core ───────────────────────┐
│  createFrame / createFx / createAct / composite:    │
│  build frames, build effects, build performances,   │
│  composite output                                  │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Effect layer: src/fx/<category>/<name>.js ─────────┐
│  244 effect files; pure effects use draw(p,t,o),    │
│  simulation effects use create(o), stepping          │
│  particles and lighting at 120 Hz                   │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Render layer: dual buffers + fixed seeds ─────────┐
│  color buffer draws pixels, light buffer adds glow; │
│  all randomness comes from the effect's seed, so    │
│  every frame is reproducible; 24×38 standard dummy  │
│  + 3D skeleton draws character performances         │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Output layer: two paths ──────────────────────────┐
│  ① Browser: draw frame by frame to canvas (Phaser  │
│     and others call it directly)                    │
│  ② Other engines: tools/render.mjs --sheet exports │
│     transparent sprite sheets + Aseprite-style JSON │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Creation loop: tools/new → render → check ────────┐
│  Draft a new effect → render a sample sheet → check │
│  overflow / seams / slow frames → look at the sheet │
│  and fix the worst part → render again until happy  │
└────────────────────────────────────────────────────┘
```

The key idea is "**effects are code, rendering is the inspection**": because effects are code rather than images, recoloring, reproducing, and checking them are all cheap; and because rendering is deterministic, an agent can render the result itself, look at it, and fix it without a human checking every frame.

## Install & usage

```bash
# 1. Library only: call it directly from a browser game
npm i github:patch-gg/pixelfx

# 2. Install as a Claude Code plugin (run inside Claude Code)
/plugin marketplace add patch-gg/pixelfx
/plugin install pixelfx@pixelfx

# 3. Skill only: copy skills/pixelfx to ~/.claude/skills/
```

Using one effect in the browser (README example, frost nova):

```js
import { createFrame, clearFrame, createFx, composite } from "pixelfx";
import * as frostNova from "pixelfx/fx/ice/frost-nova";
const fx = createFx(frostNova, { x: 160, y: 140 }); // also accepts flip, angle, seed, palette, light…
```

Exporting for other engines (README example):

```bash
node tools/render.mjs ice/frost-nova --sheet
```

Once the skill is installed, you can just say (README examples):

```
"Add a frost nova to my mage's ultimate."
"Make five takes on a coin pickup sparkle and show me the best two."
"Export the fire and explosions categories as sprite sheets for Godot."
"This hit effect feels floaty. Make it punchier."
"Give this spell a wind-up and make the enemy react to it."
```

---

*Data verified on 2026-11-03: stars (3,505), forks (474 — GitHub caches showed 471–475 during verification), creation date (2026-10-30), license (MIT), effect count (244), and category count (21) were all measured live on the GitHub repo page that day; the ~2,000 stars on 2026-11-01 come from an explainx.ai review; effect categories and counts, invocation and export commands, the dual buffers and 120 Hz simulation, the 24×38 dummy and 3D skeleton, and the creation-loop commands are all from the repo README; the README has no architecture diagram or flowchart, so this episode has no image and the architecture is explained in words.*

---

## Douyin copy

标题：游戏打击感差？244 个特效直接装

正文：pixelfx 不是图片素材，是 244 个用代码画出来的像素特效，火焰爆炸魔法天气全都有，换个配色就能变蓝火，还能导出精灵表给 Godot、Unity 用。10 月 30 日才建仓，11 月 3 日已经 3505 星，源码在 patch-gg/pixelfx，MIT 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #游戏开发 #ClaudeCode

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: Your Hits Feel Weightless? 244 Code-Drawn Effects Fix That

Description: pixelfx isn't image files — it's 244 pixel-art effects drawn by code: fire, explosions, magic, weather, UI and more, recolorable with a palette and exportable as sprite sheets for Godot and Unity. Created Oct 30, 2026, already 3,505 stars on Nov 3. Source: patch-gg/pixelfx, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #GameDev #ClaudeCode

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-03) and keep growing — check the repository page for live numbers.*
