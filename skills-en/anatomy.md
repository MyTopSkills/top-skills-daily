# Ep. 2 · anatomy (2026-10-25)

**Repository:** https://github.com/wheresryan22/anatomy
**Category:** Other
**Date:** 2026-10-25

**Summary:** A skill that turns a technical concept into a real, moving, interactive isometric machine to explain it: instead of drawing box-and-arrow flowcharts, it invents a physical object whose operation *is* the principle you want to explain.

## Why this pick

- **Genuinely new**: the repository was created on 2026-10-08 (per kunalganglani.com's launch-week coverage), and by October 12 — only 4 days later — it already had 6,507 stars and 464 forks.
- **Still climbing**: live check of the repository page on 2026-10-25 shows **20.2k stars and 1.6k forks** (verified in a live browser, not a search snippet); in about 13 days it grew from 6.5k to 20.2k and is still on a fast upward trajectory.
- **Still on this week's hot lists**: the "5 hottest GitHub repos this week" list of 2026-10-23 (dev.to / Deduped) includes anatomy; the skills directory devsly.io lists it as "rising #2 this month, #1 new listing".
- **No overlap with yesterday**: yesterday's pick was Cloudflare's security-audit skill (code auditing); today is a completely different direction — visual explanation — and likewise a single skill that works out of the box.

## What it does

anatomy is a standard Agent Skills (SKILL.md) skill. Once installed, tell your agent `/anatomy explain …` and, instead of handing you a paragraph of text, it follows a fixed workflow to "build a machine":

1. **Start with real numbers**: first collect the real parameters of the concept you want to explain (sizes, counts, rates, thresholds), then start building — if the numbers are wrong, the diagram is meaningless.
2. **Invent an object**: map the abstract concept onto a physical object, so how the object works *is* the concept. For example: a cache key that "skips work on a hit" becomes a pin-tumbler lock — it only turns when every pin lines up; one GPU context serving many canvases becomes a gantry plotter — the same print head visits 16 holes in turn.
3. **Build the parts and draw them**: using its built-in drawing kit, it breaks the object into dozens or even hundreds of small isometric parts shaded in four tones, draws them layer by layer in depth order, and packs them into a card with a title, hints, and live readouts.
4. **Make it move**: hovering with the pointer or using the keyboard drives it, with smooth easing; every number shown on screen comes from the same small model that drives the parts' motion, so the "numbers on the diagram disagreeing with the animation" problem never happens.
5. **Self-check like a quality inspector**: a geometry audit proves no parts interpenetrate and every line has a landing point; then headless Chrome screenshots, zoomed-in seam checks, and slow-motion contact tables are used to review PNGs one by one for acceptance.

It can produce three kinds of output:

- **Pure SVG**: the core form, delivered as a standalone HTML page, a single `.svg` file, or a React/Next.js component;
- **SVG + WebGL**: fire, exhaust, water, lights, glow, and steam — things lines can't draw — are rendered with shaders on a canvas between two SVG layers, strictly aligned to the diagram's isometric camera (without WebGL the SVG itself is still readable);
- **3D (beta)**: genuinely three-dimensional rotating parts, such as a spinning combination dial, a bending finger, or a part that breaks off and falls — every frame re-projected and re-shaded under the same rules.

The repo ships with 8 complete examples (each with a finished page you can open directly): the smallest, a dial indicator, is about 300 lines; a 1984-style desktop (keyboard can type; on shutdown the CRT picture shrinks to a line, then a point); an arcade cabinet (a coin rolls down the chute after you insert it, pulses travel along the cable to the main board, the CRT warms up into attract mode); a Raptor 2 rocket engine test stand (splits into 11 assemblies, WebGL exhaust flame); a ripple tank, a test bench, a sample plate, and a 3D rotating dial. Raptor and the arcade cabinet can also export three printable PDFs with one click: an A4 poster, a technical drawing, and a two-page explainer.

**Limitations (README, verbatim, stated as-is)**: it is not a charting library — no axes and no data curves; it only draws machines, instruments, tools, and furniture, not people or precise maps; a concept with no "mechanism" to build will work less well; it is deliberately slow — a single diagram goes through a parts list, geometry, audit, dual themes, and close-ups of every seam, so one full session can take on the order of hours, the Raptor build itself takes minutes, and a full orbital audit of a 30-part 3D diagram takes 15–20 minutes; 3D mode is still beta.

## Typical use cases

1. **Illustrations for tech blogs / docs**: pair concepts like "token-bucket rate limiting", "database connection pools", or "CDN edge cache hits and misses" with a diagram readers can actually play with, instead of a static schematic.
2. **Landing pages and product explainers**: turn your own system's core mechanism into an interactive hero graphic — visitors drag it and understand it, which beats three paragraphs of text.
3. **Teaching and science communication**: a Bunsen burner (open the air ring and the lazy yellow flame becomes a roaring blue cone), a ripple tank, or a mechanical watch are natural subjects for "the object is the principle".
4. **Tech talks / presentations**: turn "a pool of 10 connections, borrowed and returned, queueing when full" into a diagram you can demo live, moving as you talk.
5. **Print as posters and technical wall charts**: examples like Raptor and the arcade cabinet export directly to A4 posters, technical drawings, and two-page explainers — good for pinning at a desk or including in internal sharing material.

## Architecture

The repository contains **no ready-made architecture or flow diagram** (its contents are SKILL.md, the drawing kit, reference docs, verification scripts, and examples), so the architecture is explained here in words, based on the README's "How it works" section and the repository directory structure — no image links are invented.

```
User's one-liner: /anatomy explain <concept>, interactive
        │
        ▼
┌─ SKILL.md (the only entry point the agent reads: workflow + craft-rule digest) ─┐
│                                                                                  │
│  ① Collect real numbers → ② Invent the object → ③ Write the parts list → ④ Plan the world   │
│  ⑤ Build the geometry in one pass with the kit → ⑥ Shade in depth order → ⑦ Frame it          │
│  ⑧ Make it interactive → ⑨ Accept it like a critic                                             │
│                                                                                  │
│  kit/ (drawing kit, zero dependencies; except React components)                   │
│   ├── iso-kit.ts / .mjs —— isometric camera, solid parts, parts library,          │
│   │                    SVG renderer, cards and pages, CSS                         │
│   ├── lathe.mjs ———— any solid of revolution                                      │
│   ├── tube.mjs ———— pipes, lines, and cables                                      │
│   ├── gl.mjs —————— WebGL shader layer inside the diagram                         │
│   ├── turn*.mjs ——— 3D runtime and builder (beta)                                 │
│   └── react/ ————— draw.tsx (server-safe static) + live.tsx                       │
│                      (client-side motion hooks)                                   │
│                                                                                  │
│  references/ (long guides, loaded on demand)                                      │
│   craft.md / kit.md / motion.md / react.md / verify.md /                          │
│   webgl.md / walkthrough.md / 3d.md                                               │
│                                                                                  │
│  Verification layer (self-checks, not human eyeballing)                           │
│   ├── kit/audit.mjs —— geometry audit: no interpenetration, every end has a       │
│   │                    support, overlaps drawn in depth order                     │
│   ├── scripts/capture.mjs / drive.mjs —— headless Chrome screenshots,             │
│   │                    close-ups, slow-motion contact tables                      │
│   ├── scripts/lines.mjs — checks for floating line ends                           │
│   └── scripts/turn-check.mjs — 3D diagram checks                                  │
│                                                                                  │
│  examples/ (8 complete examples + finished pages already committed + build scripts)│
│  evals/evals.json (test prompts and "what a good answer should contain")          │
└──────────────────────────────────────────────────────────────────────────────────┘
        │
        ▼
Deliverables: standalone HTML page / single .svg / React component (+ optional printable PDF)
```

The key architectural idea is "**one model, many renderings**": the small model driving the parts' motion, the live readouts on the card, the WebGL layer, and the print version are all generated from the same geometry and the same numbers, so the diagram can't "tell different stories"; and the verification layer (geometry audit + screenshot acceptance) is what most sets this skill apart from ordinary "have the AI draw a picture" — it turns "is it drawn right?" into an executable check instead of a gut feeling.

**Example image (first image in the repo README, verified direct link — not an architecture diagram)**:

![Raptor 2 engine test stand firing](https://github.com/wheresryan22/anatomy/raw/1482e8469b0a9e0d8cc18ea2740a01423d29ae80/.github/assets/raptor-engine-firing.webp)

> Caption: repo example `examples/raptor-engine`, light-theme firing state — the engine and test stand are SVG, the exhaust flame is a WebGL shader under the same isometric camera; the card reads Fig 1, Raptor 2 test stand, Pc 300 bar, 230 tf.

## Install & usage

```bash
# Global install (asks which agent to install for; you can also specify directly)
npx skills add wheresryan22/anatomy -g -a claude-code
# Antigravity / OpenCode / Codex / MiniMax Code: replace -a with antigravity / opencode / codex / minimax-code
# Or with git: git clone https://github.com/wheresryan22/anatomy.git ~/.claude/skills/anatomy
```

Then tell your agent:

```
/anatomy explain how a token bucket rate limiter works, interactive
```

Three habits work best (README, verbatim): **describe the concept, not how to draw it**, and give real numbers; or **name the object directly** (an espresso machine, a Bunsen burner, a pin-tumbler lock) and say clearly what should move; and **say where it lands** — a standalone HTML page, a single SVG, or a React/Next component, light or dark — because each is built differently.

**Prerequisites**: Claude Code, Antigravity, OpenCode, Codex, or MiniMax Code; Node.js 20.10+ (built-in modules only, no npm install needed; skills CLI 1.7.1 requires Node 22.20+); the verification steps need Chrome/Chromium; React output needs React 18+. No API key required.

---

*Data verified on 2026-10-25; star / fork counts are live measurements from the repository page that day; publication dates and early star counts are as shown on the source pages.*

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-10-25) and keep growing — check the repository page for live numbers.*
