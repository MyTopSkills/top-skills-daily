# Ep. 66 · Agent Sprite Forge (2026-12-28)

**Repository:** https://github.com/0x0funky/agent-sprite-forge
**Category:** Other
**Date:** 2026-12-28

**Summary:** One prompt to a playable 2D game — approve one character still and this agent skill delivers the full move set, maps, and even complete games; v1.0 landed Dec 24, gained 770 stars in a day, hit #2 on GitHub Trending at 8,998 stars.

**Publisher:** 0x0funky (solo open-source project)
**License:** MIT (covers the repo's code and docs, not what you generate; generated pictures/videos follow the model provider's terms)

## Why this pick

- **A classic with a major update, and hot:** measured on the GitHub repo page 2026-12-28: **8,998 stars**, 823 forks, created 2026-04-23; v1.0 "from one hero to a playable game" shipped 2026-12-24, then +770 stars in a day on 12-27, #2 on GitHub Trending all-languages (git-trending-rank, 2026-12-27, then 8,647 stars).
- **From parts to finished games:** it used to make sprite and map parts; v1.0 assembles three complete browser games: an HD-2D boss battle, a side-scrolling level with real depth, and a top-down living map, each a single HTML file (about 14–21 MB).
- **Verifiable official cases:** a fox swordswoman fights a stone-lantern giant (break its arm and it breathes blue fire instead), a rainy harbor platformer, and a painter's living map where grass bends in the wind; the README states every frame comes from real runs, nothing mocked up.
- **Discussed on X:** the author's Dec 24 v1.0 post drew about 24,000 views and 448 bookmarks (stringers.io, 2026-12-26); this episode's video uses the official case data, not an X recording.

## What it does

Give the agent one sentence and it produces the whole 2D game-art chain:

- **A whole set from one still:** approve one master still; idle, walk, run, attack, jump and hurt follow, one image-to-video clip per action, finished into frames.
- **Moves from words:** say what happens; the image model designs the key drawings and what lies between them. No video clip, no skeleton.
- **Things that turn, take light and break:** one painting becomes 32 sides and a heap of pieces.
- **Eight directions:** small figures for top-down maps, standing and walking.
- **Living maps and playable games:** HD-2D battles, depth side-scrollers, windy living maps, each one HTML file; maps carry collision and export to Tiled, Godot 4 and LDtk.
- **Real pixels:** AI pictures read back onto a pixel grid, one colour per cell (author's test: the same avatar went from 75,873 colours raw to 48 processed).
- **Honest limits:** the code is free but generation spends your existing subscription quota; the three game kinds were tried only on one Windows PC in Chrome/Edge — phone, Safari, Firefox, macOS and Linux untested; the output is a web page, not a Godot/Unity project; check hands and faces yourself, the tools cannot judge them.

Core loop: you say what you want → the AI you already have draws it and you approve the first picture → deterministic Python tools measure and mend (background keying, pixel grid, size, colours, timing, feet that must not slide; only the bad drawing is repainted) → engine files out (PNG frames/sheets, Aseprite, Godot 4, WebM/MP4, Tiled/LDtk maps, one HTML game page).

Works with Claude Code (plugin; it cannot paint, so pair it with one of the others), Codex, Grok and Antigravity; one AI subscription is enough, no API key. Official same-task comparison (flying kick + run): Codex alone 6 pictures/13 min, Grok 3 clips/22 min, Claude+Codex+Grok (their pick) 13 pictures + 2 clips/65 min (one run each, not a ranking).

## Use cases

1. **Indie games without drawing skills:** one sentence to a hero with a full move set, straight into Godot/Aseprite.
2. **Prototype validation:** assemble a playable HTML boss battle or level first, test the feel, then commit.
3. **Top-down RPG maps:** living maps plus eight-direction sprites and collision export to Tiled/LDtk.
4. **Pixel-art production:** AI pictures snapped to a true pixel grid with controlled colour counts.
5. **Breakable props:** carts, wells and other things that turn, take light and break, from one sentence.

## Architecture

No separate architecture image in the README; the flow in text (read from the repo):

```
You say what you want → AI paints a master still (you approve) → clips/keyframes design the moves
→ Python tools: key · register · loop · retime · fix bad frames · package
→ PNG/Aseprite/Godot 4/WebM/MP4 · Tiled/LDtk maps · single-HTML game
```

Repo layout (read on GitHub):

```
skills/          skill pack (generate2dsprite / video2dsprite / generate2dmap, etc.)
.claude-plugin/  Claude Code plugin manifest
src/ tools/      deterministic Python processing tools and install script
docs/            per-capability pages
tests/           tests
```

## Install / usage

- Claude Code: `claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills` → `claude plugin install agent-sprite-forge@agent-sprite-forge`, plus `numpy>=1.26 Pillow>=10.1 scipy>=1.11`.
- Codex / Grok / Antigravity: `git clone https://github.com/0x0funky/agent-sprite-forge.git` → `pip install -r requirements.txt` → `python tools/install_skills.py --apply --host codex` (grok for Grok, agents for Antigravity).
- Then open a new session and say: "Use $generate2dsprite to make a master still, show me three takes; then use $video2dsprite to turn the one I approve into idle, run, attack and hurt, and export it for Godot."
- Extras: clips need ffmpeg 5.1+; HD-2D battles and side-scrollers need free Blender 4.2+.

## Heat data sources

- GitHub repo page measured 2026-12-28: 0x0funky/agent-sprite-forge 8,998 stars, 823 forks, MIT, created 2026-04-23, README read in full.
- Momentum: git-trending-rank 2026-12-27 recorded Trending #2 with +770 stars that day (then 8,647); v1.0 released 2026-12-24 (GitHub release page).
- X discussion: the author's v1.0 post drew about 24,000 views and 448 bookmarks (stringers.io, 2026-12-26); no X recording embedded this episode, official cases used.

## Douyin copy
- 标题：不会画画，也能做游戏了
- 正文：Agent Sprite Forge 是个一句话做二维游戏的 AI Skill：你拍板一张角色定妆图，待机走跑攻跳全套动作、地图、甚至浏览器里能玩的完整游戏它全包。12 月 24 日发 v1.0，单日涨 770 星，总星数 8,998。源码在 0x0funky/agent-sprite-forge。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #游戏开发
- 发布由用户手动操作。

## YouTube copy
- Title: One Prompt to a Playable 2D Game — 770 Stars in a Day
- Description: Agent Sprite Forge turns one approved character still into a full animated sprite set, living maps, and whole browser games in a single HTML file. Version 1.0 landed Dec 24, gained 770 stars in a day, and hit #2 on GitHub Trending at 8,998 stars. Source: 0x0funky/agent-sprite-forge.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #GameDev

## Video & publishing

- Douyin: posted manually by the author
- YouTube: https://www.youtube.com/watch?v=zRwIHascWPg (the English video file is not distributed with this repo)

*From the 2026-12-28 daily report; star counts measured on the recommendation day (2026-12-28) and keep growing — check the repo page for live numbers. Ep. 66, 66 straight days since 2026-10-24.*
