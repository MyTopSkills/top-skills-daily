# Ep. 12 · ponytail (2026-11-04)

**Repository:** https://github.com/DietrichGebert/ponytail
**Category:** Coding & Productivity
**Date:** 2026-11-04

**Summary:** Make your AI agent write code like "the laziest senior engineer": if it doesn't need writing, don't write it; if it can be reused, don't rewrite it — and the code naturally gets smaller.

## Why this pick

- **Not a freshly created repo, but one that just went through a major overhaul and is still being talked about this week**: this episode picks from the "classic, but with a major recent update" tier, and states that up front — the repo was created 2026-06-12, Ponytail 5 shipped 2026-10-08 (tested on 585 real Claude Code sessions), and version 5.3 added a Claude Code cost dashboard; a Medium feature on 2026-10-31, a DEV article on 2026-11-04, and a LockerGnome review are all covering it.
- **Stars are still climbing fast**: on 2026-11-04 the repo page showed **183,742 stars and 10,137 forks**; third-party trackers agree — hotskills.dev shows 183.7K, +3.2% over the last 7 days, and findarepo's 2026-11-03 ranking records 183K, +5.7K in 7 days; third-party records put it at about 155,231 stars in early October, so it gained roughly 28,000 stars in a month.
- **A change of lane**: Episode 11 was game effects, Episode 10 was memory compression — this one switches to the "code slimming / cost control" lane, useful for anyone who writes code with AI, with no overlap with earlier episodes.
- **Data sources and dates**: star count, fork count, creation date, and license were all measured live on the GitHub repo page on 2026-11-04; weekly growth comes from hotskills.dev and findarepo's 2026-11-03 rankings; the Ponytail 5 test data is from the repo README as of that day.

## What it does

ponytail is not a new model or a new tool — it is a set of prompt rules. The core file is `skills/ponytail/SKILL.md`, the slim version is `AGENTS.md`, and the repo's other 20 agent plugin directories (Claude Code, Codex, Cursor, Gemini CLI, Copilot, OpenCode, Windsurf, Cline, and more) just install the same rules into different agents.

**1. A 7-rung "lazy ladder": climb the ladder before writing code**

