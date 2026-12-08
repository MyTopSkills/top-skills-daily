# Ep. 46 · icm-architect (2026-12-08)

**Repository:** https://github.com/RinDig/icm-architect
**Category:** Coding & Productivity
**Date:** 2026-12-08

**Summary:** Folders are the agent architecture — no multi-agent framework needed. One agent reading the right file at the right moment does a framework's work.

## Why this pick

- **#2 rising this week:** hotskills.dev's weekly rising list (crawled 2026-12-08 00:56 UTC, ranked by 7-day star growth, 7 days to Dec 7) lists it at #2, up 324 places: ★ ~8.6k, **+258.3% / 7 days** — the second-fastest riser of the week (the top spot is last episode's Ep. 45 Visualize, +587.1%).
- **8,821 stars, 819 forks:** measured on the GitHub repo page (2026-12-08 00:56 UTC): **8,821 stars, 819 forks, 124 watchers**; created 2026-07-18, 13 commits, current commit 8bc2f56, 0 releases.
- **+2,723 stars in a single day:** the Medium column "Day 298" (2026-12-07) records 7,445 stars that day, **+2,723 stars / day**, calling it "today's fastest climber"; working back from +258.3%, it was about 2,400 stars a week ago → ~8,600 on Dec 7 → 8,821 measured on Dec 8, and the growth is still accelerating.
- **A brand-new category for this series:** none of the previous 45 episodes covered methodology / workspace architecture. Unlike Ep. 22 Superpowers (a development-method framework) and Ep. 23 ECC (an agent harness), this one writes no orchestration code — it uses the folder structure itself as the orchestration. Structure is the architecture.
- **Backed by a paper:** the method comes from the arXiv paper *Interpretable Context Methodology: Folder Structure as Agent Architecture* (Van Clief & McDermott, arXiv:2603.16021, submitted March 17, 2026, 28 pages, 5 figures, 2 tables, 54 references), open-sourced under MIT; there is also a reference-implementation repository and companion templates, so the methodology did not come out of thin air.

## What it does

icm-architect solves this problem: multi-agent frameworks (CrewAI, LangGraph, AutoGen and the like) demand orchestration code, state management and memory wiring — heavy to build, hard to swap models in, hard to debug when something goes wrong. It flips the approach: **replace orchestration code with folder structure**. Numbered folders carry the sequence, hierarchy carries the context scope, plain Markdown files carry the state; one agent reading the right file at the right moment does the work of a multi-agent framework, and a person can open any folder and see what state the system is in.

- **The core idea in one sentence:** "Build workspaces where the folder structure does the orchestration."
- **Two modes:**
  - **Build:** extract the structure already present in how you describe a process, idea or problem (the stages, the checks, what's stable vs. what changes every run), pick a form, and scaffold the smallest workspace that carries it.
  - **Restructure:** audit an existing folder, repo or vault, classify every file, find what points at each one, propose a migration map for approval, then migrate and validate.
- **Three primitives:** **Sequence** — numbered folders, each step's `output/` is the next step's input; **Shelf** — a folder of same-shaped files, each copied from one template; **Catalog** — a small file that points down and stores no content (`AGENTS.md`, a `CONTEXT.md`, a generated index or graph). The five forms are recipes over these three, and they nest freely.
- **Five forms:** **Pipeline** — the same steps run again, a deliverable each run; **Record library** — records that accumulate one by one (a person, a client, a session); **Knowledge bundle** — the product is the knowledge itself (how someone thinks, or the ideas a lecture, script or document will be built from), which can be built from interview and research transcripts with every quote checked against its source; **Context map** — teams, processes and data linked by `consumes:` / `produces:`; **System map** — shelves of nouns and verbs plus an impact index, for later agents to edit a code tree.
- **Ten invariants (every workspace obeys them):** one folder, one job; a small, stable entry file `AGENTS.md` (under ~60 lines, routes only, holds no content); numbering encodes order (`01_`, `02_`, …); every working folder has a contract `CONTEXT.md` (what it reads, what it does, what it writes, how it is checked); factory and product kept apart (stable rules/voice/templates in one place, each run's fresh output in another); **every step ends at a check** (a person, a script, or a small model; a non-human check writes `check.md` beside the output, first line `pass` or `fail: <why>`, and a fail stops the run right there); each step reads only what it needs (contract plus inputs under about 8,000 tokens — prevent, don't compress); plain text, linkable, queryable (Markdown + YAML frontmatter, one home per fact, a link beats a copy); status lives on disk (what exists is the state); new units of work are created by copying a template, never from a blank page.
- **The walk test:** the acceptance test is that an agent "with no memory" can work from the files alone — open the root and, from the entry file plus at most two more reads, answer "where am I, and where do I go for the current task"; pick any working folder and find its contract naming exact input paths, the job, the output and the check; state the status purely from what exists on disk; find no routing file secretly carrying content; find no fact stored in two places; `python -I _tools/links.py` passes (every link and contract input resolves); one contract plus its inputs stays under about 8,000 tokens; every broken invariant is explained where it breaks.
- **Restructure mode's five-way classification:** Catalog (identity and routing, goes into `AGENTS.md` and indexes), Contract (how a step works, becomes a `CONTEXT.md`), Factory (stable reference, goes to `_shared/`), Product (run-specific artifacts, go to a stage's `output/` or a record folder), Dead (stale, duplicated or superseded, proposed for `_archive/`, never deleted outright); before moving anything, find what points at it (links inside the workspace, sibling `../` paths, symlinks, and consumers outside it — other repos, configs, scheduled jobs, agent configs that hardcode a path); a file with a live referrer is held, or moved only if every referrer is updated in the same change; migration is "copy, verify, then remove" (verify file count and content hash), leaving a link where anything referred to the original.
- **Bundled tools:** `scripts/` holds optional standard-library-only Python 3 scripts, copied into a workspace's `_tools/`: they check that links and input paths resolve, draw one or more workspaces as a single interactive graph, generate indexes, and check quotes against their sources. An agent without a shell can skip them.
- **What it won't do (stated in the SKILL.md Guardrails):** real-time multi-agent collaboration, high-concurrency multi-user serving, and automated mid-pipeline branching genuinely need framework code; ICM is for sequential, checked, repeatable work — most knowledge work, but not all of it. And: don't over-structure — the ladder runs chat, then a saved prompt or skill, then folders and one agent; only climb when the rung below is genuinely automated and repeating. A workspace for a thing done twice is scaffolding, not architecture.
- **Supported agents:** it follows the open Agent Skills format, so any agent that reads `SKILL.md` can use it: Codex, Gemini CLI, Hermes Agent, Claude Code, Cursor, GitHub Copilot and others; you can also hand the folder to any model and say "use this skill", or paste `SKILL.md` and then each file it points you to.
- **Install count:** skillzs.dev shows 326 installs (via the `npx skills add` channel).

