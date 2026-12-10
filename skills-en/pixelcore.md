# Ep. 48 · pixelcore (2026-12-10)

**Repository:** https://github.com/xikhar/pixelcore
**Category:** Design & UI
**Date:** 2026-12-10

**Summary:** One line, and your agent draws pixel art that glows — games, loops and posters with no sprite sheets at all, because the light is computed, not painted.

## Why this pick

- **2,257 stars in 6 days:** created 2026-12-04, measured on the GitHub repo page (2026-12-10 00:57 UTC): **2,257 stars, 192 forks, 3 watchers** — about 376 stars a day, one of the fastest-growing new skills of the past week.
- **New and hot at once:** created Dec 4, already at 2,257 stars by Dec 10; current version 0.2.0 (SKILL.md metadata), 1 release, 2 commits — a fixes release shipped after the author cold-used 0.1.0 to build a still, a loop, a small game and a character sheet, not an empty shell.
- **A new angle for this series:** the earlier design and video episodes (Ep. 7 baoyu-design, Ep. 8 ai-design-skills, Ep. 35 rea-video, Ep. 42 apple-design-skill, Ep. 47 awesome-design-md) never covered a creative skill for pixel art, games and animation. This is the first one that teaches an agent to "draw" pixel art from scratch instead of "assembling" it.
- **Method plus engine, shipped together:** not prompts alone — a zero-dependency WebGL2 engine (146 ES modules) + 15 Node tools + a gallery of examples. The two 6-second seamless loop GIFs at the top of the README were made by an agent with this engine, from a one-line brief.
- **MIT-licensed, zero dependencies:** the engine uses no npm packages, no bundler, no CDN; viewing needs only a WebGL2-capable browser, and the scripts need Node.js 22+ with Chrome/Chromium.

## What it does

pixelcore solves this problem: AI-made pixel art is usually "pasted together" — stock assets assembled, light and shadow painted dead into the image, blurry on zoom, jittery in motion like a sticker. It flips the approach: **every frame is composed live from six primitives, and the light is computed by the engine in real time** — depth planes; surfaces (shape + form + material); light operators (key, fill, lamps, cast and contact shadow, haze, reflection, gloss, light-through, bloom); and motion operators. A frame computes its light first, then snaps to a palette — shadows are never painted into a texture. The agent works by this method: from your input (words alone, a photo, a painting, pixel art, a rough sketch, a screenshot of your own game, a clip), it writes a plan first (one row per visible thing: PLANE | SHAPE | FORM | MATERIAL | LIGHT | MOTION), then builds surfaces layer by layer, adds light one operator at a time, and finally adds motion; in between, "look rounds" check the frame against your picture, a budget clock keeps the time, and at about 80% of the budget the round says CAPTURE NOW — one capture, then handover.

- **The core idea in one sentence:** "An Agent Skill for making lit, layered, living pixel art: games, films and seamless loops, stills, posters, UI screens and animated characters, for any subject, from whatever you bring."
- **The six families (SKILL.md):** ① PLANE (a layer: depth band, parallax, value range, haze share); ② SHAPE (a mask from any source, its edge broken on purpose); ③ FORM (per px: surface coordinates, a normal, a depth offset); ④ MATERIAL (a ramp, a pattern, wear, emission, cast, light props); ⑤ LIGHT OPERATOR (one cause in the lit frame, with its own switch and debug view); ⑥ MOTION OPERATOR (a way a painted shape changes with time).
- **The ten laws:** one art pixel = one internal pixel (whole-number scales only, no blurry upscale); no sprite sheets, no pre-drawn bitmaps (pasted light has no normals or depth — a sticker); light is computed, never painted (albedo is unlit mid-tone material only); every surface has a shape, a form and a material; depth is planes (about 70% calm, 30% detail); ramps and a palette that holds the colours light makes; clusters, not speckle; emissive accents are few, small and real lights; motion in whole px, in held steps, on a fixed 1/60 s tick, loops closing to the byte; any size, deterministic (seeded rng, never Math.random).
- **The bundled engine (assets/engine/):** 146 plain ES modules, WebGL2 + Web Audio, no dependencies. A layer stack with depth, parallax and haze per plane; one `paintSurface(shape, form, material)` for any surface on any plane; deferred 2D light with a key set by two angles, lamps, bounce, cast and baked contact shadow, haze, shafts, spills from emitters, reflection about a line, bloom and a palette snap; a figure kit (body plans and views, physics, cameras, an autopilot), a UI kit, audio with synth voices, an app framework with scripted input; every default length scales with the frame.
- **Six deliverables, one first page each:** still, loop, film, game, character and ui — plus a deliberately plain grey demo scene to take apart, every placeholder marked `REPLACE ME`.
- **15 Node scripts:** `new-project` (--kind still/loop/film/game/character/ui, any --size WxH), `ref` (read only what one deliverable needs), `serve`, `refkit` (a plan from a picture or a brief, a blockout, region-by-material and repeated-object checks, grid, palette, crop, sheet, compare), `round` (one look round: the budget clock and its verdict, the frame with crops, what is open, a look list, and a short NEXT block; --handover is the only way to hand over), `shot` (settled PNGs, one debug view per light operator, light sweeps), `record` (frame-stepped MP4/GIF with scripted input and sound, a seam verdict and motion measures), `look` (style metrics), `rigid` (background-light check), `node-run` (bake and step a page in Node), `build-single` (one HTML file), `harness` (headless Chrome driver), `selftest`.
- **The gallery's three labelled groups (as the README states):** Engine render (real frames from a game built on this engine, captured at 640×360); Made with the engine (6-second seamless loops made by one agent from a short brief: a glasshouse in afternoon sun, a clock tower interior at dusk); Generated (made with an image model using engine renders as style-only inputs, explicitly "pictures, not engine output; no light was computed").
- **What it won't do:** no vector, 3D or photoreal art (SKILL.md excludes them); no reference image or image generator is required — words alone are enough for a plan; no npm packages, no bundler, no CDN.

