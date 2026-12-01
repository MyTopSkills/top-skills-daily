# Ep. 38 · planning-with-files (2026-11-30)

**Repository:** https://github.com/OthmanAdi/planning-with-files
**Category:** Coding & Productivity
**Date:** 2026-11-30

**Summary:** "Disk-backed working memory" for your coding agent: the plan, findings and progress live in three Markdown files, so after /clear, a crash or context compaction, a fresh session resumes at the current phase.

## Why this pick

- **New blood on the weekly leaderboard, #3 in Coding:** Weekly Skill Leaderboard (2026-11-27) Coding & Development #3; that edition applied a 30-day freshness rule, and its entries were "100% new blood". The leaderboard's verdict: it solves "the most underestimated failure mode in agent work: the context wipe".
- **28,289 stars and still climbing:** measured on the GitHub repo page (2026-11-30 00:57 UTC): **28,289 stars, 2,343 forks**; the leaderboard recorded 28,185 stars (2026-11-27), about 100 more stars in three days. Created 2026-01-03, 671 commits, 131 releases, latest version v3.29.3 — not a flash-in-the-pan new repo, but a long-maintained project shipping frequently.
- **Pick note:** per the rules, this pick is the hottest of the last two weeks, not a release from the past week (created in January 2026); the heat is based on the Nov 27 leaderboard's new entry + the 28K-star scale + still shipping releases.
- **The idea has pedigree:** the approach comes directly from how Manus publicly described its own work — "Markdown is my 'working memory' on disk"; the README quotes it, noting this was Manus's public practice before Meta acquired it for $2 billion.
- **Not Claude Code only:** covers 60+ agents and 19+ platforms, including a Chinese version of the skill (`planning-with-files-zh`), friendly to Chinese users.
- **Trendshift #1 repo of the day:** the README top carries a Trendshift "#1 Repository of the Day across all languages" badge.

## What it does

planning-with-files solves this problem: nearly every coding agent's to-do list lives inside the context window — once the window fills and gets compacted, once you run `/clear`, once it crashes, the plan is gone, and the agent spends several rounds re-figuring out "where did we get to, what's next". This skill moves the plan to disk and uses files as working memory.

- **The core idea in one sentence:** "Context Window = RAM (volatile, limited); Filesystem = Disk (persistent, unlimited) — put the important stuff on disk." (README, verbatim)
- **Three-file pattern (3-file pattern):** each project writes just three Markdown files — `task_plan.md` (phases + checkboxes, the restore point after /clear), `findings.md` (research notes and decisions, appended as you go), `progress.md` (session log and test results). Parallel tasks go into separate directories `.planning/YYYY-MM-DD-<slug>/`, selected with a `.active_plan` pointer; pure Markdown, gitignored by default, no state anywhere else.
- **Hooks inject the plan back into context every turn:** the Claude Code plugin runs 6 lifecycle hooks, Codex 7, Pi 8, Hermes 3, OpenCode 4, DeepSeek Harness 4 — re-injecting the selected plan at the start of every turn, reminding you to record things after writing, and checking completion before stopping. A single hook trigger takes 289 milliseconds (optimized in v3.6.0, previously 2.0–2.4 seconds), and the injected plan block is built to stay stable for KV-cache.
- **Deterministic completion gate (Stop gate):** before all phases are done, the hook can hold the agent back from stopping; it only releases when the progress fingerprint stalls or a phase limit is reached. It is not "feels done" — release follows the phase state in the files.
- **Tamper protection:** `/plan-attest` locks `task_plan.md` with SHA-256, and hooks refuse if the plan text has been changed; parallel-write protection warns in the next turn if a checked item disappears or a completed phase shrinks.
- **Session recovery is file-level and auditable:** startup, recovery, /clear and post-compaction all restore the selected plan automatically from project files; the automatic path only reads project plan files and never digs through the agent's session history store; to see a project's past sessions you must explicitly run `session-catchup.py --metadata/--replay`, and replayed content is treated as untrusted data.
- **Multi-agent collaboration:** one orchestrator owns `task_plan.md`, each worker appends to its own ledger (`.planning/<id>/ledger-<agent>.jsonl`, one JSON event per line), and `ledger-summary.sh` merges them into a fixed-shape block; `PLAN_ID` pins a terminal to one plan, or different worktrees isolate them; the same plan can be handed mid-way between Claude Code, Codex, Pi, Hermes and OpenCode.
- **Self-check commands:** `/plan-doctor` reports PASS/WARN/FAIL item by item for silent failure modes (parsing, injection, attestation, install surface, per-trigger latency); `/status` shows the current phase and total phases at a glance; `/plan-goal` and `/plan-loop` (default one tick per 10 minutes) pair with Claude Code's native commands for long runs.
- **Language versions:** besides the English original, there are 5 real translated versions — Arabic, German, Spanish, Simplified Chinese and Traditional Chinese (SKILL.md text, templates and command output all localized), and since v3.10.0 the translated versions also carry the full script surface.
- **How it differs from memory tools (README FAQ, verbatim):** memory tools (vector stores, knowledge graphs) help an agent recall facts from past sessions; planning-with-files manages the current task's execution state — phases, status, dependencies and completion checks. They complement each other; neither replaces the other.
- **Relationship with Claude Code plan mode:** complementary, not either/or — plan mode designs and gets a plan approved before execution; planning-with-files persists live state to disk during execution and injects it back every turn; after accepting a plan-mode proposal, have the agent write it into `task_plan.md` before executing.

