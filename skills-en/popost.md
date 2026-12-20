# Ep. 55 · Popost (2026-12-17)

**Repository:** https://github.com/PopostAI/popost
**Category:** Design & UI
**Date:** 2026-12-17

**Summary:** Paste a link, remake the hit — drop a viral video or image-post link from 14 platforms (TikTok, Douyin, Xiaohongshu, X and more) into your agent; it breaks down the hook, structure and pacing, rebuilds it with your product or topic, and delivers finished media plus a project you can keep editing.

## Why this pick

- **Explosive:** measured on GitHub (2026-12-17): **2,764 stars, 274 forks**. FindPicked's 2026-12-16 data shows **+2,465 stars in 7 days** (2,474 total at the time), #1 on its relative-growth ranking. A 2026-12-15 comparison recorded just 385 stars — a few hundred to 2,764 in two days.
- **New:** the repo was created 2026-11-19, under a month ago, already at 500 commits; README example media was refreshed on 2026-12-14.
- **A creator pain point:** studying a viral format and rebuilding it by hand takes days; Popost turns "link → analysis → remake → editable project" into one skill for Codex, Claude Code and 20+ agents.

## What it does

The problem: a hit's hook, shot order and pacing are worth learning, but rebuilding it yourself is slow, and the result is hard to tweak. Popost turns it into pasting a link: **paste the reference + state your content → the agent analyzes the reference → generates your version → delivers finished media + an editable project**.

What's in the repo:

- **Video remakes:** motion graphics, explainers, shoppable videos, product promos, brand shorts, animation and AI presenters — keeping the reference's look, structure, rhythm and motion, with your character, product or topic.
- **Carousel remakes:** Instagram / TikTok Shop / Xiaohongshu image posts remade in one click, with copy, images and layout still editable; reference links can be saved to My Inspirations.
- **Post to code (the core mechanism):** every post is made of editable elements/HTML — carousels open in a canvas editor (copy, images, type, colors, slide order), videos in Studio (code, elements, text, captions, timeline), with Jianying / CapCut draft export. Changing one line does not mean regenerating everything.
- **200+ templates:** 199 image-post recipes plus general layout templates to start from when you have no reference link.
- **20+ agents:** Codex, Claude Code, DSH, WorkBuddy, Gemini CLI, Cursor, OpenCode, Qwen Code, Kimi Code, Copilot CLI, Kiro, Trae, Qoder, Antigravity, Hermes and more; the installer finds agents on your machine, falling back to the shared `~/.agents/skills` directory.
- **Cost boundary:** Popost itself is free and runs locally; image/video generation, TTS and link parsing cost extra — Popost-hosted models, your own API key (BYOK), or your host agent's models. Local editing and export work without an account; hosted parsing, models and cloud sync need one.

## Use cases

1. **Brand ads:** the README's real example — a CeraVe sandworm-keeper ad (2,449,633 source X post views) remade as a Colgate dragon dentist (45.13s).
2. **Explainers:** a Douyin biography hit (172,298 source likes) recast with Li Bai, same narrative logic, Chinese voiceover and captions, matched duration; this motion-design route needs no video model and costs $0 to produce (README example 1).
3. **Shoppable videos:** a TikTok café-reaction video (13,943,561 source views) remade with a new character, keeping the actions and cut rhythm.
4. **Carousels:** an emotional-hook → product-reveal two-slide post (1,929,266 source views) rewritten as a bracelet story; a six-slide scooter explainer recast for the Segway MAX G3.
5. **AI presenters:** a 60-second Douyin original remade at 20 seconds with a different presenter and the opening hook preserved (needs a video model, README example 2).

## Architecture

The README has no standalone architecture image; here it is from the repo text and layout.

```
Reference link (14 platforms) / local media / 200+ templates
        │  paste into your agent + a one-line brief
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Skill layer (skills/popost + popost CLI)                     │
│ Analyzes hook / structure / pacing / layout, remakes it      │
│ One skill shared by 20+ agents; installer auto-detects them  │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Generation layer (pluggable models)                          │
│ Image / video / TTS: Popost-hosted, BYOK, or host-agent      │
│ Video engine in-repo; needs FFmpeg + Chrome/Chromium         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Delivery layer (Post to code)                                │
│ Finished MP4 / images + editable project: canvas + Studio    │
│ Edit text/layers/captions/timeline; export Jianying / CapCut │
└──────────────────────────────────────────────────────────────┘
```

- **Core mechanism:** not just "generate a similar video" — the post itself is editable code/elements, so a remake is a project you keep editing like a document.
- **Boundaries:** details baked into pixels (a face, printed packaging) need an asset edit or regeneration; rights to reference material are on you; the license is Apache 2.0 plus additional terms — self-use, internal commercial use and paid client work are fine, offering it as a hosted/SaaS service or reselling the software needs written permission from CLIPCAT AI LTD, and your output belongs to you.

## Install

```bash
npm install -g popost && popost install
```

- Requires Node.js `^20.19.0 || >=22.12.0`; video production also needs FFmpeg and Chrome/Chromium, and the agent checks the environment first. A standard npm install auto-updates in the background (`POPOST_NO_AUTO_UPDATE=1` turns it off).
- Then paste a reference and a brief (README example): "Reference video: <link> Use Popost to remake this viral video, following its style, structure, and hook. My content: <your idea>".
- No reference link? Start from one of 200+ templates; include product photos for product remakes; local videos, images and screenshots work as references too.

## Source and links

- Repository: https://github.com/PopostAI/popost
- Author: PopostAI (CLIPCAT AI LTD)
- License: Popost License (Apache 2.0 with additional terms)
- Measured: GitHub repo (2026-12-17: 2,764 stars, 274 forks, 500 commits, created 2026-11-19); FindPicked skill directory (updated 2026-12-16: +2,465 stars in 7 days, 2,474 total, #1 relative growth); guancyxx.cn Popost vs Hypit comparison (read 2026-12-15: 385 stars / 49 forks at the time).

## Douyin copy
- 标题：爆款链接，贴上就复刻
- 正文：Popost 把爆款复刻装进 20+ agent：贴抖音 / 小红书 / X 等 14 个平台的链接，它拆钩子、结构、节奏，用你的内容做一版，成品 + 可编辑工程一起交付，还能导出剪映。7 天涨 2,465 星，现 2,764 星。源码在 PopostAI/popost。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #短视频
- 发布由用户手动操作。

## YouTube copy
- Title: Paste a Link, Remake the Hit
- Description: Popost by PopostAI remakes viral videos and image posts inside 20+ agents: paste a TikTok, X, YouTube or Douyin link, it breaks down the hook, structure and pacing, rebuilds it with your content, and delivers finished media plus an editable project (CapCut export included). +2,465 stars in 7 days, 2,764 stars. Source: PopostAI/popost.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing
- 发布由用户手动操作。

## Video and posts

- X: see the Chinese page for this episode's post
- Douyin: posted manually by the author (video files are not distributed with this repo)
- YouTube: https://www.youtube.com/watch?v=Y1q5BjbCYBA

*From the daily recommendation report of 2026-12-17; star counts were measured on the recommendation date (2026-12-17) and keep growing — check the repository for live numbers.*