## Typical use cases

1. **Turn a repeating process into a pipeline an agent can run:** daily topic-picking → research → drafting → images → publishing — one sentence, "build me a workspace for X", gives you numbered folders plus per-step contracts and checkpoints, and the agent follows them.
2. **Clean up a messy old repo or notes vault:** a two-year-old Obsidian vault or project folder — inventory first, classify five ways, approve the migration map, then move, and accept the result with the walk test, without fear of breaking references.
3. **Turn interviews and research into lecture material:** the Knowledge bundle form draws structure out of transcripts and papers, every quote checked against its source, growing directly into the thinking behind a lecture, a script or a document.
4. **Map a team as connected context:** the Context map form links teams, processes and data with consumes/produces, so a newcomer — or a new agent — opening the map can see "who would a change hit".
5. **Build a system map over a code tree:** the System map form — shelves of nouns and verbs plus an impact index — lets a later agent check "what would this change hit" before touching the code.

## Architecture

The README contains no standalone architecture diagram file (the architecture is presented as a three-primitives + five-forms + ten-invariants written method); the architecture below is transcribed from the README and SKILL.md's own "three primitives + five forms + contracts + checks + walk test" structure, with no fabricated image links. The case cards use verified real restructure-flow data from the SKILL.md.

```
Your one line ("ICM this" / "build me a workspace for X" / "structure this for agents")
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Build mode: extract the structure from dialogue → pick a     │
│ form → scaffold the smallest structure that carries the work  │
│ Restructure mode: inventory → find the hidden form →          │
│ classify five ways → approve the migration map → migrate      │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Three primitives                                             │
│ Sequence: numbered folders 01_, 02_…, each step's output/    │
│ is the next step's input                                     │
│ Shelf: a folder of same-shaped files, all copied from one    │
│ template                                                     │
│ Catalog: points down, stores no content (AGENTS.md /         │
│ CONTEXT.md / index / graph)                                  │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Five forms (recipes over the three primitives; nestable)     │
│ Pipeline · Record library · Knowledge bundle · Context map   │
│ · System map                                                 │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Contract layer: one CONTEXT.md per folder (inputs / process  │
│ / outputs / check)                                           │
│ Entry AGENTS.md (~60 lines, routing only); factory _shared/  │
│ kept apart from product output/                              │
│ Check layer: every step ends in a check (person / script /   │
│ small model); a fail stops the run there                     │
│ Acceptance: the walk test (a memory-free agent orients,      │
│ acts and reports status from the files alone)                │
│ Tools: Python scripts in _tools/ (link checks, interactive   │
│ graph, index generation, quote verification)                 │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  Method: Interpretable Context Methodology
        │  (Van Clief & McDermott, arXiv:2603.16021)
        └──────────────────────────────────────────────────────
```