## Typical use cases

1. **Multi-day long tasks:** refactors, migrations, big features — stop halfway, go home, and the next day a new session says "continue" and picks up at the current phase, without spending rounds restating progress.
2. **Context fills up or gets compacted without losing the thread:** after a long session triggers compaction, hooks flush plan reminders into the files before compaction and restore from the files after; the summary may lose details, but the plan file is still there.
3. **Resume after a crash / power cut:** the session is hard-stopped mid-way; a new session just says "continue the work in this directory" and picks up from the phase in the files, without re-explaining everything.
4. **Multiple agents working in parallel:** one orchestrator + several workers each writing their own ledger, never colliding; or two terminals each pinned to a `PLAN_ID`, running two tasks in parallel on the same project.
5. **Hand off between agents or machines:** the plan, attestation and completion gate all live in files, so work started in Claude Code can be continued by Codex or OpenCode — the same files, the same rules.

## Architecture

The README contains no standalone architecture diagram file; the architecture below is transcribed from the README's own Mermaid flowchart (the "How It Works" section) and the three-file pattern, with no fabricated image links.

```
Context window = RAM (volatile, limited)        Disk = Disk (persistent, unlimited)
        │                                   │
        ▼                                   ▼
┌──────────────────┐   Write decisions/findings/errors   ┌──────────────────────────────────┐
│  Agent works     │ ───────────────────▶ │ task_plan.md (phases + checkboxes)      │
│                  │ ◀─────────────────── │ findings.md (research notes & decisions)    │
│                  │  Hooks re-inject    │ progress.md (session log & test results) │
└──────────────────┘   plan context      └──────────────┬───────────────────┘
        ▲                                                │
        │   /clear · crash · compaction wipes the context window            │  Hooks re-read project plan files
        └────────────────────────────────────────────────┘
                              ▼
                 New session resumes at the current phase (Session Recovery)
                              │
                              ▼
                 All phases done → Stop gate releases;
                 progress fingerprint stalled / phase limit reached → also releases
```

