# Ep. 65 · blender-anything (2026-12-27)

**Repository:** https://github.com/TiElixir/blender-anything
**Category:** Other
**Date:** 2026-12-27

**Summary:** Film a room on your phone, get it back in Blender at real size — an agent skill that measures first, builds second, and labels what it guessed; launched Dec 16, 2,457 stars in 11 days.

**Publisher:** TiElixir (solo open-source project, not affiliated with the Blender Foundation)
**License:** MIT

## Why this pick

- **New and hot:** measured on the GitHub repo page 2026-12-27: **2,457 stars**, 209 forks, created 2026-12-16; #3 on HotSkills' rising-this-week chart (updated 2026-12-26), +137.6% in 7 days.
- **The anti-AI-slop approach:** instead of one-prompt 3D generation, it marks features frame by frame, solves cameras and walls, measures real sizes, then writes Python to build ordinary geometry in Blender; every object is labeled measured / estimated / guessed.
- **Measured accuracy:** on two synthetic test scenes with known ground truth, 24/24 cameras solved, typical position error 0.8 cm (night room) and 1.6 cm (courtyard); on a real 33-second clip, 32 of 38 frames solved and room sizes within about 5% of a hand-tuned solve (author's own tests; the README notes synthetic tests are cleaner than real footage).
- **No X discussion found:** a 2026-12-27 search found no topical X posts (discussion lives on Reddit and blogs); this episode's video uses the official case data, not an X recording.

## What it does

Give your coding agent a phone video of a real place. It works out where the camera was, measures the scene, rebuilds it in Blender, matches the light, and tells you what it measured and what it guessed:

- **A solved camera:** the phone's position for each marked frame, solved together with walls, ground, roofs and objects; the scene camera follows your phone's path.
- **Real sizes:** everything in metres, scaled from floor tiles, bricks or one known door height (example: 60 cm tiles).
- **Matched light:** the phone's changing exposure and lens glow are fitted, then colours corrected against the footage.
- **The evidence:** every object listed as measured, estimated or guessed, with an error in centimetres where there is one; anything the video never shows is a guess, labeled as one.
- **Cross-check inputs:** optionally a robot vacuum floor-plan screenshot (on the author's room, the map agreed with the tile scale within about 5%), a phone LiDAR scan, or a RealityScan photogrammetry model.
- **Honest limits:** not one-click — a detailed room can take an hour or more of agent loops; trees, terrain, water, crowds, mirrors and glass work badly; only Claude Code with Claude Opus 5.5 has been tried so far. Scripts run locally, but the agent sees the frames it looks at, so your provider's privacy terms apply.

Core loop: look (pull frames, find lights and a known size) → mark (corners, screws, tile joints per frame) → solve (cameras and surfaces that explain all marks) → build (Python generates the scene) → match light → compare and fix, repeat.

## Use cases

1. **Measure before renovating:** walk around a room filming, get an editable real-size Blender model, then try furniture layouts.
2. **Recreate real places as game levels:** streets, courtyards and shops become editable geometry.
3. **Film previsualization:** real-size room plus same-path camera for shot planning.
4. **Archive a space:** film your old home before moving, keep a measurable 3D record.
5. **Measurement checks:** object sizes carry error labels — measured vs guessed at a glance.

## Architecture

The README contains a Mermaid flowchart (text version below); there is no separate architecture image file.

```
Phone video → Mark → Solve ← Known size
Vacuum floor plan / 3D scan -. checks .-> Solve
Solve → Build → Match light → Compare -. fix and repeat .-> Build
```

Repository layout (read on GitHub):

```
skills/blender-anything/   SKILL.md workflow + reference docs
.claude-plugin/            Claude Code plugin manifest
examples/                  sample scenes (e.g. courtyard clip)
tests/                     tests
requirements.txt           Python dependencies
```

Standalone scripts (work without an agent): frames.py for extraction and marking, solve_scene.py for camera/surface solving, measure.py for pixel positioning and sun direction, scan.py for scan cleanup, fit_look.py for exposure fitting, compare.py for side-by-side sheets, blender/kit.py for building, blender/render_views.py for rendering.

## Install / usage

- Prerequisites: Blender 5, ffmpeg, Python 3.10+.
- Claude Code: `/plugin marketplace add TiElixir/blender-anything` → `/plugin install blender-anything@blender-anything`
- Then just ask: "Rebuild this room in Blender from living-room.mp4. The floor tiles are 60 cm, and floorplan.jpg is my robot vacuum's map." The agent installs Python packages into a project-local .venv.
- Other agents that read SKILL.md folders can use `skills/blender-anything` directly (only Claude Code tried so far).
- Filming tips: walk, don't just turn; move slowly with lights on; overlap views; include the floor and something of known size; finish where you started.
- Note: ask before filming someone else's home; the skill tells the agent to leave people out and replace readable screens, letters and number plates.

## Heat data sources

- GitHub repo page measured 2026-12-27: TiElixir/blender-anything, 2,457 stars, 209 forks, MIT, created 2026-12-16, README read in full (accuracy table, input table, script table, limits).
- Rising chart: #3 on HotSkills rising-this-week (updated 2026-12-26, +137.6% in 7 days, about 2.4k stars then).
- X discussion: none found on 2026-12-27; official case is the README's 33-second real-room clip and two synthetic test scenes.

## Douyin copy
- 标题：手机拍一圈，房间进Blender
- 正文：blender-anything 是个先量后建的 AI Skill：手机视频丢给它，地砖 60 厘米定标，逐帧算相机位置，房间按真实尺寸重建进 Blender，猜的地方还明说。12 月 16 日发布，11 天 2,457 星。源码在 TiElixir/blender-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Blender
- 发布由用户手动操作。

## YouTube copy
- Title: Phone Video to a Real-Size Blender Room — 2,457 Stars in 11 Days
- Description: blender-anything is an agent skill that measures first and labels its guesses: film a room on your phone, anchor scale with a 60 cm floor tile, and it solves every camera position and rebuilds the room in Blender at real size. Official tests: 24/24 cameras solved, 0.8 cm typical error. Source: TiElixir/blender-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Blender

## Video & publishing

- Douyin: published manually by the author
- YouTube: https://www.youtube.com/watch?v=IRCLYqkJuJ8 (video files are not distributed with this repository)

*Translated from the 2026-12-27 daily report; heat data measured on the recommendation date (2026-12-27) and will keep growing — check the repository for live numbers. Ep. 65, 65 consecutive days since 2026-10-24.*
