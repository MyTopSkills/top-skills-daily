# Ep. 16 · rea-video (2026-11-08)

**Repository:** https://github.com/JuneYaooo/rea-video
**Category:** Search, Data & Reverse Engineering
**Date:** 2026-11-08

**Summary:** A video reverse-engineering skill for AI agents: hand it any video and it tells you shot by shot whether each shot was filmed, AI-generated, or built in code — then gives you a plan to remake it.

## Why this pick

- **New:** the repo was created 2026-10-29, only 10 days ago.
- **Hot:** around 2026-11-03 it had only 24 stars (upstar's new-listing record: spotted at 24); at 00:56 UTC on 2026-11-08 it already showed **3,685 stars and 529 forks** — about 3,600 new stars in 5 days, reaching GitHub's daily ranking and new-listings charts like SkillsLLM and HotRepo; a GitHunt intro short video was spreading at the same time.
- **It matches what readers care about:** people making short videos ask every day, "how was this viral video shot?" — this skill automates that question and backs the answer with evidence.

## What it does

rea-video is not a one-click video generator — it is a "video disassembly machine". Give it a video and it returns three things:

1. **A one-sentence summary**, for example "41% AI video + 59% code UI, 8 s of real screen recording, library music at 122 BPM";
2. **A remake plan**, split into three kinds of work: "film it yourself / generate it with a model / write it in code";
3. **A complete `report.html`**, with frames, evidence, prompts, camera and lighting notes, and an audio breakdown for every shot.

The video types it can break down (README, "What it can break down"):

| Type | Examples | What it tells you |
| --- | --- | --- |
| Filmed | Talking-head, desktop setups, handheld product demos, vlogs, store visits | Camera and set, shot size, camera movement, lighting (12 set plans with equipment lists), color grading |
| AI video | Text-to-video / image-to-video, AI short dramas, AI music videos | Evidence for the verdict, a reverse-engineered prompt per shot, batching by generation count, recommended models |
| Digital humans | Audio-driven portraits, lip sync | Which shots are digital humans, what portrait and audio you need |
| 3D / animation | Blender/C4D explainers, product animation, 2D animation, stop motion | Whether to generate with a video model or render with 3D code |
| Code / templates | Kinetic text, UI demos, charts, card-style slides | Text, layout, and motion timing — directly rebuildable as a Remotion project |
| Screen recording | Software tutorials, web demos | Which parts must be genuinely recorded footage |
| Mixed / edited | AI people + code UI + real screen recording | Each shot judged separately, then reassembled on the original timeline |

Beyond the visuals, every video is also broken down by: **captions and on-screen text** (start/end time for each line, exportable as SRT/ASS, with color, stroke, and entrance style), **stickers / emoji / picture-in-picture** (position and how long they stay), **editing** (cut points, rhythm, whether cuts land on the beat), **audio** (human or AI voiceover, AI music or library music and its BPM, where each sound effect lands), and **assets you must provide yourself** (screen recordings, screenshots, product photos).

**Accuracy (README Accuracy table, 41 videos tested, weighted by shot duration):**

| Mode | Tuning set (15 videos) | Held-out set (16 videos) | Transcoded WeChat videos (10 videos) |
| --- | --- | --- | --- |
| Offline tools only (free) | 98.3% | 99.6% / 98.9% | 88.6% |
| + vision model (Gemini) | — | 99.6% / 99.8% | 99.6% |
| + agent human review | — | 99.6% / 99.8% | 100% |

Real-asset detection runs at 97–99%, and shot boundaries are all correct. The reproduction method is in the repo's `eval/RESULTS.md`. Offline-tools mode works without internet, is free, and is accurate enough on original files; platform-downloaded transcoded videos erase the noise evidence, so you need a vision model (Gemini or Doubao both work) or an agent to review the images.

**How it differs from Hypit (README FAQ):** Hypit is "give it a reference video, get a finished video out"; rea-video doesn't render video — it first figures out how the original was made, then gives you a shooting plan, prompts, or a code path. Use Hypit when you want something similar fast; use rea-video when you want to understand how the original was made and remake it cheaply. The two can be combined.

## Typical use cases

1. **Break down a viral video to learn how to shoot**: take a high-performing talking-head / sales video, hand it over, and get the full breakdown — camera, lighting, edit rhythm, and caption style — then shoot your next one by the book.
2. **Tell AI video apart from real footage**: when a video "looks like it was filmed", have it judged on hard evidence — frame-rate patterns, noise, AIGC tags in the metadata — so AI traces have nowhere to hide (in testing it once caught an AI shot from fake Chinese characters on a scroll).
3. **Remake a competitor's ad**: break the ad into three lists — "film what / generate what / write what code" — then reshoot it with your own product, with costs under control.
4. **Rebuild a motion-graphics video in code**: kinetic text, charts, and card-style videos come out directly as a Remotion project plan — no guessing the timing frame by frame.
5. **Research video topics**: break down a batch of videos from similar accounts and summarize the reusable shot structures and rhythm templates.

## Architecture

A four-step pipeline (README, "How it works"; the repo includes a flow diagram at `docs/rea-flow_en.svg`):

![rea-video pipeline](https://raw.githubusercontent.com/JuneYaooo/rea-video/HEAD/docs/rea-flow_en.svg)

1. **Split**: cut the video into shots; separate the audio into voice, music, and sound-effect tracks.
2. **Gather evidence**: measure frames (frame-rate patterns, sensor noise, whether the whole frame shifts as one, AIGC tags in the metadata); look at images (hands, text, physical plausibility); listen to audio (BPM, key, human voice or singing).
3. **Decide**: hard evidence (AIGC tags, frame-rate patterns) outranks "it looks like"; conflicting shots are flagged for the agent to review the images by hand.
4. **Plan the remake**: batch the shots by what the target video model can actually do (longest clip, multi-shot support, number of reference images), and produce a shot list, reverse-engineered prompts, or a code plan.

Report language can be Chinese or English (the agent passes a `--lang` parameter); the detailed documentation is currently in Chinese, and the agent reads the Chinese docs and answers in your language.

## Real cases (from the repo README Examples, original data)

- **165-second AI music video · 86 shots:** correctly judged the whole song as AI-generated (made with Suno); the vision model had misjudged some shots as "filmed drama", and the agent corrected them to AI after spotting fake characters on a scroll.
- **19-second mixed edit · 10 shots:** AI people talking + code UI + 8 seconds of real screen recording; the 5 dialogue shots shared one set, so one generation covered them all.
- **67-second 3D explainer · 21 shots:** fully 3D, AI voiceover; 10 video generations would finish it, or an LLM could write Blender / Three.js code instead.
- **70-second product promo · 12 shots:** 83% code motion, 12% screen recording, no video model needed — one Remotion project can remake it.
- **72-second filmed unboxing · 29 shots:** fully filmed, top-down phone angle, one rug, one camera position, no voiceover; the offline tools had misjudged 35% as AI, and the agent corrected it to 97% filmed after review.
- **58-second AI + human mix · 21 shots:** 75% real (talking-head + filmed phone screen), 25% AI; the AI part was caught by a Jimeng watermark and garbled text on a gift box.
- **Remakes:** with the sister project capsule-cinema, you can reshoot a video with the original's camera work, motion, rhythm, and transitions, swapping only the elements; the repo shows three remake comparisons from an OiiOii WeChat article (top-down outfit change, paper-cut watercolor animation, handheld product video), each with the original and the reshot version in four-way synced comparison.

Header image case: a TikTok phone-filmed ad on the left vs an AI remake with a swapped product on the right — rea-video judged the left side fully filmed (one set, two cameras) and the right side fully AI-generated (8 shots, 3 generations).

![rea-video verdict example](https://raw.githubusercontent.com/JuneYaooo/rea-video/HEAD/docs/cases/demo.gif)

## Install & usage

Say one sentence in Claude Code, Codex, or any agent that can run commands:

```
Install https://github.com/JuneYaooo/rea-video, then break down this video: /path/to/video.mp4
```

The agent installs the CLI itself, learns the workflow, and runs the whole process. Manual install:

```bash
brew install ffmpeg            # or sudo apt install ffmpeg
git clone https://github.com/JuneYaooo/rea-video && cd rea-video
bash scripts/install_skill.sh  # installs the CLI and links the skill into ~/.claude, ~/.codex, ~/.agents
rea-video --help
```

Optional: connect a video model (Gemini or Doubao) by giving the agent the endpoint and key — it improves filmed/AI/3D verdict accuracy and writes a reverse-engineered prompt for every shot; it works without one too, and the agent reviews uncertain shots itself when it can see images. Automatic remakes (capsule-cinema) run a free trial first, and only call paid models after you confirm.

**Note:** the author states in the FAQ that rea-video is for learning a video's structure, rhythm, and techniques and remaking it with your own licensed assets — don't lift someone else's footage, music, or likeness directly, and follow platform rules and AI-content labeling requirements when publishing.

---

## Douyin copy

**标题：**爆款视频怎么拍的？它 5 天涨了 3600 星

**正文：**rea-video 是个 AI agent 技能，给它任意一条视频，它能逐镜拆出每镜是实拍、AI 生成还是代码做的，连字幕、剪辑节奏、配乐 BPM 都给你，再附一份复刻方案。10 月 29 日才建仓，5 天就冲到 3685 星。源码：github.com/JuneYaooo/rea-video

**话题标签：**#TopSkills每日推荐 #AI智能体 #开源工具 #视频逆向 #rea-video

## YouTube copy

**Title:** This Skill Reverse-Engineers Any Video Shot by Shot — 3,685 Stars in 5 Days

**Description:** rea-video is an agent skill for Claude Code and Codex. Hand it any video and it tells you shot by shot what was filmed, AI-generated or built in code — captions, cuts, audio and all — then hands you a plan to remake it. Launched Oct 29, 2026, it jumped from 24 to 3,685 GitHub stars in 5 days. Source: https://github.com/JuneYaooo/rea-video

**Tags:** #TopSkillsDaily #AIAgents #OpenSource #VideoAnalysis #ClaudeCode

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-08) and keep growing — check the repository page for live numbers.*
