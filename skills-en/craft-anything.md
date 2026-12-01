# Ep. 39 · craft-anything (2026-12-01)

**Repository:** https://github.com/storytold/craft-anything
**Category:** Coding & Productivity
**Date:** 2026-12-01

**Summary:** A pure-Rust open-source engine for understanding any piece of software and having AI rebuild it: point at any website, app or game, say what you want in one sentence, and it first takes the original apart with real evidence, then has a coding agent rebuild it from scratch, comparing and refining item by item until it matches.

## Why this pick

- **About 44K stars gained in November, #3 for the month:** Analytics Vidhya's "Top 10 Trending GitHub Repositories of November 2026" ranked it #3, calling it one of the month's biggest breakouts, with about 44,000 new stars in November.
- **46,345 stars, created just 1 month ago:** measured on the GitHub repo page (2026-12-01 00:56 UTC): **46,345 stars, 9,139 forks**; created 2026-10-31, 2,476 commits, 10 releases — from 0 to 46K stars in a month, the strongest breakout of a new repo in this series so far.
- **More than a skill — a "reverse-engineer + rebuild" engine for agents:** 320 tools, each both a CLI subcommand and an MCP tool, so any agent can drive the same engine directly; Claude Code is supported first, while Codex, GitHub Copilot, Grok Build, Kimi Code and others connect via the ACP protocol.
- **The clean room mechanism has limits, stated honestly:** the default "clean room" mode does not read the original's code, files or page source — only what a visitor can see; Deep mode uses all tools, and explicitly does not bypass DRM, logins or anti-cheat; agents are told not to copy logos, images or text (unless you own them or have permission).
- **The team's 17th Craft app:** publisher ArtCraft already has 16 creative apps including PhotoCraft, VectorCraft and FilmCraft; craft-anything is the one that "understands software, then rebuilds it".

## What it does

craft-anything solves this problem: to clone a website, redo a game's gameplay, or understand software with no source code, you used to either dig through code by hand or let an agent guess from memory. It turns "taking apart" and "rebuilding" into one pipeline with evidence and checks.

