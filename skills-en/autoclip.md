# Ep. 40 · AutoClip (2026-12-02)

**Repository:** https://github.com/zhouxiaoka/autoclip
**Category:** Other
**Date:** 2026-12-02

**Summary:** An open-source AI video clipping desktop tool: one link, one click, and it turns long videos — podcasts, interviews, courses — into ready-to-post short clips, with captions, covers and post copy included, for Douyin, Xiaohongshu, TikTok, Reels and YouTube Shorts. It runs locally with zero subscriptions, and ships an MCP server so an AI agent can clip videos for you directly.

## Why this pick

- **About 4,900 stars gained in the last 7 days:** findarepo's Agent Skills Directory (updated 2026-12-01, ranked by measured star velocity) lists it #4 by growth: ★ 20k (+4.9k / 7 days).
- **20,204 stars, 2,884 forks:** measured on the GitHub repo page (2026-12-02 00:56 UTC): **20,204 stars, 2,884 forks**; created 2025-07-08, 1,687 commits, 28 releases; v1.6 is the current major release.
- **More than a desktop tool — an agent skill:** the repo ships a `skills/` directory and agent plugins (`.claude-plugin`, `.codex-plugin`, `.agents/plugins`), plus the `autoclip-mcp` MCP server — one sentence in Claude Code, Cursor, Codex or OpenCode is enough to have an agent clip a video.
- **The open-source OpusClip alternative, local-first:** cutting and rendering run entirely on your machine, no uploads, no monthly fee; it can also run fully offline (Ollama / LM Studio + Whisper / SenseVoice), under the MIT license.
- **v1.6 just added new tricks:** AI Style Cloner — drop in a viral short and in about 60 seconds it clones the typography, palette and motion into a reusable local template pack; plus a 36-template studio, 6 live replay sources and OBS auto-capture.

## What it does

AutoClip solves this problem: long videos (podcasts, interviews, courses, gaming streams) are full of clips worth sharing, but cutting them into shorts by hand is slow and expensive, and SaaS tools like OpusClip charge monthly. It turns "find the highlights → track the speaker → reframe to vertical → burn in captions → generate covers and copy" into one local pipeline that agents can drive directly.

- **The core idea in one sentence:** "Turn any video, link, or live stream into ready-to-post clips."
- **Three ways in:** paste a video link (YouTube / Bilibili and more), drop a local video file, or use Live Replay with OBS, Twitch, YouTube, Kick, Discord or local recordings.
- **Finding highlights:** a large model reads the transcript and picks the best moments; a vision-capable model can help for gameplay or low-dialogue streams; game highlight detection supports standalone plays of 8s or more.
- **Smart reframing:** tracks the speaker and crops to vertical 9:16 for each platform; a 36-template studio (14 brand-variable flagships, 5 local ONNX 3-layer 3D depth templates, 2 GSAP motion flagships `kinetic_slam_pro` and `cinema_card_motion`) renders at 119 FPS on CPU.
- **AI Style Cloner (new in v1.6):** drop in any viral Short or Reel reference clip and it extracts typography, palette, motion and 3D depth into a reusable `.zip` template pack in about 60 seconds; preview on your own footage, tweak brand colors and scale live, save your Brand Kit, and share packs in one click.
- **Captions and covers:** burns in captions automatically (local Whisper / SenseVoice or cloud ASR), generates covers, titles and post copy; the UI and docs come in 20 languages (including Arabic RTL support).
- **Live replays:** a dedicated Live Replay tab supports 6 sources — OBS Studio, Twitch, YouTube, Kick, Discord and local recordings; connect OBS WebSocket (4455) to trim losslessly and auto-queue clips right after you end stream.
- **One-click repurposing:** unified playable clip cards let you switch target platforms in one click (TikTok, Shorts, Reels, YouTube, Douyin, Xiaohongshu, Bilibili) without losing previous exports.
- **Agent access surface:** MCP server (`uvx autoclip-mcp` or `pip install autoclip-mcp`), agent skill (`npx skills add zhouxiaoka/autoclip`), plugin marketplaces (Claude Code `/plugin marketplace add zhouxiaoka/autoclip`, Codex `codex plugin marketplace add zhouxiaoka/autoclip`); CLI: `autoclip produce talk.mp4 --srt talk.srt --platform tiktok --portrait-style podcast --json`, `autoclip outputs PROJECT_ID --export-kits`.
- **Local-first and private:** cutting and rendering run on your machine; cloud analysis only receives transcript text, vision models only get sampled frames, and only cloud ASR uploads audio; local LLMs + Whisper / SenseVoice keep everything offline; analytics and crash reports can be turned off in Settings.
- **Desktop app:** Tauri + React + FastAPI; prebuilt installers for macOS (Apple Silicon) and Windows 10/11 with Python and FFmpeg bundled; Docker / Web self-hosting is also supported (`docker compose up -d --build`, web UI at `http://localhost:3000`).

