# Ep. 51 · langcore-live2d-studio (2026-12-13)

**Repository:** https://github.com/Misakago/langcore-live2d-studio
**Category:** Design & UI
**Date:** 2026-12-13

**Summary:** One character sheet split into 47 layers, and she blinks and turns with you in the browser — a zero-SDK WebGL2 Live2D studio, plus a complete agent skill that rebuilds it end to end.

## Why this pick

- **The fastest riser among this week's new repos:** created 2026-12-09, measured on GitHub (2026-12-13): **2,900 stars, 330 forks** — nearly three thousand stars in 4 days. A weekly skill digest (2026-12-11) ranked it #1 among the week's new skills at 2,585 stars; two days later it is at 2,900.
- **An ecosystem already growing:** the Community Workshop holds **23 community works** (from X, Bilibili and GitHub, including 87-layer and 50-part variants), and several derivative repos have appeared on GitHub, each crediting this repo as its base.
- **A new category for this series:** the first 50 episodes covered pixel art, video and design skills, but none was about Live2D / virtual avatars. This one turns the whole "one drawing → a living character" chain into a reusable Agent Skill.
- **The skill genuinely reproduces it:** the bundled `.agents/skills/nb3-live2d-studio/SKILL.md` is a 6-phase end-to-end workflow plus 4 modular technical references; any skill-capable coding agent can read it and rebuild a Web Live2D studio from any character sheet.

## What it does

Making a moving Live2D character usually means the Cubism SDK plus a professional rigger — high barrier, closed SDK. langcore-live2d-studio instead **splits one character sheet into 47 layers with Nano Banana 3 and drives her in the browser with a home-grown zero-SDK WebGL2 engine** — head turns, blinks, smiles, following you.

- **47-layer decomposition:** 7-layer jelly eyes per eye (sclera stencil mask, iris, dual highlights, star eyes, upper/lower lashes, double eyelid, smiling closed eye), 6-layer AIUEO + VBridger mouth, earless face mesh with anti-parallax ears and high-parallax nose tip, layered bangs/side/back hair and ahoge, glowing mechanical cat ears, independent arms, pleated skirt and trailing ribbons. Four split passes: body → face and hair in parallel → eyes, up to 21 character parts plus 1 background.
- **Zero-SDK WebGL2 2.5D engine** (`src/engine/`): no closed Cubism SDK; 4×4 cubic Bézier surface warping (FFD), 1D Bézier path warping, unified `Body → Neck → Head` forward kinematics (no head-neck misalignment on big turns), plus anime conventions like see-through brows/eyes and dynamic bangs forehead shadows.
- **Physics3 coupled pendulums:** 10 coupled pendulum groups drive bangs, three-segment side/back hair, springy ahoge, mechanical cat ears, jelly-eye highlight sway, outer-corner lash tremble, pleated skirt and ribbons in real time.
- **Fully local, private face tracking:** offline-bundled MediaPipe Face Landmarker (ARKit 52 signals) + per-channel One-Euro adaptive filtering + microphone lip sync; privacy mode is on by default, hiding the camera feed and showing only a dark capture point cloud. Data never leaves your machine.
- **A complete studio:** desktop + mobile UI (Material Design 3 + Apple HIG frosted glass), 5-language switching, light/dark themes; character capsules (10 built-in characters + a 17-look AI-girls collection), expression/mouth panels, per-layer zoom preview (50%–500%, single-layer PNG download), snapshot export, holographic card export as offline HTML, and a desktop-pet mode (borderless transparent Windows float window with click-through).
- **Decentralized extension packs:** any public GitHub repo can share full characters, accessories, declarative expression/motion/theme packs and sandboxed plugins through one `?pkg=owner/repo` link — no PR, no fork-and-redeploy; sandboxed script plugins run only after explicit user authorization.
- **Bundled reusable Agent Skill (nb3-live2d-studio):** a 6-phase pipeline (splitting → WebGL2 rigging and physics → studio UI and face tracking → packaging/deploy → Playwright visual QA → publishing) with 4 progressively loaded references. Copy `.agents/skills/nb3-live2d-studio/` into your project, hand your agent a character sheet, and it rebuilds the whole thing.
- **Read the licenses:** source code is AGPL-3.0 (distribution/network services must offer corresponding source); character art and split-layer assets are CC BY-NC-ND 4.0. The README also calls out two commercial sites reusing its studio UI — the stance is explicit.

## Typical use cases

1. **VTubers building their own Live2D avatar:** one sheet, 47 layers, local face tracking in the browser — the camera feed never leaves your machine.
2. **Artists turning an OC into a desktop pet:** transparent float window plus mouse-follow, your character keeps you company while you code.
3. **Indie devs adding a living mascot:** zero SDK, 100% offline self-contained static build, deploy to Cloudflare Workers.
4. **Fan remixes:** the 23 workshop works are the proof — 42-layer, 50-part, even 87-layer versions of favourite characters, shared with one `?pkg=` link.
5. **Front-end devs learning WebGL2 rigging:** Bézier FFD, stencil masking, coupled-pendulum physics — source plus skill references as a textbook.

## Architecture

