# Ep. 53 · explainer-video (2026-12-15)

**Repository:** https://github.com/doorlessai/explainer-video
**Category:** Design & UI
**Date:** 2026-12-15

**Summary:** 132 viral styles, one prompt — the visual styles of 100+ viral YouTube explainer channels (Vox, Kurzgesagt, Fern, 3Blue1Brown) recreated as pure-code templates, rendered locally to 1080p with voice and captions, $0 API bills.

## Why this pick

- **New and hot:** the repo was created **2026-12-06**, just 9 days ago; measured on GitHub (2026-12-15): **703 stars, 101 forks**. Trendoday's new Claude Skills list (to 2026-12-14 23:32 UTC) ranks it **No. 4** (645 stars on the list, 703 by morning).
- **A different playbook:** no AI video model slot machine — **132 deterministic templates** (Three.js / WebGL / Canvas). Text, numbers and charts are drawn by code: no garbling, no hallucinated figures, and changing one word does not mean re-rolling the whole clip.
- **Really free:** local headless Chromium rendering + FFmpeg mixing + free edge-tts voiceover; the README states **$0 in third-party image/video API bills**. MIT licensed; rendered videos can be monetized (YouTube YPP / TikTok still depend on overall channel originality).

## What it does

The problem: making Vox / Kurzgesagt-style explainer videos with AI video models (Sora / Runway / Kling) means garbled text, invented numbers and $5–$30 per clip with endless retries; building scenes from scratch in Remotion / Manim takes hours. This skill turns it into three steps: **describe it in one prompt → pick from 100+ viral channel styles → get a finished 1080p MP4 (voice, captions, sound)**.

What's in the repo:

- **132 templates, 8 collections:** 100+ recreating viral explainer channels (Vox 12.7M, Kurzgesagt 25.9M, TED-Ed 21M, 3Blue1Brown 8.83M, Fern 5.77M — each card names its inspiration channel and subscriber count), plus 32 for SaaS 3D launches, CLI demos and Shorts; every template natively reframes for 16:9 and 9:16.
- **Eight collections:** Product & Launches (10), Viral Shorts & Hooks (11), AI & Dev Workflows (18), 3D Worlds & Science (33), Mindset & Book Essays (9), Cinema & Visual Craft (6) and more, each previewable live on the project site with a grab-the-prompt button.
- **Local render pipeline:** headless Chromium running Three.js / WebGL / Canvas / CSS3, FFmpeg mixing, procedural Foley, edge-tts neural voiceover; built-in `readcheck` overlap QA catches text-on-text collisions.
- **Any repo to launch film:** `npx github:doorlessai/explainer-video vercel/ai` turns any public GitHub repo into a 1080p Titanium MacBook or Commit Skyline launch video; add `--style skyline --aspect both --voice`.
- **Four agents supported:** Claude Code, Codex, Google Antigravity and Cursor; no paid image/video API keys, no Three.js experience needed (per the FAQ).

## Use cases

1. **Science explainers:** Kurzgesagt-style flat cosmos, 3Blue1Brown-style neural matrices — numbers and formulas drawn by code, never wrong.
2. **Money and geography stories:** Vox-style editorial halftone maps, Johnny Harris-style 3D globes for cities, borders and wealth scale.
3. **Product launches:** a 3D MacBook opens onto your product page; SaaS pricing, milestones and before/after in one set.
4. **Open-source promotion:** one npx command turns a repo into a launch film, both aspects plus voiceover.
5. **Vertical Shorts:** 5-second brain-teasers, cost receipts, 30-day experiment scoreboards — hook templates, native 9:16.

## Architecture

The README has no standalone architecture diagram (it presents a wall of 132 style cards plus the three-step flow); here it is per the repo text.

```
Describe the film in one prompt (style + content + length)
        │  pick a style from 132 templates
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Style layer (styles/, 132 templates / 8 collections)          │
│ 100+ viral channel styles (Vox / Kurzgesagt / Fern /          │
│ 3Blue1Brown) + 32 SaaS launch / CLI / Shorts; 16:9 & 9:16     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Skill layer (skills/explainer-video, SKILL.md)                │
│ One skill for Claude Code / Codex / Antigravity / Cursor      │
│ core/ render core + docs/ + MCP config                        │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Render layer (local, $0 API bills)                            │
│ Headless Chromium: Three.js / WebGL / Canvas / CSS3 frames    │
│ readcheck overlap QA → FFmpeg + procedural Foley + edge-tts   │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
              1080p MP4 (voice + captions + sound, -14 LUFS)
```

- **Core mechanism:** style as reusable code templates instead of a video model re-imagining every frame — same input, same picture; change a word, only the word changes. Text and data accuracy come from programmatic layout, the fundamental edge over AI video models.
- **Boundaries:** styles are inspired-by recreations; monetizing renders is fine, but do not impersonate the original channels; YPP / Creator Rewards depend on your overall original commentary.

## Install / usage

```bash
# Option 1: send this prompt to your coding agent
# Help me install https://github.com/doorlessai/explainer-video — clone it,
# run npm install, connect skills/explainer-video, and read SKILL.md.

# Option 2: manual
git clone https://github.com/doorlessai/explainer-video.git
cd explainer-video && npm install
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video   # Claude Code
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video    # Codex / Cursor
# Antigravity: agy plugin install .

# Option 3: no skill install, repo straight to launch film
npx github:doorlessai/explainer-video vercel/ai
npx github:doorlessai/explainer-video . --style skyline --aspect both --voice
```

- **Try it (README example):** "Using explainer-video, create a 25-second 16:9 film in the wealth-scale-skyscraper style comparing $1M vs $1B in physical height, with narration, captions, Foley, and -14 LUFS 1080p MP4 output."

## Source and links

- Repository: https://github.com/doorlessai/explainer-video
- By: doorlessai
- License: MIT
- Measured: GitHub repo (2026-12-15: 703 stars, 101 forks, 37 commits; created 2026-12-06); Trendoday new Claude Skills list No. 4 (to 2026-12-14 23:32 UTC)

## Douyin copy
- 标题：132种爆款风格，一句话出片
- 正文：explainer-video 把 Vox、Kurzgesagt 等 100+ 个爆款讲解频道的风格用纯代码复刻成 132 个模板，一句话选风格，本地渲染 1080p 成片，配音字幕音效全齐，API 费 0 美元。9 天 703 星。源码在 doorlessai/explainer-video。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频制作
- 发布由用户手动操作。

## YouTube copy
- Title: 132 Viral Styles, One Prompt
- Description: explainer-video by doorlessai recreates the visual styles of 100+ viral YouTube explainer channels (Vox, Kurzgesagt, Fern, 3Blue1Brown) in pure Three.js and Canvas code: 132 templates, local 1080p renders with voice, captions and sound, $0 API bills. 703 stars in 9 days. Source: doorlessai/explainer-video.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoTools
- 发布由用户手动操作。

## Video and publishing

- X: [View post](https://x.com/ITopSkills/status/2132646009062953416) (@ITopSkills, with the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with this repo)

*From the daily recommendation report of 2026-12-15; star counts measured on the recommendation date (2026-12-15) and will keep growing — check the repository for live numbers.*
