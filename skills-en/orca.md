# Ep. 34 · Orca (2026-11-26)

**Repository:** https://github.com/stablyai/orca
**Category:** Coding & Productivity
**Date:** 2026-11-26

**Summary:** A fleet of agents running on your own subscription — 30+ CLI agents packed into one desktop app, each working in parallel in its own worktree.

## Why this pick

- **138K stars and accelerating:** measured on the GitHub repo page (2026-11-26 00:57 UTC): **138,025 stars, 8,836 forks**, MIT license; created 2026-03-17, 24,902 commits, 1,032 releases, with new commits still landing in the early hours of the 26th (last push 2026-11-26 00:56 UTC). A third-party count on Nov 7 put it at about 118K stars — roughly +20K stars in under 3 weeks.
- **Fastest-growing agent skill last week:** appsgit's 7-day window (2026-11-18 to 11-25) shows Orca-related skills (Orca Chat Visuals, Orca CLI) **+8,798 stars, #1 for the week**; next was Superpowers' Diagnosing (+6,556 stars).
- **Install numbers are just as strong:** skills.sh stats (updated 2026-11-19, third-party directory aggregate): the repo's skills total **317.5K installs**, including orca-cli 125K, orchestration 104.2K, computer-use 77.3K.
- **A new angle:** past episodes were mostly about "making one agent better at its job"; Orca adds "making a group of agents work as a team" — orchestration, parallelism, division of labor, review; the focus is no longer one reply but how the whole fleet collaborates; and it sells no tokens and no seats — it uses your own Claude Code / Codex subscription.
- **Outside backing:** YC-backed (self-tagged in the repo topics), the README explicitly supports 30+ CLI agents; several independent reviews (July–October 2026) call it the representative of the ADE (Agent Development Environment) category.

## What it does

Orca solves this problem: one agent can only do one thing at a time, and waiting serially for results is slow; opening several terminals means they fight over files and context with no way to collaborate. Orca's approach: give each task a real git worktree, an agent terminal and a browser tab, with a coordinator agent in charge of splitting tasks, assigning work and collecting results.

- **Orca Bots (drive bots from Slack / Linear / GitHub):** @ a bot in Slack, Linear or GitHub and say "fix this bug" — it runs your own Claude Code or Codex to completion and comes back with a tested PR; you can open its work in Orca to review or take over.
- **Orchestration (coordinator + workers):** hand a big task to a coordinator agent, which splits it into small tasks, assigns them to worker agents in their own workspaces, and collects the results. Supports task DAGs, ask/reply question flows, decision gates, and worker_done / escalation waits. The matching skill is `orchestration` (from its SKILL.md: task assignment, supervision and decision gates all go through Orca workers, not ordinary subagents).
- **Parallel Worktrees:** split a task into isolated environments with one click, so multiple agents work side by side without interfering; when done, compare results and merge the winning one. The same task can also be done in parallel by Claude and Codex, one version each.
- **Chat or Terminal (chat and terminal stay in sync):** any agent can run in the chat UI or the raw CLI, and switching between the two forms loses no context.
- **Run Anywhere:** pair a remote Orca Server, work on any SSH host, or give a worktree a cloud VM; close the laptop and the agents keep running. An agent left unattended for half an hour sleeps, and resumes with the original CLI's resume argument when you return.
- **Mobile App (remote control from your phone):** pair the phone app; when an agent needs you, it pushes a notification, and you can reply in a message from your phone to keep the work going, without sitting at your desk.
- **Review AI Output:** view diffs, leave comments on specific changed lines, send targeted feedback back to the agent; draft commit messages and PRs from diffs, and send CI failures or PR review comments back to the agent to fix.
- **Git Integration / GitHub & Linear, Native:** GitHub and Linear tasks gather in one place, and each task opens a workspace with one click.
- **Orca CLI (agents can use the command line too):** everything Orca can do, an agent can also do through the `orca` CLI: create worktrees, start workers, control terminals, drive browsers, schedule automations — all from the command line. The matching skill is `orca-cli` (from its SKILL.md: prefer it over hand-written git worktree commands, ad-hoc PTYs and similar). Note: outside a Linux desktop, use `orca-ide` — bare `orca` collides with the GNOME screen reader.
- **Design Mode:** click any element in Orca's built-in browser to copy its HTML, styles and selector, then paste them into an agent conversation.
- **Computer Use / Emulator / Automations and more:** desktop apps with no CLI and no API can still be operated by an agent watching the screen; iOS / Android emulators can run next to the agent so it clicks and verifies by itself; automations can run prompts on a schedule (dependency upgrades every night, triage every week), with optional shell pre-checks that skip the run if they fail.
- **Bot Memory in Markdown:** a bot's soul and memory are just two plain-text files, `SOUL.md` and `MEMORY.md`, readable and editable.
- **Supports 30+ agents:** Claude Code, Codex, Grok, Cursor, GitHub Copilot, Muse, DeepSeek Harness, ZCode, OpenCode, MiMo Code, Amp, OpenClaude, Antigravity, Pi, oh-my-pi, Hermes Agent, Devin, Goose, Auggie, Autohand Code, Charm, Cline, CodeBuddy, Codebuff, Freebuff, Command Code, Continue, Droid, Kilocode, Kimi, Kiro, Mistral Vibe, Qwen Code, Rovo Dev, and "any CLI agent that can run in a terminal".
- **11 official skills ship in the repo:** measured in the `skills/` directory (2026-11-26): orchestration, orca-cli, orca-computer-use, orca-emulator, orca-emulator-android, orca-jira, orca-linear, jira-tickets, linear-tickets, orca-per-workspace-env, orca-plugin-authoring; plus `skill-guides` and `skill-stubs` directories. The skills themselves are "discovery stubs" — once installed, they fetch the full version-matched guide from the running Orca binary, so docs and program version never drift.

