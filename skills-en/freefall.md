# Ep. 60 · Freefall (2026-12-22)

**Repository:** https://github.com/walidboulanouar/freefall
**Category:** Other
**Date:** 2026-12-22

**Summary:** Talk, it clicks — an open-source voice and screen agent that works with any model and starts clicking and typing on your computer while you are still speaking, billed as the #1 open-source alternative to OpenAI Skydive.

## Why this pick

- **New and hot:** GitHub API measured 2026-12-22: created 2026-12-15, already **38,543 stars** and 6,494 forks — 38K stars in a week; the Skill Tastemakers daily (2026-12-20) counted **+24,484 stars in one week**, the fastest gainer among skill repos. v0.3.0 shipped 2026-12-17 for Mac, Windows and Linux (Windows/Linux in preview).
- **Sharp positioning:** in the README's words, "The #1 open-source alternative to OpenAI Skydive. Talk, it clicks." No model lock-in: OpenAI, Anthropic, Gemini, OpenRouter, local Ollama, or your signed-in ChatGPT plan via the Codex CLI with no API key.
- **Eyes and hands for other agents:** a built-in MCP server lets Claude Code, Codex and Cursor watch its screen, start tasks and send commands — a desktop agent that is also an execution layer for other agents.

## What it does

Freefall streams your screen and your voice continuously and starts acting while you are still talking; quick judgments (is this speech for me, is the step done, is this action risky) go to a fast decision model so the big model only plans.

- **Four modes:** Dry-run (plans and points, never clicks), Background (works inside another app while your pointer stays put), Drive (takes over), Guide (explains, points and draws, never acts).
- **Any model:** one `vendor:model` string picks the planner; no vendor SDKs, every adapter is a thin HTTP client. On first launch it picks the best model from the public benchmark that passed every safety check.
- **Why it feels fast:** only changed screen frames are sent (downscaled, timestamped); the planner writes one command per line (click / type / press / drag / scroll) and each line runs the moment it is complete; instant commands like "scroll down" skip the model entirely, measured at about 23 ms p50 in the README's offline M1 Pro benchmark.
- **Safety gate:** every command passes a safety gate; it asks before sending, deleting, paying or entering a password; Esc twice stops everything and touching the mouse or keyboard pauses it (except in Background mode). The CLI stays dry-run by default.
- **Privacy options:** voice can stay on your machine (local Whisper); Live mode has a Private mode that captures one app only; no telemetry. Note: with a cloud model, your whole screen and voice go to the provider you picked while it runs — the README spells this out; pick a local model if nothing should leave the machine.
- **Live mode (preview):** one realtime multimodal model hears you continuously, watches the screen and acts through tools while you talk (Gemini Live by default, OpenAI Realtime optional).
- **MCP server:** `freefall mcp` lets Claude Code, Codex and Cursor observe the screen, start tasks and send commands, all through the same safety gate.

## Use cases

1. **Repetitive clicking and forms:** hold Ctrl+Space, say "search for Jev in the browser", and it finds the field, types and submits.
2. **Learning an unfamiliar app:** Guide mode points and explains without clicking.
3. **Delegating while you work:** Background mode tidies files or looks things up in another app without moving your pointer.
4. **Eyes and hands for a coding agent:** Claude Code watches the real screen over MCP and verifies UI changes actually took effect.
5. **Try before you trust:** Dry-run plans every step on your real screen and shows the landing spots before you switch to Drive.

## Architecture

The README carries an architecture image (assets/freefall-feature-how-it-works.png) and a Mermaid flowchart. In the repo's own structure:

```
Screen stream (changed frames) ──▶ Planner model (one command per line) ──▶ Safety gate ──▶ Executor (mouse/keyboard) ──▶ Your computer
Voice (partial transcripts)    ──▶ Decision model (for me? done? risky?) ──▶ Safety gate
Fresh frames flow back; Esc twice stops everything, mouse/keyboard pauses
```

- **Clients:** native macOS menu-bar app (Swift, macOS 14+ on Apple silicon); Windows MSI and Linux AppImage in preview.
- **Brain:** a Python service (`freefall serve`, local WebSocket) running the planner, decision model, safety gate and task list; the app starts it automatically.
- **Decision layer:** OpenAI Decisions, structured output from any provider, TypeSafe, or offline heuristics.
- **Observability:** every action logs six clocks (observation, transport, inference, dispatch, app response, feedback) to local JSONL; `freefall replay` prints the table, `freefall bench` measures latency.

## Install / usage

- Mac: download the DMG from the repo's Releases (macOS 14+, Apple silicon; Intel Macs not supported). The app is not signed with an Apple Developer ID yet, so the first open needs "Open Anyway" under System Settings > Privacy & Security.
- Windows / Linux: an MSI (unsigned) and an AppImage on the Releases page, both preview.
- First launch: a no-model, no-permission demo dry run first, then Screen Recording, Accessibility and Microphone permissions, then pick a model and paste its key (saved in your login Keychain); no key yet — pick Demo (scripted) or Local (Ollama on this Mac).
- Daily use: hold Ctrl+Space and talk, release to run; or click the menu-bar icon and type. Source builds and CLI usage are in the repo README.

## Data sources

- GitHub API measured 2026-12-22: walidboulanouar/freefall 38,543 stars, 6,494 forks, MIT, created 2026-12-15, latest push 2026-12-21.
- Skill Tastemakers daily (2026-12-20): 35,777 stars, +24,484 in one week, fastest gainer among skill repos; v0.3.0 shipped that week.
- GitHub README read 2026-12-22: four modes, any-model support, MCP server, safety gate, ~23 ms instant-command benchmark, install and permissions.

## Douyin copy
- 标题：说话它就点，7天3.8万星
- 正文：Freefall 是开源语音屏幕 agent：按住快捷键说话，它看屏幕自己点击打字，你话没说完它已开工。任意模型都能驱动，还能给 Claude Code 当眼睛和手。12月15日建仓，一周38,543星。源码在 walidboulanouar/freefall。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #电脑自动化
- 发布由用户手动操作。

## YouTube copy
- Title: Talk, It Clicks: 38K Stars in 7 Days
- Description: Freefall is an open-source voice and screen agent: hold a shortcut, talk, and it clicks and types on your desktop while you are still speaking — with any model, plus an MCP server so Claude Code can use it as eyes and hands. Created Dec 15, already 38,543 stars. Source: walidboulanouar/freefall.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ComputerUse

## Video & publishing

- X: https://x.com/ITopSkills/status/2135188962272477493
- Douyin: published manually
- YouTube: https://www.youtube.com/watch?v=R-qyZgIslDI by the author (video files are not distributed with this repo)

*This page is the original 2026-12-22 daily report; star counts were measured on the recommendation date (2026-12-22) and keep growing — see the repository for live numbers. Ep. 60: 60 straight days since Oct 24.*