The README has no standalone architecture diagram (it uses live preview GIFs plus a core-features text structure); here it is in the repo's own terms.

```
One front-facing full-body character sheet
        │  Nano Banana 3 four-pass split (body → face/hair → eyes)
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Split layer (47 layers + rig data)                           │
│ 7-layer eyes, 6-layer mouth, layered hair, cat ears, arms,   │
│ skirt and ribbons; pngjs pixel-aligned extraction,           │
│ rigkit schema 2 packs (z-order + pixel pivots)               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Engine layer (zero-SDK WebGL2, src/engine/)                  │
│ 4×4 Bézier FFD mesh warping + stencil masking;               │
│ Body→Neck→Head forward kinematics; Physics3 10 coupled       │
│ pendulums driving hair, skirt and ribbons                    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Input layer (fully local)                                    │
│ MediaPipe ARKit 52 face tracking + One-Euro filtering +      │
│ microphone lip sync; privacy mode on by default;             │
│ mouse-follow / gyroscope / manual parameters                 │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Delivery layer (studio + extension packs)                    │
│ Desktop/mobile UI, 5 languages, character capsules,          │
│ desktop pet, holographic card export;                        │
│ ?pkg=owner/repo decentralized packs; Cloudflare Workers      │
└──────────────────────────────────────────────────────────────┘
```

- **Four layers:** the split layer turns one drawing into 47 movable parts; the engine layer makes her move naturally with WebGL2 mesh warping and pendulum physics; the input layer maps your expression onto her face locally; the delivery layer is a studio you can play with, share and extend.
- **Stack (per README):** TypeScript + React + Vite; home-grown WebGL2 engine; MediaPipe Face Landmarker bundled offline; build output 100% offline self-contained (`base: './'`, zero external CDN); Cloudflare Workers Static Assets deployment.
- **Where the Agent Skill sits:** nb3-live2d-studio packages all four layers into a 6-phase agent-executable workflow — splitting prompt strategy, anti-misalignment rigging rules, UI/face-tracking details, packaging and Playwright visual QA, all with battle-tested reference files.

## Install / usage

```bash
# Option 1: just play the online studio (no install)
# https://langcore-live2d-studio.togetherconsider.workers.dev/

# Option 2: run locally
git clone https://github.com/Misakago/langcore-live2d-studio.git
cd langcore-live2d-studio
npm install
npm run dev

# Offline self-contained static build / one-click Cloudflare Workers deploy
npm run build
npm run deploy

# Option 3: hand the skill to your agent to build your own character
# Copy .agents/skills/nb3-live2d-studio/ into your project's .agents/skills/
# Give the agent one front-facing full-body sheet and let it run nb3-live2d-studio
```

- **Steps:** open the online studio → tap the top-left avatar to pick a character → try blinking, press W for the wireframe → enable face tracking (camera permission on first use, privacy mode on by default) → snapshot a PNG or export the look. For your own character: prepare one front-facing full-body sheet and follow the four-pass split, or let your agent read the skill and do it end to end.
- **Note:** code is AGPL-3.0 and assets CC BY-NC-ND 4.0 — check docs/ASSETS_LICENSE.md before commercial use; cloud TTS sends text and keys to the chosen service, so verify the endpoint first.

## Source and related links

- Repository: https://github.com/Misakago/langcore-live2d-studio
- Online studio: https://langcore-live2d-studio.togetherconsider.workers.dev/
- Author: Misakago (LangCore)
- License: source code GNU AGPL-3.0; character art / split-layer assets CC BY-NC-ND 4.0; MediaPipe dependency assets Apache-2.0
- Measured: GitHub repo (2026-12-13: 2,900 stars, 330 forks, 48 open issues; created 2026-12-09T12:17:22Z; TypeScript); weekly skill digest 2026-12-11 ranked it #1 among new skills (2,585 stars); 23 Community Workshop works (README, read 2026-12-13)

## Douyin copy
- 标题：一张图拆47层，她会跟你眨眼
- 正文：langcore-live2d-studio 把一张设定图拆成 47 层，零 SDK 的 WebGL2 引擎在浏览器里驱动，本地面捕 52 项信号、数据不出本机，还附带让 agent 端到端复现的 skill。12 月 9 日建仓，4 天 2,900 星。源码在 Misakago/langcore-live2d-studio。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Live2D
- 发布由用户手动操作。

## YouTube copy
- Title: One Drawing, 47 Layers — She Moves With You
- Description: langcore-live2d-studio splits one character sheet into 47 layers and drives her in the browser with a zero-SDK WebGL2 engine: Physics3 pendulums, local ARKit 52 face tracking, 5-language studio UI — plus an agent skill that rebuilds the whole thing end to end. 2,900 stars in 4 days. Source: Misakago/langcore-live2d-studio.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Live2D
- 发布由用户手动操作。

## Video and publishing

- X: [View post](https://x.com/ITopSkills/status/2131922322667835502) (@ITopSkills, with the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with this repo)

*This page comes from the daily recommendation report; star counts and other heat data were measured on the recommendation date (2026-12-13) and will keep growing — check the repository page for live numbers.*
