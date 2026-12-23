# Ep. 61 · Cinetic (2026-12-23)

**Repository:** https://github.com/Leonxlnx/cinetic
**Category:** Design & UI
**Date:** 2026-12-23

**Summary:** Give your coding agent a brief and get a cinematic launch film — Cinetic v3 is a motion design skill where the agent scripts, animates, scores and checks the export, then hands you the film and the code to change it.

**Publisher:** Leonxlnx (Leon Lin, same author as Ep. 57 Taste Skill)
**License:** MIT

## Why this pick

- **Red hot:** GitHub API measured 2026-12-23: **10,443 stars**, 645 forks. The Rising agent skills board (read 2026-12-22 22:00 UTC) ranked it **No. 1 over 24 hours with +1,657 stars**, and **+6,883 stars in one week**; No. 4 on upstar's agent skills board this week. The repo was created 2026-09-28 — the heat came with this week's v3 release.
- **New release:** v3.0.0 shipped 2026-12-16 (checked on GitHub Releases), adding Cinetic Studio: no longer just a Remotion motion kit, but a full brief → script → animation → score → export-check workflow. The 60-second 1080p60 launch film at the top of the README was made with Studio itself.
- **A different deliverable:** in the README's words, "You get the film **and the code to change it**" — not a black-box generated video; change a word or a color, edit the source and rerender.

## What it does

Cinetic v3 is a motion design skill (Studio) for coding agents. Give it a brief for a launch, a feature demo, a product update or an explainer, and it walks the agent through the whole pipeline:

- **Rehearse before shooting:** launch direction guides plus a timed script rehearsal — the words "perform" once before any picture is made.
- **Lettering and motion:** measured baselines, outlines and spacing; clear rules for what moves first and what stays put through a cut.
- **Eight compositing effects:** with runnable examples, masks and timing, so one shot can become another with proven techniques.
- **A local listening room:** compare levels, switch tracks and check effects alone while scoring the picture — no guessing the beat.
- **Pace review and export checks:** find the slow seconds, compare two moments side by side, and review the delivered file.
- **Editable real examples:** in examples/jump, change `ink = "Cobalt"` to `"Coral"` and at 00:46 the word jumps and scatters ink; examples/launch has an edit map to inspect handoffs frame by frame; examples/loop is a four-second seamless loop.
- **Default format:** landscape 1920×1080 at 60 fps; size and running time can be specified in the brief. Studio can start without a reference, or study the timing and movement of a reference while building original artwork.

## Use cases

1. **Product launch film:** brief plus assets in, a 20–60 second launch or feature film out, with music, sound effects, credits and editable source.
2. **Feature update short:** explain a new feature using visual elements your brand already has (the river in your brochure), so the film matches the brand.
3. **Silent explainer:** the README's example — why we don't see a solar eclipse every month, clear without sound.
4. **Fixes without begging:** change one line or a color before launch, check a single frame, rerender — no regenerating the whole film.
5. **Looping motion:** a four-second seamless loop for a landing page or social post, using examples/loop as the template.

## Architecture

The README has no architecture diagram; from the repo structure and text:

```
Brief (launch / demo / explainer)
  -> Studio direction guides (launch / lettering / effects references)
  -> Timed script rehearsal
  -> Local rendering tools (Python 3.10+ / FFmpeg; optional numpy/scipy/skia etc.)
  -> Listening room scoring -> pace review -> export checks
  -> Film + editable source
```

- **Skill package:** `skills/cinetic-studio/` (SKILL.md + references + scripts + assets), installable standalone; the Codex / Claude Code plugins also include the Cinetic 2 Remotion kit, and existing projects can keep using it.
- **Rendering:** the direction guides work with your own renderer; the bundled local tools use Python 3.10+ and FFmpeg with libx264, full set via `numpy scipy skia-python uharfbuzz opencv-python-headless`.
- **Self-checks:** `python evals/studio.py` tests the compositor, lettering, audio comparisons, encoding and export review in an isolated copy; `fx_preview.py` renders an effects test and contact sheet, `tempo.py` analyzes pace.
- **Note:** MIT © 2026 Leonxlnx; recordings linked from the Studio sound catalog carry their own terms — check each license and include required credits; the launch film and its third-party assets are separate from the skill package.

## Install / usage

- Standalone skill: `npx skills add Leonxlnx/cinetic --skill cinetic-studio`; or copy `skills/cinetic-studio` into your agent's skills directory (keep folder name and contents intact); the v3 release also has a ZIP and a `.skill` file — pick one.
- Codex plugin: `codex plugin marketplace add Leonxlnx/cinetic`, then `codex plugin add cinetic@cinetic`.
- Claude Code plugin: inside Claude Code, run `/plugin marketplace add Leonxlnx/cinetic` then `/plugin install cinetic@cinetic`, one at a time.
- Local rendering: Python 3.10+, FFmpeg (libx264 + ffprobe); full toolset in the film project's Python environment: `python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless`.
- Usage: hand the agent a brief, e.g. the README's "Use $cinetic-studio to make a 20-second feature film for our translator… Deliver the movie with music, sound effects, credits and editable source."

## Data sources

- GitHub API measured 2026-12-23: Leonxlnx/cinetic 10,443 stars, 645 forks, MIT, created 2026-09-28, latest push 2026-12-19; v3.0.0 released 2026-12-16.
- Rising agent skills board (lehoangnnx.com, read 2026-12-22 22:00 UTC): +1,657 stars in 24 hours, ranked No. 1; +6,883 in one week, 10,346 stars at board time.
- upstar agent skills board this week (2026-12-22 18:51 UTC): No. 4.
- GitHub README read 2026-12-23: Studio workflow, install commands, examples/jump color-change case, eight compositing effects, local rendering dependencies and license notes.

## Douyin copy
- 标题：给简报，它给你一支发布片
- 正文：Cinetic v3 是给 coding agent 的动效设计 skill：给一份简报，它写脚本、做动画、卡音乐、验成片，交付影片和能改的源码。12月16日发 v3，一周 +6,883 星、共 10,443 星。源码在 Leonxlnx/cinetic。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #动效设计
- 发布由用户手动操作。

## YouTube copy
- Title: Brief In, Launch Film Out: +6,883 Stars in a Week
- Description: Cinetic v3 is a motion design skill for coding agents: give it a brief and it scripts, animates, scores and checks a launch film — then hands you the film and the code to change it. 10,443 stars, +6,883 in one week. Source: Leonxlnx/cinetic.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #MotionDesign

## Video & publishing

- X: https://x.com/ITopSkills/status/2135543164748411370
- Douyin: published manually
- YouTube: https://www.youtube.com/watch?v=oUrwL3G1aqo by the author (video files are not distributed with this repo)

*This page is the original 2026-12-23 daily report; star counts were measured on the recommendation date (2026-12-23) and keep growing — see the repository for live numbers. Ep. 61: 61 straight days since Oct 24.*