Before writing any code, the agent must walk down the rungs in order and stop at the first one that applies — never skip ahead: ① does this feature even need to exist → ② does the codebase already have it → ③ can the standard library do it → ④ can a native platform feature do it (e.g. the browser's built-in date picker) → ⑤ can an installed dependency solve it → ⑥ can it be done in one line → ⑦ only then, write the smallest implementation that is "just enough". The ladder runs *after* understanding the problem, not instead of it: the rules require the agent to first read the code to be changed and trace the real call chain, then pick a rung.

**2. Lazy, but never sloppy**

The rules draw a clear red line: trust-boundary validation, error handling that prevents data loss, security, and accessibility must never be cut. Logic with branches, loops, parsing, money, or security must keep a small test; every reply must end by stating "what was skipped, what wasn't checked, and what the risks are".

**3. Three intensity levels, switchable at any time**

`/ponytail lite | full | ultra | off`: lite only suggests lazier alternatives and lets a human choose; full is the default strict mode; ultra is "YAGNI extreme mode" — in the author's words, "for when your codebase has hurt you deeply"; off switches it off in one command. There is no runtime, no project dependencies to change, and no platform lock-in.

**4. Not just passive rules — three proactive commands**

- `/ponytail-review`: reviews your current changes like "a senior engineer who gets paged at 3 AM" — it doesn't just read the diff, it reads the code the change touches, checking for bugs, security issues, real load, missing tests, slow paths, and deletable code; every finding states "what the code does, what can go wrong, how to fix it, and what happens if you don't". Measured results: planted issues found 100% of the time (87% without it), issues outside the diff found 100% (78% without it).
- `/ponytail-audit`: the same checks across the whole repo, sorted by "fix this first", and it maps out entry points, data flow, and expected load before drawing conclusions.
- `/ponytail-debt`: collects the "deal with it later" items marked with `shortcut:` into a ledger, so "later" doesn't become "never"; `/ponytail-gain` prints a measured-results scoreboard.

**5. New in 5.3: cost dashboard (band + board)**

In Claude Code, a band appears above the prompt showing how much the current task has cost, how many tokens and how much agent time it used, how high the reuse rate is, and whether tests passed after the last change; buttons switch intensity, run review/audit, and copy the task as Markdown; `board` opens a local page summarizing cost and time per project (example: 61 sessions in 30 days, 20 hours 13 minutes, $285.30, 492.5M tokens), with data stored locally by default at `~/.config/ponytail/band/`. Requires Claude Code 2.1.290 or later.

**Honest limitations**: all benefit numbers are the author's own measurements (see below), not independently reproduced by a third party; the benefit depends on whether the model actually follows the ladder — the README itself admits that reasoning-heavy models may burn more tokens thinking about the ladder, and names GPT-5.5 as one such case; the old 80–94% figures come from a single-generation benchmark (the baseline mixes in prose), so don't take them as current promises; install only from `DietrichGebert/ponytail` or npm's `@dietrichgebert/ponytail` — the author states it never ships .exe/.dll files, so anything carrying those is a fake.

## Typical use cases

1. **When AI-written code keeps getting fatter**: let the agent climb the ladder before writing — a date picker request reuses the browser's native control instead of hand-building an entire calendar component.
2. **Teams that want to save tokens and API bills**: less code means fewer tokens, lower cost, and less time — and thinner diffs for reviewers (see the case card for measured numbers).
3. **Faster code review**: run `/ponytail-review` before opening a PR and let it screen for bugs, security issues, slow paths, and deletable code first — humans only read the top findings.
4. **Taking over a legacy project / whole-repo checkup**: run `/ponytail-audit` for a list sorted by "fix this first", instead of a long undifferentiated pile of lint warnings.
5. **Setting rules for an agent without locking yourself in**: it's just a set of prompt rules — no dependency changes, no runtime left behind; too strict, drop to lite; in the way, run `/ponytail off`. Fully reversible.

## Architecture

The repo README has **no architecture diagram in the traditional sense** (the top shows star badges and the Ponytail 5 results chart, and the "How it works" section has a 7-rung ladder flow diagram; since no verifiable direct link to the diagram was available, this episode has no image — the architecture is explained in words below):

```
Your request (plain words / one change request)
        │
        ▼
┌─ Rules layer: one prompt ──────────────────────────┐
│  skills/ponytail/SKILL.md (full version)            │
│  AGENTS.md (slim version for agents that read        │
│  rules files)                                        │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Loader layer: 20 agents' plugin / rules dirs ─────┐
│  Claude Code, Codex, Cursor, Gemini CLI, Copilot,   │
│  OpenCode, Windsurf, Cline, and more — each injects  │
│  the same rules into the agent's context             │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Execution layer: 7-rung ladder (runs only after    │
│  understanding the problem) ────────────────────────┐
│  Read the code to change → trace the real call chain │
│  → stop at the first rung that applies → write only  │
│  the smallest implementation that is just enough     │
│  Red lines: validation / data-loss prevention /      │
│  security / accessibility are never cut              │
│  Logic always keeps a small test; replies end with   │
│  what was skipped and what the risks are             │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Proactive tools layer: commands ──────────────────┐
│  /ponytail-review reviews changes (reads the code    │
│  touched, not just the diff) / /ponytail-audit scans │
│  the whole repo and sorts it / /ponytail-debt keeps  │
│  a ledger of shortcut: items / /ponytail-gain prints │
│  the results scoreboard / intensity lite · full ·    │
│  ultra · off                                         │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Observability layer (Claude Code 5.3+): band + board┐
│  band: task cost / tokens / agent time / reuse rate / │
│  test status, one strip above the prompt             │
│  board: local page summarizing each project's cost   │
│  and time; data stays on this machine by default     │
│  at ~/.config/ponytail/band/                         │
└──────────────────────────────────────────────────────┘
```

The key idea is "**the rules are the product**": no runtime code is saving you code — what saves code is the agent asking a few extra questions before writing: does it need to exist, does it already exist, can the standard library do it. The cost lives in the same place: if the model doesn't take the ladder seriously, the benefit shrinks.

## Install & usage

```bash
# Claude Code (two commands: add the marketplace, then install the plugin)
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail

# Codex
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail

# Other agents: copy AGENTS.md into the project, or install skills/ponytail/SKILL.md per INSTALL.md
# Gemini CLI: gemini extensions install https://github.com/DietrichGebert/ponytail
```

Once installed it takes effect automatically every session; adjust the intensity or switch it off:

```
/ponytail lite | full | ultra | off
/ponytail-review        # review the current changes
/ponytail-audit         # scan the whole repo, most urgent fixes first
```

---

*Data verified on 2026-11-04: stars (183,742), forks (10,137), creation date (2026-06-12), license (MIT), commit count (369), and agent count (20) were all measured live on the GitHub repo page that day; weekly growth (hotskills.dev +3.2%, findarepo +5.7K in 7 days) comes from third-party rankings on 2026-11-03, and the ~155,231 stars in early October come from a third-party review; the Ponytail 5 results (code −53%, time −41%, cost −26%, tokens −45%, risky logic with tests 98% vs 68%, security 6 questions × 30 rounds all passed, date picker 335 lines → 10 lines, 585 sessions / 39 tasks × 5 rounds / Opus 5.5) are all from the repo README as of that day — see benchmarks/results/2026-10-07-agentic.md in the repo for method and limitations; the README has no traditional architecture diagram, so this episode has no image and the architecture is explained in words.*

---

## Douyin copy

标题：AI 代码越写越长？18 万星技能专治臃肿

正文：ponytail 不是新模型，就是一套规则：写代码前先爬 7 级梯子，能不写就不写、能复用就不重写，日期选择器直接从 335 行砍到 10 行。11 月 4 日实测 183,742 星，源码在 DietrichGebert/ponytail，MIT 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #编程提效

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: Your AI Writes Too Much Code? This 183K-Star Skill Fixes It

Description: Ponytail isn't a new model — it's one ruleset: before writing code, your agent climbs a 7-rung ladder, skipping what needn't exist and reusing what's already there. A date picker drops from 335 lines to 10. Verified Nov 4, 2026: 183,742 stars. Source: DietrichGebert/ponytail, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #Coding

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-04) and keep growing — check the repository page for live numbers.*