- **The core idea in one sentence:** "See how any website, app or game works, then have AI build your own version."
- **Four-step workflow (Study → Build → Check → Ready):** ① Study: take the original apart with real inspection tools — pages at each width, code, files, how it runs; ② Build: a coding agent builds a new project from scratch in the language, framework or engine you specify; ③ Check: compare the result against the original item by item (web pages compared page by page at three screen widths, games run their built-in self-tests, apps run for real), list what is still different, and refine item by item; ④ Ready: open, play or preview the result, or keep giving feedback and refine another round.
- **320 tools, CLI and MCP from the same source:** 300 tools inside the engine, the rest from the AI and install layers; every tool is both a CLI subcommand and an MCP tool, so an agent can run a full rebuild without opening the app (`craft-anything-cli rebuild https://example.com "Recreate this website"`); results return as evidence records with confidence, coverage and limitations, with big results summarized first and paged in detail (`core_evidence_browse`).
- **Clean room (default) vs Deep:** in clean room mode it does not look inside the original — only what you provide as images, the visitor's view of the website (screenshots, visible text, measured layout, colors, fonts, spacing, opened menus), and app windows you photograph when you allow it; tools that try to look inside are refused with a hint on how to enable Deep mode. Deep mode uses all tools: built-in decoders, disassemblers and decompilers (plus Ghidra support), reading program code and files, reading website JavaScript and observing the startup page. The README states clearly: Clean room is a rule about "what is provided and what is refused", not an OS-level sandbox.
- **Two ways to use it:** Simple (default) — "What do you want to make?" Pick website / app / game, paste an address, say one sentence, press Start; the project page shows the four-step progress, what the agent is doing, question and approval cards, similarity and remaining steps; "Just look inside" only takes things apart without rebuilding. Advanced — the full workbench: all tools (Ctrl/Cmd+K), functions, strings, pseudo-C code, disassembly, hex, call graphs, evidence, unknowns, tasks, logs and the agent console. Both modes drive the same engine.
- **Agent access surface:** Claude Code first — it runs the unmodified `claude` program on your machine with your own login, and craft-anything never touches your account; the Codex adapter exists but has not yet been verified on a real install; GitHub Copilot connects via ACP using the installed Copilot CLI; Grok Build via ACP using the installed `grok` program; Kimi Code CLI via ACP (not yet run for real); other ACP-speaking agents (Gemini CLI, Qwen Code, opencode, goose, Hermes, Maki, Devin) can switch backends, of which Maki and Devin have been run for real.
- **What works now (early alpha, per the README itself):** the desktop app (Simple and Advanced), CLI and MCP server; the full Study → Build → Check → Ready flow for websites / apps / games (with Claude Code as the builder); three-screen-width checks for websites; game rebuilds in Unity, Unreal and Godot; Deep mode with Ghidra; image and 3D model generation (optional, needs your own fal.ai key); plugins (MCP servers, WASM components built in with the `wasm-plugins` option).
- **Project file structure:** new projects go into `Documents/Craft Anything` by default; each project folder contains `craft.json` (request, goal, status and history), `capture/` (things recorded from the target), `app/` (the generated project), `checks/` (each comparison against the original), `investigation.cany/` (evidence) and `inbox/` (pending questions).
- **Safety and responsibility (key points from the README):** only use it on software you own or are permitted to inspect; never bypass DRM, logins or anti-cheat; installing dependencies executes code (npm runs each package's install scripts by default), unseen command types ask you first, and "always allow" is only for projects you trust.

## Typical use cases

1. **Clone a website:** paste a URL and say "Recreate this website" — the agent rebuilds its own version following the layout, styles and behavior, comparing and refining page by page at three screen widths.
2. **Redo a game's gameplay:** "Rebuild this game's gameplay in Rust", rebuilt in Unity, Unreal or Godot, checked against the game's own self-tests for how close it is.
3. **Understand software with no source code:** when you only want to look, not change, use "Just look inside" — functions, pseudo-C, call graphs and the evidence ledger, all at once.
4. **Iterate on an existing project:** tell an existing project "make the header blue" or "add a contact form", and keep editing in place (`--continue-in` / `--existing edit`).
5. **Let agents do batch work:** run the whole rebuild pipeline from the CLI / MCP without opening the app, or plug the 320 tools into your own agent workflow.

## Architecture

The README contains no standalone architecture diagram file; the architecture below is transcribed from the README's own four-step workflow and three-layer tool structure, with no fabricated image links. The README includes real app screenshots (the Make selection screen, a website project's check page, a finished Snake game Ready page, the Advanced workbench); the case cards restate their text content.

```
One-sentence request from you (goal + what you want)
        │
        ▼
┌──────────────────────────────────────────────────────┐
│  Desktop app (Simple / Advanced) · CLI · MCP server  │
│  One engine, three entry points                      │
└──────────────┬───────────────────────────────────────┘
               ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ 1 Study  │───▶│ 2 Build  │───▶│ 3 Check  │───▶│ 4 Ready  │
│ Real     │    │ Coding   │    │ Three    │    │ Open /   │
│ inspection│   │ agent    │    │ screen   │    │ play /   │
│ tools    │    │ rebuilds │    │ widths,  │    │ keep     │
│ take it  │    │ from     │    │ page by  │    │ refining │
│ apart    │    │ scratch  │    │ page     │    │          │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
        ▲              │               │               │
        └──────────────┴── Evidence records (confidence / coverage / limits)──┘
                       Evidence ledger: investigation.cany
```