## Typical use cases

1. **Clip a podcast or interview into shorts:** a 1-hour-43-minute English interview becomes 10 post-ready clips in 7.5 minutes (measured data from the README).
2. **Slice a course lecture:** cut a 2–3 hour course recording into short videos by topic, with captions and covers, for Douyin / Bilibili.
3. **Gaming stream highlights:** connect OBS or a Twitch replay to auto-capture plays of 8 seconds or more into a vertical highlight reel.
4. **One-click live replay clips:** the stream ends, clips are trimmed and queued automatically, and finished clips are ready the next day.
5. **Let an agent batch-clip:** say "cut this podcast into 5 Douyin clips" in Claude Code and the agent runs the whole pipeline over MCP without opening the app.

## Architecture

The README contains no standalone architecture diagram file; the architecture below is transcribed from the README's own tech stack and three entry points, with no fabricated image links. The README includes real app screenshots (the Home screen's Link / File / Live Replay tabs, inline OBS WebSocket settings, Twitch replay import, the finished clip page) and 16+ real rendered clips (a Bill Gates interview, an AI Experts Debate, a Tony Robbins podcast, and more, each with a link to the source); the case cards use its Benchmark measurements.

```
Input: video link / local file / live replay (OBS / Twitch / YouTube / Kick / Discord)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Entry layer (three ways into the same backend)               │
│ Desktop app (Tauri + React) · CLI / MCP server · Docker / Web│
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ 1 Trans- │───▶│ 2 Pick   │───▶│ 3 Re-    │───▶│ 4 Render │
│ cribe    │    │ high-    │    │ frame    │    │ FFmpeg   │
│ Whisper /│    │ lights:  │    │ Track    │    │ burn     │
│ SenseVoice│   │ LLM reads│    │ speaker, │    │ captions,│
│ or cloud │    │ transcript│   │ vertical │    │ covers & │
│ ASR      │    │          │    │ crop,    │    │ copy     │
│          │    │          │    │ templates│    │          │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
        ▲              │               │               │
        └──────────────┴── Local models (Ollama / LM Studio)──┘
                       or cloud models with your own API key
```

- **Three layers:** the first is the "entry layer" (desktop app, CLI / MCP server, Docker / Web — all three drive the same backend); the second is the "pipeline layer" (transcribe → pick highlights → reframe → render, four steps); the third is the "model layer" (local Ollama / LM Studio + Whisper / SenseVoice can run fully offline, or bring your own key for cloud models and cloud ASR).
- **Tech stack (per the README):** FastAPI, React, Tauri, FFmpeg, yt-dlp, Whisper, FunASR.
- **Key invariants:** cutting and rendering always run on your machine; the cloud only receives transcript text and sampled frames (except cloud ASR); no subscriptions, no paywall, MIT license.
- **Trust boundary:** cloud analysis, transcription and AI covers use your own API keys at provider rates (local cover layout is free by default); direct publishing uses your own Bilibili or Upload-Post account.
- **Popularity chart:** the README embeds a star-history growth curve (verified direct image link): https://api.star-history.com/svg?repos=zhouxiaoka/autoclip&type=Date