## Typical use cases

1. **Same feature, two agents competing:** have Claude Code and Codex each build one version in their own worktree, compare the diffs, merge the winner and discard the loser.
2. **Assign work from Slack:** before the morning meeting, tell a bot in Slack "fix the login race in #123" — by the time you return it is a tested PR, and you just review it line by line in Orca.
3. **Stay connected on the road:** an agent hits a decision point in the middle of the night; a phone push notification lets you reply with one sentence from your phone and the work continues, no need to open a computer.
4. **Nightly automation:** dependency upgrades every night, issue triage every week, an agent dispatched automatically when CI turns red — in the morning you only read the summary.
5. **Orchestrate your own agents:** use the `orchestration` skill to have a coordinator agent dispatch multiple workers by task DAG with decision gates, turning a complex refactor into a traceable, reviewable pipeline.

## Architecture

The README contains no embedded architecture or flow diagram (measured 2026-11-26); the README top has a product screenshot (a coordinator agent scheduling multiple workers in parallel + a corner of the phone app) and a star-history chart at the bottom. The architecture below is transcribed from the README "Features" section and the SKILL.md files of `skills/orchestration` and `skills/orca-cli`, with no fabricated image links.

```
You (Slack / Linear / GitHub / desktop / phone app)
        │  Assign with one sentence / approve / reply
        ▼
┌─────────────────────────────────────────────────┐
│  Orca desktop app (ADE: Agent Development Environment)│
│                                                 │
│  ┌─ Coordinator agent ────────────────────────┐ │
│  │  Split tasks → assign workers → task DAG → decision gates    │ │
│  │  ask/reply Q&A flows · worker_done / escalation │ │
│  └──────────────┬──────────────────────────────┘ │
│                 │  orca orchestration / orca CLI │
│     ┌───────────┼───────────┐                    │
│     ▼           ▼           ▼                    │
│  Worker A    Worker B    Worker C  (can be on other machines)   │
│  Claude Code   Codex      Grok …                │
│  Each with its own git worktree + terminal + browser tab      │
└─────────────────────────────────────────────────┘
        │  Review diffs / comment / send back for rework
        ▼
  You approve → merge the winning version / open a PR
```

