# Ep. 45 · Visualize (2026-12-07)

**Repository:** https://github.com/Aaryan1524/Visualize
**Category:** Other
**Date:** 2026-12-07

**Summary:** One line turns into a moving 3D explainer — double-checked, not hallucinated. Jet engines, lithography machines, rockets: all taught in spinnable 3D, with voiceover.

## Why this pick

- **#1 rising this week, new on the chart:** hotskills.dev's weekly rising list (crawled 2026-12-07 00:56 UTC, ranked by 7-day star growth, 7 days to Dec 6) lists it at #1, NEW: ★ ~1.1k, **+552.3% / 7 days** — the fastest riser of the week.
- **1,161 stars, 134 forks:** measured on the GitHub repo page (2026-12-07 00:57 UTC): **1,161 stars, 134 forks, 4 watchers**; created 2026-11-11, 253 commits, current commit 3818769, 4 releases, version 3.2.0.
- **+894 stars in 7 days:** findpicked's 2026-12-06 data: +894 stars / 7 days (1,060 stars at the time); working back from hotskills' +552.3%, it was about 180 stars a week ago → ~1,060 on Dec 6 → 1,161 measured on Dec 7.
- **A brand-new category for this series:** none of the previous 44 episodes covered visual explanation / education. Unlike Ep. 27 diagram-design (static architecture diagrams), this is interactive 3D/2D explanation plus offline voice plus a try-it challenge — built for "explain how something works".
- **All 12 showcase lessons open online:** the Raptor rocket engine, the turbofan, Helion fusion, the V6 engine, ASML EUV lithography, the Mechazilla catch tower, Neuralink N1, NVIDIA Vera Rubin NVL72, the morphing eVTOL, the Tesla Roadster thruster, the concert grand piano, and mitochondria making ATP — each with an interactive lesson at aaryan1524.github.io, and the README embeds an HD demo MP4 (1280×800) and a narrated voice-tour MP4 of the turbofan.

## What it does

Visualize solves this problem: explaining how something works — an engine, an algorithm, a chip, a rocket — is hard with words and static pictures alone, and a picture an AI draws offhand can't be trusted. It runs a fixed studio pipeline that turns a one-line prompt into an interactive explainer you can spin, listen to, and try yourself — and every figure is verified before it ships.

- **The core idea in one sentence:** "Turn a one-line prompt into an interactive, voice-guided 3D cutaway or tactile explainer you can actually trust."
- **Two rendering engines + one director shell:** `src/studio/router.mjs` routes each topic automatically, wrapped in a single Unified Frameless Director Shell (`src/studio/director.mjs`) that handles telemetry, focus/reveal, callouts and challenges.
  - **Engine A — 3D Physical CAD Studio** (`src/studio/engine-a.ts`): Three.js Orthographic Matte-Clay + `EdgesGeometry` + `RoomEnvironment` + procedural GLSL volumetric shaders (`airVolume` mist, `jetPlume` Mach-diamond exhaust, volumetric `combustorRing` flames); for every physical object, machine, fluid/thermal/optical device, piece of hardware, or organ; 17 primitives: `cutawayCylinder`, `bladeRing`, `combustorRing`, `shaft`, `pipe`, `spring`, `gear`, `glassVessel`, `liquidVolume`, `gasVolume`, `pistonPlunger`, `mistCone`, `airVolume`, `jetPlume`, `flowRibbon`, `boxPlate`, `baseMount`.
  - **Engine C — 2D Tactile Conceptual Studio** (`src/studio/engine-c.ts`): Braun/Rams tactile instruments on warm drafting paper (`#f6f5f0`) / obsidian dark (`#111317`); for algorithms, data structures, protocols, distributed systems, ML/transformers, math, finance, circuits; 5 primitives: `strip` (switchboard stages/keys), `track` (milled rail with lift-arc spring reorder & eviction), `flowPipe` (packet lanes), `arcLink` (single-active-thread Bézier), `stageNode`.