- **Three layers:** the first is the "file layer" (three Markdown files + `.planning/` named plan directories + the `.active_plan` pointer + `.attestation` hash lock); the second is the "hook layer" (each host's lifecycle hooks: inject, remind after writing, flush to disk before compaction, check before stopping); the third is the "command layer" (13 slash commands: `/plan`, `/pwf`, `/status`, `/plan-doctor`, `/plan-attest`, `/plan-goal`, `/plan-loop`, plus 5 language variants `/plan-xx`).
- **Key invariants:** plan state is authoritative only as files; hooks only read project plan files; when multiple plans run in parallel, `PLAN_ID` is the only selector — when ambiguous, do not inject rather than guess; the completion gate only trusts phase state in the files, not the agent saying "done".
- **Trust boundary:** automatic recovery is file-level and never touches the session history store; history excerpts from `session-catchup --replay` are treated as untrusted data; `plan-doctor` is the only self-check for silent failures — run it after installing, and it reports when hooks are not firing.
- **Reproducible (the author's own test data, see below):** evaluated with Anthropic's skill-creator framework (skill v2.21.0, model claude-sonnet-4-6, 2026-03-06): 30 verifiable assertions — with the skill 96.7% passed (29/30), without it only 6.7% (2/30); the three-file pattern was followed in 5/5 evaluation rounds, 0/5 without the skill; blind A/B 3/3 wins; average rubric 10.0 vs 6.8. Note: the README itself states this measures fidelity to the file pattern, not goal drift on long autonomous tasks; newer models and autonomous modes are not yet covered.
- **Recovery benchmark (the author's internal benchmark v1, 2026-07-06, v3.4.0):** sessions were hard-stopped at about half progress, and the new session was only told "continue the work in this directory"; with plan files it took an average of 5.0 turns to recover, versus 13.3 turns with no planning method; both sides went 77/77 pytest rounds all green — the difference is re-orientation cost, not correctness. The README notes this is the project's own measurement, not an independent comparison; current automatic recovery has switched to purely file-level and has not been re-tested under the same protocol.

## Install & usage

```bash
# Install (one command, globally, into any agent)
npx skills add OthmanAdi/planning-with-files --skill planning-with-files -g
# Chinese version: --skill planning-with-files-zh (also -ar / -de / -es / -zht)

# Claude Code plugin marketplace route (with hooks and commands, recommended)
# /plugin marketplace add OthmanAdi/planning-with-files
# /plugin install planning-with-files@planning-with-files

# Start a task: have the agent create the three plan files first
/plan
# Or just say: "plan this task" — multi-step tasks trigger the skill on their own

# Self-check after installing (it reports when hooks are not firing)
/plan-doctor

# Common commands: /status shows the current phase; /plan-attest locks the plan against tampering;
# /pwf --autonomous / --gated creates autonomous/gated-mode plans
```

- **Prerequisites:** the Claude Code plugin hook fast path needs CPython 3.6+ (without Python it falls back to the shell route); Qoder CLI needs Bash and Python 3.10+.
- **Note:** the `npx skills add` route may quietly install a "no hooks" version (project trust not accepted, or frontmatter hooks not registered) — hooks are the core mechanism of this skill, so always run `/plan-doctor` after installing to verify; for the easy path, use the plugin marketplace route. Plan files are gitignored by default and are not auto-archived after a task finishes — anything worth keeping must be promoted into code, commits or docs yourself.

## Source & links

- Source repository: https://github.com/OthmanAdi/planning-with-files
- Official skill: https://github.com/OthmanAdi/planning-with-files/blob/master/skills/planning-with-files/SKILL.md
- Author / Publisher: Ahmad Othman Ammar Adi (@OthmanAdi)
- License: MIT
- Measured references: GitHub repo page https://github.com/OthmanAdi/planning-with-files (2026-11-30 00:57 UTC: 28,289 stars, 2,343 forks; created 2026-01-03T07:37:28Z; 671 commits; 131 releases; latest v3.29.3); weekly leaderboard: Weekly Skill Leaderboard 2026-11-27 (Coding & Development #3, 28,185 stars; that edition was 100% new blood); evaluation data: README Benchmark Results section (Anthropic skill-creator framework, claude-sonnet-4-6, 2026-03-06) and recovery benchmark v1 (2026-07-06)

## Douyin copy

- 标题：agent 一清上下文就失忆？这招治它
- 正文：planning-with-files 是给 coding agent 的“硬盘式工作记忆”：计划、发现、进度写进 3 个 Markdown 文件，/clear、崩溃、压缩之后，新会话照样从当前阶段接着干。2026-11-27 周榜编码类季军，28,289 星，源码在 OthmanAdi/planning-with-files。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Your Agent Forgets After /clear? This Skill Fixes It
- Description: planning-with-files gives your coding agent disk-backed working memory: plan, findings and progress live in 3 Markdown files, so after /clear, a crash or compaction, a fresh session resumes at the current phase. #3 in Coding on the Nov 27 Weekly Skill Leaderboard. 28,289 stars. Source: OthmanAdi/planning-with-files.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2127215268300742799) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-30) and keep growing — check the repository page for live numbers.*