- **Four layers:** the first is the "mode layer" (build or restructure); the second is the "three-primitives layer" (sequence, shelf, catalog); the third is the "forms layer" (five recipes, nestable); the fourth is the "contracts and checks layer" (CONTEXT.md, AGENTS.md, a check after every step, the walk test).
- **Tech stack (per the README / SKILL.md):** plain folders + Markdown + YAML frontmatter; `AGENTS.md` as the entry; optional Python 3 standard-library scripts in `_tools/` (link checks, interactive graph, index generation, quote verification); no dependency on any single vendor's tools.
- **Key invariants:** one folder, one job; numbering encodes order; every step has a contract; factory and product kept apart; every step ends in a check; each step reads only what it needs (~8,000 tokens); one home per fact; status lives on disk; new units are created by copying a template.
- **Trust boundary:** real-time multi-agent collaboration, high-concurrency multi-user serving, and automated mid-pipeline branching still need framework code; the method is a paper plus a skill package, with no claim of a controlled-experiment backing (a third-party write-up also notes the paper's authors admit there is "no controlled evidence that it works better than one long chat"); a thing done twice is not worth a workspace.
- **Popularity chart:** the star-history growth-curve link returned 403 when checked (api.star-history.com rate-limited that day), so no chart is attached here; the popularity figures use the hotskills.dev ranking, the measured GitHub repo page and the Medium column (see "Why this pick").

## Install & usage

```bash
# Claude Code
git clone https://github.com/RinDig/icm-architect.git ~/.claude/skills/icm-architect

# Codex (or .agents/skills/ inside a project)
git clone https://github.com/RinDig/icm-architect.git ~/.agents/skills/icm-architect

# Or install in one line with the skills CLI
npx skills add https://github.com/rindig/icm-architect --skill icm-architect

# Common prompts:
# "ICM this" / "structure this for agents" / "build me a workspace for X"
# "map this repo" / "audit this folder" / "what would a change hit"
```

- **Prerequisites:** Claude Code, Codex, Gemini CLI, Hermes Agent, Cursor, GitHub Copilot or any model that can read files; the folder must keep the name `icm-architect` (a skill's name must match its folder); Python 3 is optional, only for the `_tools/` scripts.
- **How to use:** clone into your agent's skills folder → tell your agent "ICM this" (build) or "audit this folder" (restructure) → answer a few questions (what's the repeating unit, walk through one run, where do you check, what stays the same every run, what does "done" look like) → get a workspace of numbered folders, contracts and checkpoints → accept it with the walk test.
- **Note:** one copy in `~/.agents/skills/` serves both Codex and Gemini CLI, and Hermes can be pointed at it; in Claude apps, zip the folder (the folder itself is the zip root) and upload it under Customize → Skills; don't build a workspace for a thing done twice; confirm the workspace is tracked or backed up before a restructure.

## Source & links

- Source repository: https://github.com/RinDig/icm-architect
- Author: RinDig
- Publisher: solo maintained (method paper by Jake Van Clief & David McDermott)
- License: MIT
- Measured references: GitHub repo page https://github.com/RinDig/icm-architect (2026-12-08 00:56 UTC: 8,821 stars, 819 forks, 124 watchers; created 2026-07-18T14:11:04Z; 13 commits; current commit 8bc2f56; 0 releases); last-7-day popularity: hotskills.dev weekly rising list (updated 2026-12-08): #2 (up 324), +258.3% / 7 days; Medium column "Day 298" (2026-12-07): 7,445 stars that day, +2,723 stars in a single day, "today's fastest climber"; star trajectory: ~2,400 a week ago (derived from +258.3%) → ~8,600 on 2026-12-07 (hotskills) → 8,821 measured on 2026-12-08; status: actively maintained (13 commits, a small and focused single-skill repo)

## Douyin copy

- 标题：不用多智能体框架，一个文件夹就够了
- 正文：icm-architect 是个把文件夹变成智能体架构的 skill：编号文件夹管顺序、层级管上下文、Markdown 文件管状态，一个 agent 在对的时间读对的文件，就顶一个多智能体框架。一周涨了 258%，已经 8,821 星，源码在 RinDig/icm-architect。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #文件夹即架构
- 发布由用户手动操作。

## YouTube copy

- Title: Folders Are the Agent Architecture
- Description: icm-architect turns any process, idea or problem into an ICM workspace: numbered folders carry the sequence, hierarchy scopes context, plain Markdown carries state — one agent reading the right file at the right moment does the work of a multi-agent framework. Up 258% this week, 8,821 stars. Source: RinDig/icm-architect.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #AgentArchitecture
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2130110699409899638) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-08; star counts and other popularity data are measured on the recommendation date (2026-12-08) and keep growing — check the repository page for live numbers.*
