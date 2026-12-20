# Ep. 54 · blender-skills (2026-12-16)

**Repository:** https://github.com/arjun988/blender-skills
**Category:** Design & UI
**Date:** 2026-12-16

**Summary:** 95 skills run Blender for you — Cursor / Claude Code / Kiro / Codex become a senior technical art team: one prompt, blender-director routes the job to specialist skills, and Blender MCP executes directly in Blender, from modeling and rigging to engine export.

## Why this pick

- **Hot:** measured on GitHub (2026-12-16): **8,131 stars, 681 forks**. The 2026-12-15 GitHub Trending roundup (startupcorners) listed it among the day's biggest skill-pack movers, **+328 stars in a single day**.
- **Fresh update:** the **meshy-3d** skill (Meshy generation/retexturing imported into Blender) merged on 2026-12-10, bringing the pack to **95 skills + 175+ reference files**, version v1.3.0. The repo was created 2026-07-05.
- **Not a tutorial bot:** the README's own words — it turns your agent into a "Senior Technical Art team — not a tutorial bot". Every skill plans the full pipeline first, executes via MCP, and delivers to production standards (naming conventions, polycount budgets, game-ready output), with an optimization and checklist gate before export.

## What it does

The problem: Blender has hundreds of menus and a steep learning curve — you can watch the tutorial and still not do it by hand — and the path from modeling to engine export is long and fragmented. This pack turns it into delegation: **state the job in one prompt → blender-director analyzes and routes → a chain of specialist skills takes over → it executes directly in Blender**.

What's in the repo:

- **95 skills across a dozen groups:** orchestration (blender-director); modeling (hard-surface, prop/vehicle/environment/vegetation/character/creature-artist, meshy-3d); production (sculpting, retopology, uv-workflow, materials, texture-workflow, hair-groom, cloth-sim, lookdev); technical (geometry-nodes, lighting, camera-cinematography, rendering, compositing, animation, rigging, vfx-fx, physics-sim); pipeline (procedural-modeling, scene-assembly, asset-optimization, lod-pipeline, collision-proxy, export-pipeline, unity/unreal/godot-export, qa-review, archviz); plus core/extended styles (lowpoly, anime, voxel, isometric, chibi, noir, retro-8bit and more), horror packs, worlds/moods and gameplay genre direction.
- **Orchestrated execution:** blender-director chains skills automatically. README example: a game-ready sci-fi rifle (3k tris, realistic PBR, for Unreal) → hard-surface → uv-workflow → materials → asset-optimization → export-pipeline.
- **Reference image matching:** attach a photo or concept art and the agent analyzes it first, camera-matches, builds geometry tiers, materials and lighting, then loops screenshot comparisons until it matches.
- **Direct Blender MCP execution:** every skill executes in your running Blender via MCP — no UI walkthroughs, no manual steps. Setup: install uv and the BlenderMCP addon, connect from Blender's sidebar, restart your agent (Cursor ships .cursor/mcp.json; Claude Code uses .mcp.json).
- **Four agents supported:** Cursor, Claude Code, Kiro and Codex share the same pack; full docs at blender-skills.vercel.app. Note: the Anthropic marketplace listing is under review, so install from GitHub for now; meshy-3d generation uses Meshy API credits.

## Use cases

1. **Game props:** a 3k-tri sci-fi rifle with realistic PBR, optimized and exported straight to Unreal.
2. **Environment kits:** a modular horror corridor — narrow, flickering fluorescent, Silent Hill feel — via horror-style + environment-artist + lighting.
3. **Character pipeline:** retopologize a creature sculpt (15k triangle budget) → UV → textures → rigging → animation.
4. **Reference matching:** drop in an industrial spaceship concept, analyze first, then build with a screenshot-compare loop.
5. **Multi-engine export:** the same asset through unity-export / unreal-export / godot-export, LODs and collision proxies included.

## Architecture