- **A 6-step studio pipeline (SKILL.md Studio v3.1):** 1 ROUTE & SCAFFOLD (`new-studio.mjs` picks the engine and scaffolds) → 2 BUILD & TEST (write a tested `simModel()`, a 60–140 line `scene.mjs`, and a 5–7 step `build.mjs`) → 3 CHROME GATE (`check-studio.mjs` verifies zero errors, valid telemetry, callouts, variants & themes) → 4 DUAL VERIFIERS (two parallel read-only fresh-context reviewers: Concept Auditor + Visual Director) → 5 REVIEW SEAL (`studio-review.mjs verify`: SHA-256 locks + a passing Chrome stamp) → 6 VOICE & SHIP (offline Kokoro TTS narration via `studio-voice.mjs` + final standalone HTML build).
- **Why it doesn't hallucinate:** zero self-grading — `studio-review.mjs` generates two disjoint fresh-context verifier briefs (one audits `model.mjs` + config without screenshots; one audits only the 4 fresh PNGs without code) and seals them with SHA-256 hashes bound to the HTML and Chrome check stamp; zero swallowed runtime errors — `check-studio.mjs` fails immediately on uncaught errors, unknown focus/camera targets, `NaN` or `?` telemetry, or colliding/clipped callouts.
- **Built-in guardrails:** color lock — structural hardware uses strictly 4 monochrome tokens (`clayLight`, `clayMid`, `clayDark`, `graphite`); saturated accents (`orange`, `cobalt`, `ember`, `teal`, `gold`) are reserved for active `focus[]` highlights and invisible forces (airflow, flames, pressure, liquids, active packets); single source of truth `simModel` — one pure function drives 3D/2D animation, quiet top-right telemetry, and live `Now You Try` challenge verification, zero arithmetic drift; cinema-minimal chrome — ≥85% unobstructed canvas, Dim & Illuminate, Progressive Reveal, hard callout budget (≤2 per step, collision-resolved), floating subtitle bar, and compact bottom pill dock.
- **Output: one standalone offline HTML file** (bundled by `studio-page.mjs`): interactive 3D orbit or tactile 2D instrument, light & dark themes, live monospace telemetry, offline Kokoro voiceover, What-If variants, Tune sliders, and a model-verified `Now You Try` challenge.
- **Flagship case: the High-Bypass Turbofan 7-step 3D cutaway demo** (built from `/visualize explain how a jet engine works`): spinning matte-clay blades, diffused volumetric blue bypass air, flickering annular combustor flames, blazing red-orange exhaust, Airliner 8:1 to Fighter 1:1 morph, and Dark Obsidian studio mode; the README embeds an HD demo MP4 (1280×800) and a narrated voice-tour MP4.
- **Three official example studios:** `examples/turbofan-studio/` (flagship Engine A: high-bypass turbofan with `airVolume` + `jetPlume`), `examples/venturi-atomizer/` (flagship Engine A: cutaway glass Bernoulli atomizer with `mistCone`), `examples/lru-studio/` (flagship Engine C: tactile O(1) LRU cache with lift-arc spring rail).
- **Supported agents:** Claude Code, Codex, Antigravity (CLI/App), following the open Agent Skills standard; the repo ships 690+ tests (`npm test`) and a strict TypeScript check (`npm run typecheck`).
- **What it won't do (stated in the README Limits):** desktop first — standalone pages open on mobile, though the interactive 3D orbit + dock layout is tuned primarily for desktop viewports (`1280×800`+); thorough by design — building a verified simulation model, 3D CAD or tactile 2D scene, headless Chrome QA, dual fresh-context reviews, and offline voiceover takes a real multi-step run, not an instant one-shot SVG dump.

## Typical use cases