- **Three layers:** the first is the "entry layer" (desktop app Simple/Advanced, CLI `craft-anything-cli`, MCP server — all three drive the same engine; plus a WebAssembly browser viewer); the second is the "engine layer" (a pure-Rust reverse-engineering engine: 320 tools covering native programs, .NET, Java, Android, Apple, Electron/JavaScript, websites, firmware, packet capture, databases and game files; built-in decoders, disassemblers and decompilers, with Ghidra in Deep mode); the third is the "builder layer" (coding agents already logged in on your machine: Claude Code first, Codex, Copilot, Grok Build, Kimi Code and others via ACP).
- **Key invariants:** every conclusion carries evidence (confidence, coverage, limitation notes), big results are summarized first and paged after; Clean room refuses inward-looking tools by default; unseen command types ask the user first; rebuilding only recreates layout, styles and behavior — never logos, images or text (unless owned or authorized).
- **Trust boundary:** Clean room is not an OS sandbox — the agent still acts with your identity, and what it can read, write and run depends on its own permissions; installing dependencies executes code, and npm runs install scripts by default; macOS downloads require signature and notarization checks (the README gives `spctl` / `codesign` self-check commands).
- **Ecosystem:** the Craft App Suite from the same ArtCraft team has 17 apps (PhotoCraft, VectorCraft, FilmCraft, LightCraft, PdfCraft, EffectCraft, DesignCraft, FigCraft, WordCraft, SoundCraft, DeckCraft, CADCraft, GridCraft, TextureCraft, MaterialCraft, Craft Anything, plus the community app SolidCraft).

## Install & usage

```bash
# Prerequisites: Rust 1.97 or newer (one dependency needs it; rustup update)
# Debian/Ubuntu desktop app also needs: build-essential libxkbcommon-dev
#   libxkbcommon-x11-0 libwayland-dev libx11-dev libxrandr-dev
#   libxi-dev libgl1-mesa-dev libgtk-3-dev

git clone https://github.com/storytold/craft-anything && cd craft-anything
cargo run --release -p craft-anything                # Desktop app
cargo install --path apps/craft-anything-cli         # CLI, installed as craft-anything-cli
craft-anything-cli doctor                            # Check install, coding agents and engine

# Rebuild directly from the command line (answer questions in the terminal):
craft-anything-cli rebuild https://example.com "Recreate this website"
craft-anything-cli rebuild - "A snake game in Rust" --rounds 1
craft-anything-cli rebuild https://example.com "Make the header blue" --continue-in "<project folder>"

# No build needed: the GitHub Releases page has prebuilt packages for Windows / macOS / Linux / FreeBSD /
# Web (WebAssembly); the macOS build is signed and notarized
```

- **Prerequisites:** building needs a coding agent already logged in on your machine (Claude Code first; `doctor` tells you what is missing); generating images and 3D models needs your own fal.ai key (optional).
- **Note:** currently early alpha — some agent backends are "built, not yet run for real" (the Codex adapter, Kimi Code CLI), and behavior checks and a few tools are still being finished; new projects go into `Documents/Craft Anything` by default, changeable in settings.

## Source & links

- Source repository: https://github.com/storytold/craft-anything
- Website: https://getartcraft.com/
- Publisher: ArtCraft Team (storytold)
- License: MIT or Apache-2.0 dual license (your choice; repo metadata lists Apache-2.0)
- Measured references: GitHub repo page https://github.com/storytold/craft-anything (2026-12-01 00:56 UTC: 46,345 stars, 9,139 forks; created 2026-10-31T14:50:00Z; 2,476 commits; 10 releases; 10 tags); November popularity: Analytics Vidhya "Top 10 Trending GitHub Repositories of November 2026" #3 (about 44,000 new stars in November); status: early alpha

## Douyin copy

- 标题：一个月涨 4.4 万星的复刻神器
- 正文：craft-anything 是纯 Rust 开源引擎：指着任意网站、App 或游戏说一句想要什么，它先用真凭实据拆解原作，再让 coding agent 从零重建一个，还会逐页比对、反复打磨直到像。建仓仅 1 个月就 46,345 星，源码在 storytold/craft-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: This Tool Rebuilds Any App From Scratch — 44K Stars in a Month
- Description: craft-anything is a pure-Rust open-source engine: point it at any website, app or game, say what you want — it studies the original with real evidence, then a coding agent rebuilds it from scratch and refines it until it matches. 46,345 stars in its first month. Source: storytold/craft-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2127574711013900780) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-12-01) and keep growing — check the repository page for live numbers.*