- **Three layers of responsibility:** you only assign work and approve; the coordinator only splits, assigns, collects and waits; workers only work inside isolated worktrees — the three layers connect through Orca's task and message state machine, never by grabbing each other's context.
- **Isolation is what makes parallelism possible:** each worker gets a real git worktree, and files, terminal and browser tabs all follow the task, so multiple agents working side by side never overwrite each other.
- **Skills are "stubs + version-matched guides":** the SKILL.md itself is short; the full guide is emitted on the spot by the running Orca binary for its version (`ORCA skills get <name>`), preventing docs from drifting from the program.
- **The subscription is yours; Orca never touches tokens:** every agent runs on your own subscription and login; Orca resells no tokens and charges no extra seat fees; privacy and telemetry are in the privacy doc linked from the README.
- **Run location is interchangeable:** local machine, SSH host, or cloud VM; work continues remotely after the laptop lid closes; a sleeping worker resumes with the original CLI's resume argument when you return.

## Install & usage

```bash
# Install the desktop app (pick one)
brew install --cask stablyai/orca/orca        # macOS (Homebrew; use the full name — bare orca is unrelated software)
yay -S stably-orca-bin                        # Arch Linux (AUR)
# Windows: download the .exe from the releases page; Linux can also download the AppImage

# Install skills for agents (pick any)
npx skills add stablyai/orca --skill orca-cli          # Command-line driving: create worktrees, control terminals, drive browsers
npx skills add stablyai/orca --skill orchestration     # Multi-agent orchestration: task DAGs, decision gates
npx skills add stablyai/orca                           # Install all 11 skills at once

# The CLI ships with the app; enable it once (Settings → Experimental → CLI)
orca status --json        # Confirm running status
orca worktree create --repo id:<repoId> --name fix-login-race --issue 123 --json
orca terminal wait --for tui-idle --timeout-ms 30000 --json
orca orchestration task-list --json
```

- **Prerequisites:** an existing subscription and login for a CLI agent such as Claude Code / Codex (Orca runs on your own subscription); installing skills needs Node.js + npx; outside a Linux desktop, use `orca-ide` instead of bare `orca` (it collides with the GNOME screen reader).
- **Using it inside an agent:** once the skills are installed, just say "use an Orca worker to have Codex review this change and report back" or "hand this task to an agent in another worktree"; orchestration needs (splitting tasks, parallelism, decision gates) go through `orchestration`, plain handoff and terminal work go through `orca-cli`.
- **Note:** Orca ships daily — the feature list follows the changelog; orchestration is experimental and must be enabled in Settings → Experimental; first use follows the in-app 5-minute onboarding (add a repo → create a task → pick project, machine, agent).

## Source & links

- Source repository: https://github.com/stablyai/orca
- Website: https://orca.dev
- Docs: https://docs.orca.dev (README links orca.dev/docs)
- X account: https://x.com/orca_build
- Author / Publisher: Stably AI (stablyai)
- License: MIT (measured on the repo page, 2026-11-26)
- Measured references: GitHub repo page https://github.com/stablyai/orca (2026-11-26 00:57 UTC: 138,025 stars, 8,836 forks; created 2026-03-17; 24,902 commits; 1,032 releases); appsgit weekly trending skills https://appsgit.com/skills/trending (Nov 18–25: Orca-related skills +8,798 stars, #1 for the week); skills.sh install counts via third-party directory aggregate https://www.corpusiq.io/docs/hermes/skills/catalog/stablyai-orca-setup (updated 2026-11-19: 317.5K total installs)

## Douyin copy

- 标题：一个窗口指挥一整支 AI 大军？
- 正文：Orca 是开源的 agent 开发环境：Claude Code、Codex、Grok 等 30 多个 agent 各自在独立 worktree 里并行干活，用你自己的订阅，不另收费。13.8 万星，7 天涨了 8800 星，源码在 stablyai/orca。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: One Window. A Whole Fleet of AI Agents.
- Description: Orca is an open-source agent development environment: Claude Code, Codex, Grok and 30+ CLI agents work in parallel, each in its own git worktree, on your own subscription. 138K stars, and the fastest-growing agent skill of the week. Source: stablyai/orca.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2125762657668002180) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-26) and keep growing — check the repository page for live numbers.*