1. **Explain a machine properly:** `/visualize explain how a jet engine works` → a 7-step 3D cutaway, from fan and bypass duct to combustor and exhaust, one step at a time.
2. **Explain an algorithm so you can feel it:** `/visualize explain how an LRU cache achieves O(1) lookup and eviction` → a tactile 2D instrument with a rail and lift-arc spring reorder, showing where the O(1) comes from.
3. **Teach kids science:** a rocket engine, how mitochondria make ATP, how a piano strikes its strings — spin and listen, in a single offline file.
4. **Brief a team on a system:** the TCP 3-way handshake and fast retransmit, how transformer self-attention routes context across tokens, multi-agent orchestration — project it in the meeting and walk through it.
5. **Make course or science content:** the output is a single offline HTML file with voiceover and a try-it challenge — send it to students or embed it in a course page, no server needed.

## Architecture

The README contains no standalone architecture diagram file (the architecture is presented as an engine comparison table plus a 6-step pipeline code block); the architecture below is transcribed from the README's own "router + two engines + director shell + 6-step pipeline + single-file output" structure, with no fabricated image links. The case cards use verified real demo data from the README.

```
Your one-line prompt (/visualize explain how a jet engine works)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Routing layer: src/studio/router.mjs — picks the engine      │
│ automatically by topic                                       │
│ Physical objects / machines / fluids / hardware / organs →   │
│ Engine A; algorithms / protocols / systems / math /          │
│ finance / circuits → Engine C                                │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Engine A — 3D Physical CAD Studio (src/studio/engine-a.ts)   │
│ Three.js Orthographic Matte-Clay + EdgesGeometry +            │
│ RoomEnvironment + procedural GLSL volumetric shaders          │
│ (airVolume mist, jetPlume Mach-diamond exhaust,               │
│ combustorRing flames); 17 primitives (cutawayCylinder,        │
│ bladeRing, combustorRing, shaft, pipe, spring, gear,          │
│ glassVessel…)                                                │
├──────────────────────────────────────────────────────────────┤
│ Engine C — 2D Tactile Conceptual Studio (src/studio/          │
│ engine-c.ts)                                                 │
│ Braun/Rams tactile instruments (warm drafting paper           │
│ #f6f5f0 / obsidian #111317); 5 primitives (strip, track,      │
│ flowPipe, arcLink, stageNode)                                │
└──────────────────────┬───────────────────────────────────────┘
                       ▼  Unified Frameless Director Shell
┌──────────────────────────────────────────────────────────────┐
│ (director.mjs): telemetry, focus/reveal, callouts, challenges │
│ 6-step pipeline (SKILL.md Studio v3.1): route & scaffold →   │
│ build model & test → Chrome gate → dual fresh-context review  │
│ → SHA-256 seal → offline voice & ship                         │
│ Single source of truth simModel: one pure function drives     │
│ animation, telemetry and challenge verification, zero drift   │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Output: one standalone offline HTML (bundled by              │
│ studio-page.mjs)                                             │
│ Interactive 3D orbit / tactile 2D · light/dark themes · live  │
│ telemetry · offline Kokoro voice · What-If variants · Tune    │
│ sliders · model-verified Now You Try challenge                │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  Scripts: new-studio / check-studio / studio-review /
        │  studio-voice
        │  Checks: npm test (690+ tests) · npm run typecheck
        └──────────────────────────────────────────────────────
```

- **Four layers:** the first is the "routing layer" (picks the engine by topic); the second is the "two-engine layer" (Engine A 3D CAD and Engine C 2D tactile, each with its own locked colors and primitives); the third is the "director shell + 6-step pipeline" (telemetry, callouts, challenges, dual review, SHA-256 seal); the fourth is the "output layer" (one offline HTML file with voiceover and challenges inside).
- **Tech stack (per the README):** TypeScript (Node 24+ runs it directly via native type stripping), Three.js, procedural GLSL, Kokoro TTS (offline, ~90 MB download once), headless Chrome QA; supports Claude Code, Codex, Antigravity.
- **Key invariants:** color lock (structural parts use only 4 monochrome tokens); simModel as single source of truth (animation, telemetry and challenges share one function, zero drift); two reviewers who never meet, sealed with SHA-256; checks fail fast and swallow no runtime errors.
- **Trust boundary:** desktop first (opens on mobile, but the 3D orbit + dock is tuned for desktop viewports); a multi-step run, not an instant render; the reviewers are fresh-context agent reviewers — the README does not claim human expert sign-off; the Codex sandbox may block the headless Chrome check, which can be run manually outside the sandbox.
- **Popularity chart:** star-history growth curve (verified direct image link, HTTP 200 via curl -L): https://api.star-history.com/svg?repos=Aaryan1524/Visualize&type=Date

