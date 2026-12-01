# Ep. 32 · T3 Code (2026-11-24)

**Repository:** https://github.com/pingdotgg/t3code
**Category:** Coding & Productivity
**Date:** 2026-11-24

**Summary:** An open-source console for coding agents — Claude Code, Codex, Cursor, OpenCode and other agents installed on your machine, all managed from one interface: start a thread at your desk, approve the next step from your phone.

## Why this pick

- **74K stars and accelerating:** measured on the GitHub repo page (2026-11-24 00:56 UTC): **74,732 stars, 12,414 forks**, MIT license; created 2026-02-08, 13,353 commits, 869 releases.
- **Top 3 fastest-growing in November:** RepoTrending, measured 2026-11-23: **+2,049 stars that day (daily rank #2)**, **+41,932 stars in 30 days** (2026-10-24 to 11-23); gittrend.io November rank #3 (monthly +36.1k stars). For reference: 51,402 stars on Nov 8 → 61,728 on Nov 16 → 66,397 on Nov 20 → 71,590 on Nov 23 → 74,732 on Nov 24, roughly +23,000 stars in half a month.
- **A new angle:** past episodes were mostly SKILL.md methodologies or single-purpose skills; T3 Code is a "control plane" — it does not write code for you, it manages the agents you already have installed, and lets you control them from your phone; it fills the "how do you manage your agents" gap in the agent ecosystem.
- **Honest note:** per task rule 6, this pick is one of the fastest-growing agent-ecosystem projects of the last month, not a brand-new release — the repo was created in February 2026 and is in a fast 0.1.x iteration phase (latest stable v0.1.10 on Nov 19, plus nightly builds); the heat comes from sustained acceleration in November (2,000+ stars in a single day), not a one-day spike.
- **The most open of its kind:** unlike Orca (fleet-style parallelism, leaning paid/cloud), T3 Code is free MIT, does not resell tokens, and uses subscriptions you already have; unlike each vendor's official desktop app (single vendor), it spans vendors and serves desktop, web and mobile from one server.

## What it does

T3 Code solves this problem: the more agents you install, the more windows and logins you juggle — Claude Code, Codex, Cursor each in their own window, and the moment you leave your desk you lose access. T3 Code adds a unified control plane in front of them. README: "T3 Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone."

- **Your subscriptions, no token resale:** the first line of the README's "What you get" is "Your subscriptions. T3 Code does not resell tokens. It drives the agents you are already signed in to." Install and log in to the agents on your machine first (e.g. `claude auth login`, `codex login`), and T3 Code takes over from there.
- **Every agent in one place:** supports Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any ACP agent; **you can switch models mid-thread**, and let Claude hand a task to Codex ("Change models in the middle of a thread. Let Claude hand a task to Codex.").
- **Desktop, web and mobile see the same screen:** one server, and all clients see the same threads; iOS and Android apps exist, plus a web client (app.t3.codes) and an Electron desktop app. The phone is only a remote control — the work still runs on your computer, which must stay powered on.
- **Remote-ready:** run agents on any machine and connect over the local network, Tailscale, or the built-in T3 Connect; T3 Connect is currently free, with up to 3 machines running T3 Code per account (phones and browsers do not count), and `t3 up` lets you choose T3 Connect, LAN, or both.
- **Git built in:** each thread can work in its own worktree; viewing diffs, committing, pushing and opening PRs are one click each.
- **Speed is a feature:** the README says performance is itself a feature, that it is measured in practice, and that dropped frames are treated as bugs.
- **Open:** MIT license, README: "If you don't like something, fork it." The repo ships with `.agents/skills` and a `skills/t3-workflows` directory, and also provides an agent skill.
- **Four permission modes:** each thread or project can choose Supervised, Auto-accept edits, Auto, or Full access (the initial default), so you can tighten control per thread when approving commands from your phone.
- **MCP for outside connections:** the docs list "Connect outside agents over MCP", so external agents can be connected in.

## Typical use cases

1. **Keep editing code while you're out:** start a thread at your desk and have Claude Code refactor a module; on the subway, open the phone app, see it wants to delete a file — approve or reject with one tap, no need to wait until you're home.
2. **Hand a task across agents:** Claude writes the implementation first, then decides a section deserves a second look from another model — hand the task to Codex inside the same thread, without copying and pasting context.
3. **Run multiple agents in parallel without collisions:** three threads each in their own Git worktree, running frontend, backend and tests separately; diffs stay separate, nothing pollutes anything else, and one click commits, pushes and opens a PR.
4. **Use your home computer as a server:** run `t3 up` on it, travel with only a phone or a thin laptop, and connect back home via T3 Connect or Tailscale — the agents keep working.
5. **Set rules for your agents:** everyday threads run in Supervised mode so every step is reviewed first; trusted formatting and test-running threads go to Auto-accept edits to save repeated confirmations.

## Architecture

The README contains no embedded architecture or flow diagram (measured 2026-11-24); the architecture below is transcribed from the repo's `docs/internals/01_architecture.md` (measured 2026-11-24 00:57 UTC), with no fabricated image links. The README top has a promotional image contrasting the desktop and mobile clients (link in the Source & links section), which shows the product's form.

- **Core principle: execution stays in the environment that owns the workspace.** Web, desktop and mobile clients control it through authenticated RPC; a remote client must never substitute its own filesystem, provider credentials or machine state for the environment's. The desktop app also bundles a server, but its renderer follows the same boundary.
- **Four layers of responsibility (from the architecture doc's "Ownership boundaries"):**
  - **Server (`apps/server`):** owns provider processes, terminals, Git, checkpoints, persistent state and project files.
  - **Client runtime (`packages/client-runtime`):** shared connection management and domain state across web, desktop and mobile, so reconnection and multi-environment behavior do not diverge.
  - **Contracts (`packages/contracts`):** an independently versioned, typed line boundary between client and server; subscriptions only send the state the client needs; socket authentication does not authorize every method on top of it.
  - **Providers (`packages/provider-*`):** each provider's protocol and quirks hide behind adapters; the orchestration layer and clients only read capabilities, never provider names.
- **Persistent intent and side effects:** orchestration state is decided by events; the orchestrator serializes commands and decides events but performs no I/O; the EventSink commits the event, the persisted projection, the command receipt and outbox side effects in a single database transaction, then notifies subscribers; an effect worker executes side effects after commit and feeds results back as commands. A command receipt only means "intent committed", not that the provider or subsequent work has finished.
- **Checkpoints:** workspace snapshots use hidden Git refs and add no commits to user branches; rolling back a checkpoint is refused first if the provider cannot roll back the conversation, before the filesystem is touched.
- **Desktop process isolation:** native modules are not loaded on the Electron main process startup path; native capabilities that might crash or hang (accessibility, window capture, etc.) run in isolated child processes or workers with deadlines.

```
Phone / Web / Desktop (same screen on all three)
        │  Authenticated RPC (typed Contracts boundary)
        ▼
Server (apps/server): provider processes / terminals / Git / checkpoints / persistent state
        │
        ├─▶ Provider adapters: Claude Code / Codex / Cursor / OpenCode / …
        │   (the orchestration layer only reads capabilities, not provider names)
        │
        ├─▶ Orchestrator: serializes commands → decides events (no I/O)
        │        → EventSink commits event + projection + receipt + outbox in one transaction
        │        → effect worker executes side effects afterwards, results feed back as commands
        │
        └─▶ Checkpoints: hidden Git ref snapshots, no pollution of user branches
```

## Install & usage

```bash
# Desktop (macOS)
brew install --cask t3-code

# Windows
winget install T3Tools.T3Code
# or scoop install extras/t3code

# Command line (installs the t3 command; running t3 starts the server and opens the web client)
curl -fsSL https://t3.codes/install.sh | sh

# Windows PowerShell
irm https://t3.codes/install.ps1 | iex

# Try once without installing
npx t3@latest

# Phone: search "T3 Code" in the App Store / Google Play, then connect to your computer following the remote access docs
```

- **Prerequisites:** install and log in to at least one agent on your machine first, e.g. install Claude Code then run `claude auth login`, or install the Codex CLI then run `codex login`; T3 Code itself provides no models or tokens.
- **Remote connection:** run `t3 up` on your computer and choose T3 Connect (currently free, up to 3 machines per account), LAN or Tailscale as prompted; the phone app connects via a pairing link or T3 Connect, and the computer must stay powered on.
- **Permission modes:** each thread or project picks Supervised / Auto-accept edits / Auto / Full access (the initial default); Supervised is recommended when approving commands from your phone.
- **Note:** still in the fast 0.1.x iteration phase — CLI arguments and provider support change quickly; iOS is currently TestFlight invite-only.

## Source & links

- Source repository: https://github.com/pingdotgg/t3code
- Website: https://t3.codes
- Web client: https://app.t3.codes
- Architecture doc: https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md
- Author: pingdotgg (T3 Tools)
- License: MIT (measured on the repo page, 2026-11-24)
- Publisher: pingdotgg / T3 Tools
- Measured references: RepoTrending star page https://repotrending.com/repo/pingdotgg/t3code/ (2026-11-23: 71,590 stars, +2,049 that day, +41,932 in 30 days); November ranking https://gittrend.io/monthly/2026-11 (#3, +36.1k stars that month); T3 Code guide (2026-11-20, measured 66,397 stars, v0.1.10) https://toris.kr/en/posts/t3-code-open-source-control-plane-mobile-guide

## Douyin copy

- 标题：手机遥控 AI 写代码？7 万人都在用它
- 正文：T3 Code 是开源的 coding agent 控制台：Claude Code、Codex、Cursor 一个界面全管，桌上开线程、手机上批活。30 天涨了 4.2 万星，源码在 pingdotgg/t3code。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Control Your AI Coder From Your Phone — 74K Stars
- Description: T3 Code is the open-source control plane for your coding agents — Claude Code, Codex, Cursor and more in one window. Start a thread at your desk, approve the next step from your phone. 74K stars and climbing. Source: pingdotgg/t3code.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2125037977302610003) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-24) and keep growing — check the repository page for live numbers.*
