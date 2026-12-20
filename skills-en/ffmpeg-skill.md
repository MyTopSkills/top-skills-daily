# Ep. 58 · ffmpeg-skill (2026-12-20)

**Repository:** https://github.com/kajisho5/ffmpeg-skill
**Category:** Other
**Date:** 2026-12-20

**Summary:** Why do AI edits keep failing? ffmpeg-skill gives your coding agent a local video editor: 41 FFmpeg tools for cutting, captions, loudness and platform exports — then it probes its own output to verify. No cloud, no API keys.

## Why this pick

- **New:** **v4.40.43 shipped on 2026-12-19** (yesterday); the project iterates fast, with several 4.40.x releases across Dec 18–19.
- **Hot:** GitHub API measured 2026-12-20: **17,914 stars**, 1,362 forks; whatstrending.ai snapshot (2026-12-19): 17,704 stars, **+1,717 stars in one week** (2026-12-12 → 12-19, 245/day), +9,682 in 30 days — the #5 gainer among skill repos that week (the top four were already featured here).
- **A universal pain point:** ask an agent to write FFmpeg commands and it guesses — frame rates, codecs the container can't hold, re-encoding what only needed a stream copy — then reports "done" without opening the result. ffmpeg-skill removes the guessing: probe the real file first, typed tools only, verify the output after.

## What it does

A local video-editing skill for Claude Code, Cursor, Codex and any agent that reads SKILL.md or speaks MCP. The README's own words: "Give your coding agent a video editor."

- **41 tools, 12 core and stable:** cut, join, silence removal, fit to duration/aspect, captions and karaoke, overlays and motion graphics, HDR to SDR and LUTs, audio clean-up, sync with drift correction, multicam, loudness, delivery checks, whole-edit rendering, batch folders. The 12 core tools (render, look, caption, export, check, fit, cut, audio, loudness, graphics, silence, probe) keep their names, arguments and outputs until 5.0; the other 29 are beta.
- **Fixed workflow:** probe (measure duration/fps/resolution/color/audio first) → edit (lossless stream copy where possible) → check → verify (probe the written file; look at a contact sheet when the picture changed). Inputs are never overwritten; replacing an output needs explicit `--overwrite`.
- **No raw commands:** the agent passes typed named options (e.g. `--aspect 9:16`); no filter graphs, `-vf` strings or arbitrary FFmpeg flags are accepted, and nothing runs through a shell.
- **Machine-readable contract + MCP:** `contract --json` describes all 41 tools (input/output schemas, required FFmpeg components, verification); the MCP tool list is derived from that contract, advertising the core 12 by default (`FFMPEG_SKILL_MCP_FULL=1` lists all 41).
- **Platform delivery templates:** tiktok, reels, shorts, youtube, x, linkedin, facebook, podcast, audiogram — captions clear of each app's UI, -14 LUFS, automatic `check` on the written file; `--template all` renders seven platform versions from one master.
- **Local first:** no cloud, no API keys, Python standard library only; optional local transcription (Parakeet/whisper) for captions, audio never uploaded.

## Use cases

1. **Interview to vertical short:** the README example — "Take interview.mp4, keep 0:45–1:20 and 5:00–5:25, and make it a 60-second Reel." The agent runs probe, cut, fit 9:16, export reels, check and look, then reports "final.mp4: 60.00 s, 1080×1920, 30 fps, AAC stereo".
2. **Talking-head jump cuts:** silence removal with sentence-boundary breathing room and filler-word cuts (with a local transcription engine).
3. **One master, every platform:** `render.py talk.mp4 --template all` — seven sizes, safe zones and loudness in one pass.
4. **Podcast audiogram:** waveform plus captions as a vertical video.
5. **Two-camera talk:** sync, slides beside the speaker, cut into a captioned short.

## Architecture

The README has no standalone architecture image (the top shows the logo, an OG card, four demo GIFs and a showcase still, plus a linked references/architecture.md); here it is from the repo text.

```
Your footage (local files, never uploaded)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Judgment layer (SKILL.md)                                    │
│ Probe the real file → pick a tool → typed options only       │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Execution layer (41 Python tools + local ffmpeg/ffprobe)     │
│ cut / fit / caption / loudness / export / render …           │
│ Lossless where possible; inputs never overwritten            │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Verification layer (check + look + output probe)             │
│ Duration/size/loudness vs spec; contact sheet when changed   │
│ contract --json describes every tool; MCP derives from it    │
└──────────────────────────────────────────────────────────────┘
```

- **Core mechanism:** SPEC (Self-Producing Execution Contract) — each tool's input schema is derived at run time from its own argparse parser, so CLI, contract and MCP can never drift; CI fails the build if they do.
- **Two entry points:** agents with a shell run the scripts directly; clients without one use the MCP server (`npx -y ffmpeg-skill mcp`).

## Install

```bash
npx ffmpeg-skill setup
```

- One command installs the skill for every agent it finds (Claude Code / Cursor / Codex), installs FFmpeg if missing, and ends with `doctor`. Single agent: `npx ffmpeg-skill` (Claude Code; add `--cursor`, `--codex` or `--all`).
- Claude Code plugin: `/plugin install ffmpeg-skill --marketplace kajisho5/ffmpeg-skill`; no-shell clients: `npx -y ffmpeg-skill mcp`.
- Requirements: **FFmpeg 6.1+, Python 3.10+** (standard library), Node 16+ for the installer; caption transcription needs a local speech engine (e.g. `pip install faster-whisper`).

## Source and links

- GitHub API measured 2026-12-20: kajisho5/ffmpeg-skill 17,914 stars, 1,362 forks, MIT; v4.40.43 released 2026-12-19.
- whatstrending.ai (2026-12-19 snapshot): 17,704 stars, 2026-12-12 → 12-19 +1,717 stars (245/day), +9,682 in 30 days.
- GitHub README read directly (2026-12-20): 41 tools / 12 core, workflow, contract/MCP, platform templates, example prompt, FFmpeg 6.1+ / Python 3.10+ requirements.

## Douyin copy
- 标题：AI剪视频，为啥总翻车？
- 正文：ffmpeg-skill 给编码 agent 装了个本地视频编辑器：41 个 FFmpeg 工具，剪切、字幕、响度、各平台尺寸全包，剪完自己探查成片验证。无云、无 API key，17,914 星，一周涨 1,717 星。源码在 kajisho5/ffmpeg-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频剪辑
- 发布由用户手动操作。

## YouTube copy
- Title: Why Do AI Edits Keep Failing?
- Description: ffmpeg-skill by kajisho5 gives your coding agent a local video editor: 41 FFmpeg tools for cutting, captions, loudness and platform exports — then it probes its own output to verify. No cloud, no API keys. 17,914 stars, +1,717 in a week. Source: kajisho5/ffmpeg-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing

## Video and posts

- X: https://x.com/ITopSkills/status/2134458760097890438
- Douyin: published manually by the author (video files are not distributed with this repo)
- YouTube: https://www.youtube.com/watch?v=L5TV-wKL9j4

*This page is from the 2026-12-20 daily report; star counts were measured on the recommendation date (2026-12-20) and keep growing — see the repository for live numbers.*
