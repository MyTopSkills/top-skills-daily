# Ep. 49 · HyperFrames (2026-12-11)

**Repository:** https://github.com/heygen-com/hyperframes
**Category:** Design & UI
**Date:** 2026-12-11

**Summary:** Write HTML, and you get an MP4 — no timeline, no React. Your agent turns a web page into a deterministic video.

## Why this pick

- **The #1 trending skill this week:** selan-ai's daily-updated Claude Code skills board (updated 2026-12-10): HyperFrames gained **+3,167 stars this week**, ranked #1 of the week; +16,251 this month, also near the top. Measured on the GitHub repo page (2026-12-11 00:56 UTC): **98,389 stars, 9,425 forks, 226 watchers**.
- **A classic that is still heating up:** created 2026-03-10, already a mature project with 8,974 commits and 721 releases — yet still gaining stars fast this week (415 commits, 38 contributors, 17 releases in the past 7 days, per selan-ai's weekly board). Not a flash-in-the-pan new repo, but a leading project in active iteration.
- **A new angle for this series:** the earlier design and video episodes (Ep. 35 rea-video, Ep. 42 apple-design-skill, Ep. 47 awesome-design-md, Ep. 48 pixelcore) never covered a "video editor + rendering engine". This is the first skill that teaches an agent to edit video by writing code — with fully deterministic rendering.
- **Directly related to this series:** its core capability is exactly "write HTML, render MP4 frame by frame" — the same workflow this series uses every day for its vertical card videos. Install it and you can reproduce a similar automated video pipeline yourself.
- **From a major vendor, proven in production:** built by HeyGen, Apache 2.0 open source; the README states it is used in production at HeyGen, with community adopters including tldraw and TanStack.

## What it does

HyperFrames solves this problem: AI video generation is either a one-shot black-box render (change one line of dialogue and you re-roll the whole clip) or a full professional editing suite you have to learn. It flips the approach: **a video is just an HTML file**. Data attributes like `data-start`, `data-duration` and `data-track-index` pin down each element's start time, length and track; GSAP, CSS, Lottie, Three.js, Anime.js or WAAPI provide "seekable" animation; the renderer seeks each frame in headless Chrome and encodes the result with FFmpeg into an MP4. **The same input produces the same video, every time** — CI-ready, regression-testable, batch-renderable.

- **The core idea in one sentence:** "The open-source AI video editor: create, edit, remake. Write HTML. Render video. Built for agents."
- **9 skills (6 core + 3 on demand):**
  - Core: `/hyperframes` (read first: the render contract and the production loop, with references for format, motion, look, captions, whole films and storyboards), `/hyperframes-cli` (scaffold, check, look at frames, edit the timeline, preview, render locally or in the cloud, share, project history, recover from build or render failures), `/hyperframes-registry` (about 450 ready-made blocks and components: transitions, overlays, titles, kinetic type, captions, charts, maps, 3D, camera moves — check before hand-building), `/media-use` (get or make any media for a video: music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutouts, colour grades and looks), `/reverse-any-video` (rebuild any video file as an editable HyperFrames project, checked frame by frame against the original), `/style-sampling` (a new episode on your topic in one of five proven styles: Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime).
  - On demand: `/figma` (bring Figma assets, brand tokens, components and storyboard frames into a video), `/slideshow` (a presentation or pitch deck: discrete slides, fragment reveals, branching, hotspot navigation, presenter mode with speaker notes — output is a navigable deck, not a rendered MP4), `/remotion-to-hyperframes` (bring existing video code or footage in, Remotion first, verified frame by frame).
- **Four ways to use it:** ① HyperFrames Studio in the browser (nothing to install; describe a video or drop in footage, the built-in agent makes and edits it; a new web account gets 20,000 credits once); ② the Studio desktop app (Mac, Windows, Linux, free plan); ③ your own coding agent or the CLI (Claude Code, Codex, Cursor, Gemini CLI, `npx skills add heygen-com/hyperframes`); ④ inside Claude, ChatGPT or Grok chat (beta).
- **Frame.md — a design system rewritten for the camera:** every brand has a `design.md`, but none of them were written for a camera. `frame.md` is the missing translation layer: it takes your web design spec and inverts it for the frame — the same tokens, the same rules, rewritten so an AI agent can compose a promo video without guessing at scale. The output is a `DESIGN.md` superset your whole toolchain can read.
- **A catalog of about 450 blocks:** `npx hyperframes add flash-through-white` (a shader transition), `npx hyperframes add instagram-follow` (a social overlay), `npx hyperframes add data-chart` (an animated chart) — all editable source, not black boxes.
- **Community skills:** `camera-3d-captions` (captions in 3D around a speaker), `vox-explainer` (collage explainers), `p5-paint-animation` (handwriting and paint-on), `prod-by-claude` (live-coded music videos), `session-story` and `day-in-my-life` (your agent sessions as films), `duo` (side-by-side phone memes), `x-posting-license` (an ID-card video for any X profile).
- **What it won't do:** no React required, no build step (`index.html` plays as-is and previews directly in the browser); no per-render fees or commercial-use thresholds (Apache 2.0); no one-shot black-box generation — change a title, a cut or a caption and only that changes.

## Typical use cases

1. **Cut a talking-head video by its script:** drop a talking-head recording into Studio, edit the cut points from the transcript text, add kinetic captions and music — you edit the script, not the timeline.
2. **Turn phone footage into a social short:** your own phone clips plus captions, text hooks and fast cuts — one sentence per revision, ready for TikTok / Instagram branded UGC.
3. **Generate a launch video from a website link:** paste your company URL and the agent builds a product demo, tutorial or launch video from the site's content.
4. **Data visualisation and chart races:** use the catalog's chart and map blocks for data visualisations, chart races and map animations, with every number driven by code.
5. **Remake a video you love as your own:** `/reverse-any-video` rebuilds any video as an editable project, verified frame by frame, then you make it yours; a Remotion project can be ported over and kept editable too.

## Architecture

The README contains no standalone architecture diagram file (the architecture is presented as a "How It Works + HyperFrames Stack + Packages" written structure); the structure below follows the repo's own words.

```
Your instruction ("Using /hyperframes, create a 10-second product
intro with a fade-in title, a background video, and subtle music")
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Skill layer (9 skills that teach the agent video production)  │
│ /hyperframes (render contract + production loop, read first)   │
│ → /hyperframes-cli → /hyperframes-registry (~450 ready blocks, │
│ check before hand-building) → /media-use (music / sfx / image │
│ / voice / avatar) → /reverse-any-video → /style-sampling (5   │
│ proven series styles) → on demand /figma, /slideshow,         │
│ /remotion-to-hyperframes                                       │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Composition layer (index.html: a video is just an HTML file)  │
│ <div data-composition-id data-start data-width data-height>   │
│ Video, title and audio each sit on a track (data-track-index),│
│ timing set by data attributes; animation via GSAP / CSS /      │
│ Lottie / Three.js / Anime.js / WAAPI — all seekable, so any    │
│ frame can be jumped to                                         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Render layer (@hyperframes/engine + @hyperframes/producer)    │
│ Headless Chrome (Puppeteer) seeks the page frame by frame →   │
│ frame captures → FFmpeg encode + audio mix; same input → same  │
│ frames → same MP4 (deterministic rendering, CI-ready)          │
│ Local / Docker / cloud render / AWS Lambda distributed render  │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Delivery layer (CLI / Studio / share)                         │
│ npx hyperframes preview (live browser preview) → render to     │
│ MP4 → share produces a review link; the Studio browser and     │
│ desktop apps let you edit by pointing                          │
└──────────────────────────────────────────────────────────────┘
```

- **Three layers:** first the "skill layer" (9 skills: the production loop, CLI operations, the component registry, media, remake, styles); second the "composition layer" (HTML + data attributes + seekable animation, no React, no build step); third the "render layer" (headless Chrome frame-by-frame seeking + FFmpeg encode and mix, deterministic output).
- **Package structure (packages/, as the README states):** `hyperframes` (CLI: create, preview, lint, render), `@hyperframes/core` (types, parsers, generators, linter, runtime, frame adapters), `@hyperframes/engine` (seekable page-to-video capture engine using Puppeteer and FFmpeg), `@hyperframes/producer` (full rendering pipeline for capture, encode, and audio mix), `@hyperframes/studio` (browser-based composition editor UI), `@hyperframes/player` (embeddable `<hyperframes-player>` web component), `@hyperframes/shader-transitions` (WebGL shader transitions), `@hyperframes/aws-lambda` (AWS Lambda SDK and deployment surface).
- **Tech stack (as the README states):** HTML + CSS + JavaScript + data attributes; animation adapters: GSAP, CSS, Lottie, Three.js, Anime.js, WAAPI or a custom runtime; rendering: headless Chrome (Puppeteer) + FFmpeg; requires Node.js 22.19+ and FFmpeg; about 450 catalog components; Git LFS holds about 240 MB of golden regression-test baseline MP4s.
- **HyperFrames vs Remotion (the README's own comparison table):** Remotion bets on React components; HyperFrames bets on plain HTML that humans and agents can both write easily. Remotion needs a bundler; HyperFrames needs no build step. Remotion is under the source-available Remotion License; HyperFrames is Apache 2.0.
- **Trust boundary:** the Studio free plan gives a new web account 20,000 credits once; Pro ($25/month) adds top video, image, voice and music models plus 25,000 credits a month; the open-source rendering engine itself has no per-render fees; making videos inside ChatGPT, Claude or Grok chat is still beta.

## Install / usage

```bash
# 1. Give your coding agent the skills (one line, recommended)
npx skills add heygen-com/hyperframes     # pick "Core Skills"
# No interaction (scripts, CI):
npx hyperframes skills update

# Marketplace path (Claude Code / Codex)
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes

# 2. Ask your agent in plain words
#    e.g. "Using /hyperframes, create a 10-second product intro
#         with a fade-in title, a background video, and subtle
#         background music."

# 3. By hand, with the CLI (no agent)
npx hyperframes init my-video
cd my-video
npx hyperframes preview      # live preview in the browser
npx hyperframes render       # render to MP4

# 4. Add ready-made components
npx hyperframes add flash-through-white   # shader transition
npx hyperframes add data-chart            # animated chart
```

- **Requirements:** Node.js 22.19+ and FFmpeg; cloud rendering via `hyperframes cloud render`, or your own AWS Lambda.
- **Steps:** install the skill → tell your agent what you want in plain words (subject, length, style, footage) → the agent follows the production loop: plan → write valid HTML → wire seekable animation → add media → lint → preview → render → change only what needs changing, then render again — the result is identical every time.
- **Note:** `skills add` resolves the skills.sh registry, which can lag `main` by hours; `npx hyperframes skills update` installs the skills from the release tag matching your CLI version, so they match the CLI that runs them. No-install option: open hyperframes.studio and describe a video or drop in footage in the browser (needs a free HeyGen account).

## Source & related links

- Repository: https://github.com/heygen-com/hyperframes
- Author: heygen-com (HeyGen official)
- Maintainer: HeyGen
- License: Apache 2.0
- Measured reference: GitHub repo page https://github.com/heygen-com/hyperframes (2026-12-11 00:56 UTC: 98,389 stars, 9,425 forks, 226 watchers; created 2026-03-10T01:51:06Z; 8,974 commits; current commit f1ae6179f7114d9425a4400edb5e70f53106e2bd; 721 releases, 751 tags); recent heat: selan-ai daily board (updated 2026-12-10) shows +3,167 stars this week, #1 skill of the week, +16,251 this month; status: actively maintained (415 commits, 38 contributors, 17 releases this week)

## 抖音文案 (Douyin copy, in Chinese)

- 标题：写 HTML 就能剪视频？这 skill 涨疯了
- 正文：HyperFrames 是 HeyGen 开源的 AI 视频编辑器：视频就是 HTML 文件，agent 写代码、浏览器逐帧渲染，同一份输入次次出同一支片子。本周涨了 3,167 星，skill 榜第一。源码在 heygen-com/hyperframes。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频剪辑
- 发布由用户手动操作。

## YouTube 文案 (YouTube copy, in English)

- Title: Write HTML, Get an MP4 — The AI Video Editor
- Description: HyperFrames is HeyGen's open-source AI video editor: a video is just an HTML file, and your agent writes it, previews it, and renders a deterministic MP4. 98,389 stars, #1 trending skill this week (+3,167). Source: heygen-com/hyperframes.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing
- 发布由用户手动操作。

## 视频与发布 (Video & publishing)

- X: [View post](https://x.com/ITopSkills/status/2131199781473230890) (@ITopSkills, with the 54-second English video)
- 抖音 / YouTube：由作者手动发布 (video files are not distributed with the repo)

*This page is translated from the 2026-12-11 daily report; star counts and other heat figures are measured on the recommendation date (2026-12-11) and keep growing — check the repo page for live numbers.*