## Typical use cases

1. **Build a playable pixel game:** "A 480×270 side-scrolling platformer screen: a hillside lumber camp at noon with hard shadows, one controllable character, and a single HTML file I can share." The agent goes from plan to light to motion in one pass, and hands over a page you can open and play.
2. **Make a 6-second seamless loop for a wallpaper or a social post:** "A 6-second seamless pixel loop of a cable-car station at dusk, its cars moving and its lamps coming on. Give me an MP4 and a GIF." A loop is a pure function of time, so the seam closes to the byte.
3. **Make a pixel poster:** "A 270×480 pixel-art poster of a quarry lift in fog at night, lit by its work lamps." A vertical poster whose lamp pools are computed, so they never break into colour rings.
4. **Design a pixel character:** "Design a small fox-like wanderer in pixel art: a sheet with front, three-quarter, side and back views, plus idle and walk loops as GIFs." The figure kit produces the model sheet; motion runs in whole pixels on a fixed tick.
5. **Turn your own photo, sketch or game screenshot into pixel art:** "Here is a photo of my street. Build a still of it at dawn in pixel art." / "Here is a screenshot of my game (256×224, top-down). Add a boiler room in exactly this style." A reference is measured, never used as a texture.

## Architecture

The README contains no standalone architecture diagram file (the architecture is presented as a "six families + ten laws + engine + scripts + gallery" written structure); the debug view below is a real image from the repo (the six render passes of one frame: albedo, normal, depth, emissive, light, final) — the most direct evidence that "light is computed": the albedo is flat mid-tone material, and all the structure lives in the light view.