The README gives the architecture in text (the Blender MCP connection diagram plus pipeline examples) rather than a standalone diagram; here it is from the repo itself.

```
One-prompt job ("sci-fi rifle, 3k tris, for Unreal")
        │  blender-director analyzes and routes
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Skill layer (.claude/skills/, 95 skills + 175+ references)    │
│ Modeling / production / technical / pipeline / styles /       │
│ worlds / genre direction; each skill plans, executes via      │
│ MCP, and validates to production standards                    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Execution layer (Blender MCP)                                 │
│ Blender (running) ← BlenderMCP addon ← Cursor / Claude Code / │
│ Kiro / Codex; reference matching loops screenshot compares    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Delivery layer (pipeline skills)                              │
│ asset-optimization + checklist gate → export-pipeline         │
│ Unity / Unreal / Godot export, LODs, collision proxies        │
└──────────────────────┴───────────────────────────────────────┘
                       ▼
              Game-ready asset (in budget, named to convention)
```

- **Core mechanism:** a senior technical artist's judgment, split into 95 routable specialist skills; the director decomposes and sequences the job, MCP does the actual work — the agent stops reciting tutorials and finishes the job inside Blender.
- **Boundaries:** needs Blender + the BlenderMCP addon installed locally with Blender running; meshy-3d runs on Meshy API credits; marketplace listing is under review, so install from GitHub today.

## Install / usage

```bash
# Claude Code
git clone https://github.com/arjun988/blender-skills.git
cp -r blender-skills/.claude/skills /path/to/your/project/.claude/skills/

# Cursor (Windows PowerShell)
git clone https://github.com/arjun988/blender-skills.git
Copy-Item -Recurse -Force "blender-skills\.claude\skills\*" ".cursor\skills\"

# Kiro / Codex: copy the skill folders into their skills directory, then restart
cp -r blender-skills/.claude/skills/* /path/to/codex/skills/
```

- **Then connect Blender MCP (4 steps):** install uv → install the BlenderMCP addon in Blender → Blender sidebar N → BlenderMCP → Connect to Claude → restart your agent.
- **Try one line (README example):** "Build a game-ready sci-fi rifle for Unreal Engine, 3k tris, realistic PBR" — the director chains hard-surface → uv-workflow → materials → asset-optimization → export-pipeline on its own.

## Source and links

- Repository: https://github.com/arjun988/blender-skills
- Author: arjun988
- License: MIT
- Measured: GitHub repo (2026-12-16: 8,131 stars, 681 forks; created 2026-07-05; latest push 2026-12-10 merging the meshy-3d skill, PR #14); startupcorners GitHub Trending roundup (2026-12-15: +328 stars in a day, 94 specialist skills — README now says 95 including the new meshy-3d).

## Douyin copy
- 标题：95个技能，指挥Blender
- 正文：blender-skills 把 95 个 Blender 专家技能装进 Cursor / Claude Code / Kiro / Codex，一句话派活，director 自动拆任务，经 MCP 直接在 Blender 里建模、绑骨、导出到 Unity / Unreal / Godot。昨天一天涨 328 星，现 8,131 星。源码在 arjun988/blender-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Blender
- 发布由用户手动操作。

## YouTube copy
- Title: 95 Skills Run Blender for You
- Description: blender-skills by arjun988 turns Cursor, Claude Code, Kiro and Codex into a senior technical art team: 95 specialist skills routed by blender-director, executing directly in Blender via MCP — modeling, rigging, lighting and export to Unity, Unreal and Godot. +328 stars in a day, 8,131 stars. Source: arjun988/blender-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Blender
- 发布由用户手动操作。

## Video and posts

- X: see the Chinese page for this episode's post
- Douyin: posted manually by the author (video files are not distributed with this repo)
- YouTube: https://www.youtube.com/watch?v=X1vlxzREsAk

*From the daily recommendation report of 2026-12-16; star counts were measured on the recommendation date (2026-12-16) and keep growing — check the repository for live numbers.*