## Install & usage

```bash
# Desktop app (easiest): download the installer from the GitHub Releases page
#   aarch64.dmg for Apple Silicon macOS, x64-setup.exe for Windows 10/11 x64
#   Python and FFmpeg are bundled; on first launch of an unsigned build, macOS needs
#   xattr -dr com.apple.quarantine "/Applications/AutoClip Desktop.app"

# AI agents / CLI / MCP (Claude Code, Cursor, Codex, OpenCode):
uvx autoclip-mcp
pip install autoclip-mcp
npx skills add zhouxiaoka/autoclip
autoclip --version
autoclip produce talk.mp4 --srt talk.srt --platform tiktok --portrait-style podcast --json
autoclip outputs PROJECT_ID --export-kits

# Claude Code plugin:
#   /plugin marketplace add zhouxiaoka/autoclip, then install the autoclip plugin
# Codex plugin:
#   codex plugin marketplace add zhouxiaoka/autoclip
#   codex plugin add autoclip@autoclip

# Self-hosted / Linux / Intel Mac (Docker):
git clone https://github.com/zhouxiaoka/autoclip.git
cd autoclip
cp env.example .env
mkdir -p data logs uploads
docker compose up -d --build
# Web UI at http://localhost:3000, API docs at http://localhost:8000/docs
```

- **Prerequisites:** CLI / MCP needs Python 3.10+ (3.11 recommended) and FFmpeg; the desktop app is bundled and needs nothing extra.
- **How to use:** open the app → in Settings pick a cloud provider (or start Ollama / LM Studio), test the connection and save (or click the built-in example to try with no API key) → paste a video link, drop a file, or switch to Live Replay to connect OBS / import a stream recording → pick your platforms → click Generate.
- **Note:** the author maintains it solo — the README says to expect async replies with no 1-on-1 setup support; platforms have length limits (YouTube long-form needs ≥180s; use Shorts, TikTok or Bilibili for shorter clips).

## Source & links

- Source repository: https://github.com/zhouxiaoka/autoclip
- Website: https://zhouxiaoka.github.io/autoclip/
- Docs: https://docs.autoclip.tv
- Publisher: zhouxiaoka (solo maintained, per the README)
- License: MIT
- Measured references: GitHub repo page https://github.com/zhouxiaoka/autoclip (2026-12-02 00:56 UTC: 20,204 stars, 2,884 forks; created 2025-07-08T04:51:15Z; 1,687 commits; 28 releases; 35 tags); last-7-day popularity: findarepo Agent Skills Directory (updated 2026-12-01): ★ 20k (+4.9k / 7 days), #4 by growth; status: v1.6 latest, actively maintained

## Douyin copy

- 标题：一周涨 4900 星的剪片神器
- 正文：AutoClip 是开源 AI 视频剪辑工具：把播客、访谈、课程等长视频自动剪成短视频，字幕、封面、发布文案一次给齐，还能让 Claude Code 直接帮你剪。近 7 天涨了约 4,900 星，源码在 zhouxiaoka/autoclip。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频剪辑
- 发布由用户手动操作。

## YouTube copy

- Title: This Free Tool Turns Long Videos Into Viral Clips — 4.9K Stars in a Week
- Description: AutoClip is an open-source AI video clipper: it turns podcasts, interviews and courses into ready-to-post short clips — captions, covers and post copy included — and your coding agent can drive it through MCP. 20,204 stars and ~4,900 gained in the last 7 days. Source: zhouxiaoka/autoclip.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2127938645914988826) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-02; star counts and other popularity data are measured on the recommendation date (2026-12-02) and keep growing — check the repository page for live numbers.*