![The six render passes of one frame: albedo, normal, depth, emissive, light, final](https://raw.githubusercontent.com/xikhar/pixelcore/main/skills/pixelcore/assets/gallery/source/render-passes-sheet.png)

- Image source: https://github.com/xikhar/pixelcore (README Gallery section, verified 2026-12-10)
- The two real loops at the top of the README (made by an agent with the engine, from a one-line brief, 6-second seamless loops):
  - Glasshouse in afternoon sun: https://raw.githubusercontent.com/xikhar/pixelcore/main/skills/pixelcore/assets/gallery/made-with-engine/glasshouse-afternoon-loop.gif
  - Clock tower interior at dusk: https://raw.githubusercontent.com/xikhar/pixelcore/main/skills/pixelcore/assets/gallery/made-with-engine/clocktower-interior-dusk-loop.gif

```
Your input (words / photo / painting / pixel art / sketch /
game screenshot / video clip)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Translate into a plan (references/translate.md): one row per  │
│ visible thing: PLANE | SHAPE | FORM | MATERIAL | LIGHT |      │
│ MOTION. Squint for 3–5 value bands to set the planes, trace   │
│ silhouettes, name forms, materials, light sources, motion.    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Compose the frame from the six families (SKILL.md)            │
│ Plane (depth / parallax / haze) → shape (mask) → form (per-px │
│ facing) → material (ramp / pattern / glow) → light operators  │
│ (key / lamps / shadows / reflection / bloom) → motion          │
│ operators (whole px, 1/60 s tick, loops that close exactly)    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ The engine computes the light (assets/engine/, 146 ES modules,│
│ WebGL2 + Web Audio, zero dependencies)                         │
│ Deferred 2D light + palette snap; debug views: albedo /       │
│ normal / depth / emissive / light / final (the light view      │
│ alone carries the picture's structure)                         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Look rounds + budget clock (scripts/round.mjs, refkit.mjs)    │
│ Each round: the frame with crops + measures + time left +      │
│ what is open + NEXT; without a stated budget, a still or a UI  │
│ takes ~45 min, a loop, film or small game ~90 min; at ~80% of  │
│ the budget the round says CAPTURE NOW                          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Handover (round.mjs --handover, the only way to hand over)    │
│ record.mjs writes frame-stepped MP4/GIF (scripted input and    │
│ sound, seam verdict); build-single.mjs packs one HTML file;   │
│ shot.mjs writes settled PNGs and debug views                   │
└──────────────────────────────────────────────────────────────┘
```

- **Three layers:** first the "method layer" (SKILL.md + references/*.md: the six families, the ten laws, the translate-any-input method); second the "engine layer" (assets/engine/: zero-dependency WebGL2, light computed not painted); third the "tool layer" (scripts/: 15 Node tools for planning, looking, recording, checking and handing over).
- **Tech stack (as the README states):** 146 plain ES modules, WebGL2 + Web Audio, no dependencies, no npm packages, no bundler, no CDN; viewing needs only a WebGL2-capable browser; the scripts need Node.js 22+ and Chrome/Chromium; ffmpeg is optional (for MP4/GIF output — without it, `record` writes PNG frames).
- **Trust boundary:** the "Generated" gallery group is labelled as not engine output, with no light computed; a reference image is measured, never used as a texture; upgrading only replaces the `engine/` folder, and an older project keeps its own copy of the engine; 0.2.0 is a fixes release after 0.1.0 was cold-used on four deliverables, with no 0.1.0 script flag removed or renamed (CHANGELOG.md).

## Install / usage

```bash
# 1. Install (one line)
npx skills add xikhar/pixelcore            # into the current project
npx skills add xikhar/pixelcore -g         # for your user, every project
npx skills add xikhar/pixelcore -a claude-code

# Manual install: copy skills/pixelcore/ to ~/.claude/skills/pixelcore/
# (Claude Code) or your agent's skills folder (e.g. .agents/skills/pixelcore/)

# 2. Ask your agent in plain words (the skill triggers on pixel art, retro
#    visuals, 2D games, platformers, pixel animation, parallax, 2D lighting)
#    e.g. "A 480×270 side-scrolling platformer screen: a hillside lumber camp
#    at noon with hard shadows, one controllable character, and a single HTML
#    file I can share."
#    e.g. "A 6-second seamless pixel loop of a cable-car station at dusk, its
#    cars moving and its lamps coming on. Give me an MP4 and a GIF."

# 3. Check your machine (optional)
node skills/pixelcore/scripts/selftest.mjs
```

- **Requirements:** to view the work: any browser with WebGL2; to run the scripts: Node.js 22+ and Chrome/Chromium (found automatically; set `CHROME=/path/to/chrome` to override); optional ffmpeg (for MP4/GIF output — without it, `record` writes PNG frames); nothing to install: no npm packages, bundlers or CDNs.
- **Steps:** install the skill → tell your agent what you want in plain words (subject, mood, palette, size, length, how much time to spend) → the agent starts the budget clock, names the deliverable (still/loop/film/game/character/ui), reads only what that deliverable needs → writes the plan → shows the first lit frame → refines it in look rounds → at 80% of the budget, CAPTURE NOW → one capture, checks, handover.
- **Note:** without a stated budget, the agent plans about 45 minutes for a still or a UI screen and 90 for a loop, a film or a small game, and tells you so; upgrading means installing again or replacing the folder, and an older project keeps its own engine copy.

## Source & related links

- Repository: https://github.com/xikhar/pixelcore
- Author: xikhar
- Maintainer: xikhar (individual author)
- License: MIT
- Measured reference: GitHub repo page https://github.com/xikhar/pixelcore (2026-12-10 00:57 UTC: 2,257 stars, 192 forks, 3 watchers; created 2026-12-04T00:52:37Z; 2 commits; current commit d6ed15e; 1 release, 1 tag; version 0.2.0, see skills/pixelcore/SKILL.md metadata); recent heat: 2,257 stars within 6 days of creation, about 376 stars/day; status: actively maintained (updated 2026-12-10T00:25:01Z)

## 抖音文案 (Douyin copy, in Chinese)

- 标题：像素游戏不用画？一句话就让 AI 生成
- 正文：pixelcore 是个像素画 agent skill：不贴图、不拼素材，光是 WebGL2 引擎实时算出来的，6 天涨了 2,257 星。横版过关、6 秒无缝循环、像素海报都能做，源码在 xikhar/pixelcore。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #像素画
- 发布由用户手动操作。

## YouTube 文案 (YouTube copy, in English)

- Title: Pixel Games Without Drawing a Single Sprite
- Description: pixelcore is an agent skill for pixel art that computes its own light — no sprite sheets, no pasted images. A zero-dependency WebGL2 engine renders games, seamless loops, posters and characters. 2,257 stars in 6 days since Dec 4. Source: xikhar/pixelcore.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #PixelArt
- 发布由用户手动操作。

## 视频与发布 (Video & publishing)

- X: not posted yet (posting failed on 2026-12-10: the Post button kept spinning without submitting; the draft is ready for a manual post — the link will be added here after it goes out)
- 抖音 / YouTube：由作者手动发布 (video files are not distributed with the repo)

*This page is translated from the 2026-12-10 daily report; star counts and other heat figures are measured on the recommendation date (2026-12-10) and keep growing — check the repo page for live numbers.*