## Install & usage

```bash
# Claude Code
git clone https://github.com/Aaryan1524/Visualize.git ~/.claude/skills/visualize && cd ~/.claude/skills/visualize && npm install

# Codex
git clone https://github.com/Aaryan1524/Visualize.git ~/.agents/skills/visualize && cd ~/.agents/skills/visualize && npm install

# Antigravity (CLI)
git clone https://github.com/Aaryan1524/Visualize.git ~/.gemini/config/skills/visualize && cd ~/.gemini/config/skills/visualize && npm install

# Common prompts (start a new agent session):
/visualize explain how a jet engine works
/visualize explain how a V6 internal combustion engine works
/visualize explain how an LRU cache achieves O(1) lookup and eviction
/visualize explain how transformer self-attention routes context across tokens
```

- **Prerequisites:** Claude Code, Codex or Antigravity; Node.js 24+ (builds & checks); Chrome / Chromium (visual & runtime QA); ~90 MB Kokoro voice model downloaded once on first narration, then 100% offline.
- **How to use:** clone into your agent's skills folder → `npm install` → start a new session and ask one question → get one standalone offline HTML file (interactive 3D/2D + voiceover + challenge); update anytime with `git pull`.
- **Note:** desktop first — it opens on mobile, but the 3D orbit + dock is tuned for desktop viewports; the output is a multi-step run, not an instant one-shot image; the Codex sandbox may block the headless Chrome check — run `check-studio.mjs` manually outside the sandbox when prompted.

## Source & links

- Source repository: https://github.com/Aaryan1524/Visualize
- Author: Aaryan (Aaryan1524; © 2026 Aaryan)
- Publisher: solo maintained
- License: MIT
- Measured references: GitHub repo page https://github.com/Aaryan1524/Visualize (2026-12-07 00:57 UTC: 1,161 stars, 134 forks, 4 watchers; created 2026-11-11T00:46:03Z; 253 commits; current commit 3818769; 4 releases; version 3.2.0); last-7-day popularity: hotskills.dev weekly rising list (updated 2026-12-07): #1 (NEW), +552.3% / 7 days; findpicked (2026-12-06 data): +894 stars in 7 days; star trajectory: ~180 a week ago (derived from +552.3%) → ~1,060 on 2026-12-06 (findpicked) → 1,161 measured on 2026-12-07; status: actively maintained (4 releases in under a month since creation, version 3.2.0)

## Douyin copy

- 标题：一句话，喷气发动机自己转起来讲课了
- 正文：Visualize 是个一句话变 3D 讲解的 skill：喷气发动机、光刻机、火箭都能变成能转动的 3D 剖面图，还带语音讲解和动手挑战。图不是瞎画的——先过运行模型验算，再过两位独立审稿人。一周涨了 552%，已经 1,161 星，源码在 Aaryan1524/Visualize。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #3D可视化
- 发布由用户手动操作。

## YouTube copy

- Title: One Line Turns a Jet Engine Into a 3D Lesson
- Description: Visualize turns a one-line prompt into an interactive, voice-guided 3D cutaway: jet engines, lithography machines, rockets — spinnable, narrated, and checked against a running model plus two independent reviewers. Up 552% this week, 1,161 stars. Source: Aaryan1524/Visualize.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #3DVisualization
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2129751793404174341) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-07; star counts and other popularity data are measured on the recommendation date (2026-12-07) and keep growing — check the repository page for live numbers.*
