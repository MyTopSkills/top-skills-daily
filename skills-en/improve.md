# Ep. 21 · improve (2026-11-13)

**Repository:** https://github.com/shadcn/improve
**Category:** Coding & Productivity
**Date:** 2026-11-13

**Summary:** An agent skill open-sourced by shadcn (author of shadcn/ui) — your strongest model audits the codebase and writes an executable improvement plan, then a cheaper model executes it; the advisor never touches a single line of source code. The plan is the product.

> Note: improve was created on 2026-06-10, not a new release this week; but it climbed to #4 on GitHub Trending daily this week with ~1,600 new stars, making it one of the hottest agent skills of the last two weeks, so it was picked under the "hottest in the last two weeks" rule. None of the previous 20 episodes covered a division-of-labor skill like this — "audit produces a plan, cheap model executes" — so there is no overlap.

## Why this pick

- **Stars (measured on the GitHub repo page, 2026-11-13 00:58 UTC): 11,546 stars, 467 forks, 33 watchers**; license MIT; created 2026-06-10, 23 commits.
- **Accelerating this week:** 10,714 stars on 2026-11-11, reaching #4 on GitHub Trending daily (+333 stars that day); 11,135–11,150 stars on 2026-11-12 (+361 stars that day); 11,546 stars as of 2026-11-13 — **about 800 new stars in the last two days**, +1.6k stars in week 46 (Nov 9–15) (gittrend.io).
- **Installs confirm the heat:** hotskills.dev shows +23.3% over 7 days; about 37,500 installs on skills.sh.
- **Dense community coverage:** on Nov 11–12, several hands-on articles appeared on Medium, DEV, AI Frontier Post and others (AI Frontier Post ran a full hands-on: every command actually executed on 2026-11-11), all around the same contrast — "the most expensive model only thinks, the cheapest model does the work".
- **Why this one over other hot repos this week:** janestreet/agent_skills, which gained more this week, was already covered in Ep. 20, and addyosmani/agent-skills (a collection from February 2026) doesn't fit the "new + hot" priority; improve is the **only unfeatured pure skill** near the top of this week's Trending daily list, and its "strong model plans, weak model executes" division of labor is an angle no previous episode covered.

## What it does

improve solves one core problem: **good models are expensive, and cheap models are unreliable**. Let a strong model edit code directly and the bill is scary; let a cheap model run free and it edits the wrong things. shadcn's answer is to hard-code a division of labor into a skill — the strong model only does the part where judgment is worth the most (understanding the codebase, deciding what's worth doing, writing specs), execution goes to a cheap model, and what connects them is a **self-contained plan document**:

- **Recon (map the territory):** First draw the full picture of the repo — tech stack, code conventions, the exact build / test / lint commands, which become the verification gates in every plan. It also reads intent documents (ADRs, PRDs, `CONTEXT.md`, `DESIGN.md`, `PRODUCT.md`) so settled trade-offs are never re-reported as problems, and direction suggestions stay anchored to the product's stated intent.
- **Audit (nine parallel audit categories):** Parallel subagents cover nine categories: correctness, security, performance, test coverage, tech debt, dependencies & migrations, developer experience, documentation, and direction (feature suggestions — every one must cite evidence from inside the repo, no generic platitudes). Each finding carries `file:line` evidence, impact, effort, and confidence.
- **Vet (de-duplicate by self-check):** Subagents tend to over-report, so the advisor re-reads every cited location in person and shows it to you — false positives are dropped, misattributed causes are corrected, and rejected findings are recorded (so they don't come back next time).
- **Prioritize (rank by value for money):** Findings are ranked in a table by leverage (impact ÷ effort, weighted by confidence), and you pick which ones deserve to become plans.
- **Plan (write plans, not code):** Each selected finding becomes a standalone file in `plans/`, with an index, a recommended order, and a dependency graph. Plans are written for "the weakest executor" — a model that never saw the advisor session, possibly a much smaller one, can still follow them.
- **Three hard requirements for an executable plan:** ① **Self-contained**: all context is inlined — exact file paths, excerpts of current code, repo conventions and example files, verified commands, no "as described above"; ② **Verification gates**: every step ends with a command and an expected output, so "done" is machine-checkable and the executor never has to judge success itself; ③ **Hard boundaries**: an explicit out-of-scope list and STOP conditions — "if X doesn't match the plan, stop and report" — instead of letting a small model improvise; every plan is also stamped with the git commit it was written against, and a mechanical drift check runs before execution.
- **Closing the loop:** A plan isn't written and thrown away: `execute <plan>` dispatches a cheap model to execute it in an isolated git worktree, then reviews it like a tech lead — re-running every done criterion, checking scope compliance, reading the diff line by line against intent — with three outcomes: approve (you still decide whether to merge), send back for revision (max 2 rounds), or block and refine the plan; `reconcile` refreshes the backlog: verifying completed work still holds, investigating blocked items and rewriting them around obstacles, updating drifted plans, and retiring findings someone already fixed by hand. Adding `--issues` also turns plans straight into GitHub issues, so any agent or person can pick them up inside an existing workflow.
- **Hard rules (written into the skill):** Never modify source code itself (the only write is `plans/`); never run commands that mutate the working tree (read-only analysis); never reproduce secret values (only the location and credential type, plus a suggestion to rotate); if you ask it to implement something, it refuses and points you at the plan (or suggests `execute`).

## Typical use cases

1. **Taking over a legacy codebase:** On day one of a new project, run `/improve deep` — all nine audit categories sweep once, ranked by value for money, so you fix high-impact, low-effort items first and then decide which tech debt deserves scheduling.
2. **One last sweep before a release:** Before opening a PR, run `/improve branch` to audit only what the current branch changed, and paste the evidence-backed findings table straight into the PR description.
3. **Scheduling tech debt:** Run `/improve` once a week to separate "worth doing" from "not worth doing", and let reconcile keep the backlog fresh automatically instead of tracking it by hand.
4. **A money-saving division of labor:** For a budget-limited team — the strong model runs audits and writes plans a few times a month, and the cheap model does all the daily execution, keeping both the bill and the quality in check.
5. **Finding direction for a project:** `/improve next` skips the old findings and only gives feature suggestions — every suggestion must be backed by evidence from inside the repo, no "add an AI chat box" platitudes.

## Architecture

The repo README has no architecture or flow diagram (only text chapters like Install / Usage / How it works), so this report includes no repo architecture diagram. The skill's architecture is the Agent Skills spec's three-layer structure, plus a closed "audit → plan → execute → review" pipeline:

- **L1 — skill definition layer:** `skills/improve/SKILL.md` (with frontmatter name and description, trigger words and usage), which the agent uses to discover and route to it; `references/` in the same directory holds reference material.
- **L2 — instruction layer (five-step pipeline):** Recon → Audit (9 categories, parallel subagents) → Vet (advisor reviews each finding) → Prioritize (leverage-ranked table) → Plan (one file per finding in `plans/`, plus an index and dependency graph).
- **L3 — execution & closing-the-loop layer:** `execute` (isolated worktree + cheap model executes + tech-lead-style review, approve / send back / block) → `reconcile` (verify / unblock / refresh drift / retire) → `--issues` (plans become GitHub issues).
- **The README's own ASCII flow diagram is the real architecture diagram (quoted verbatim):**

```
you          →  /improve                    (expensive model, advises)
plans/       →  001-fix-n-plus-one.md       (self-contained specs)
other agent  →  implements, tests, ships    (cheap model, executes)
```

```
You run /improve
      │  Recon: map the tech stack, commands, and intent docs
      ▼
  Audit: 9 categories of parallel subagents sweep the whole repo,
         every finding carries file:line evidence
      │  Vet: advisor reviews each finding, drops false positives,
         records why rejected ones were rejected
      ▼
  Prioritize: rank by leverage → you pick → Plan: one file per finding in plans/
      │  execute: cheap model executes in an isolated worktree,
         review the diff and give a verdict
      │  reconcile: verify / unblock / refresh drift / retire
      ▼
  Plans land; merging is always your call
```

## Install & usage

```bash
# One-line install (any agent that supports the Agent Skills format):
npx skills add shadcn/improve
```

```text
# Typical first use:
# 1. Open your agent in the repo and run /improve (run /improve quick first to save money)
# 2. It maps the repo, finishes the audit, and hands back a findings table;
#    reply with the numbers you want planned, e.g. "plan 1, 3 and 5"
# 3. Plans land in plans/: one file per finding + index and recommended order — read them before using
# 4. Hand a plan to any agent ("implement plans/001-*.md"), or let the skill run it itself:
#    /improve execute 001 — a cheap model executes in an isolated worktree,
#    reviews, and gives a verdict; merging is your call
# 5. Next session, run /improve reconcile to clean up the backlog: verify what landed,
#    refresh drifted plans, unblock stuck ones
```

- **Common commands:** `/improve` (full audit) `/improve quick` (hot spots only) `/improve deep` (exhaustive) `/improve security` (or perf / tests / bugs etc. to focus on one category) `/improve branch` (current branch only) `/improve next` (feature suggestions) `/improve plan <description>` (skip the audit, write a spec directly) `/improve review-plan <file>` (critique an existing plan); all accept `--issues` to also file them as GitHub issues.
- **Note:** The repo's last push was 2026-09-12 — the rules are stable, but idioms for newer frameworks will have to wait for a later update; each plan is stamped with the git commit it was written against, and a drift check runs before execution.

---

## Source & links

- Repo: https://github.com/shadcn/improve
- Skill file: https://github.com/shadcn/improve/blob/main/skills/improve/SKILL.md
- Hands-on tutorial (AI Frontier Post, 2026-11-11): https://aifrontierpost.com/articles/shadcn-improve-agent-skill-codebase-audit-tutorial/
- Trending coverage (Medium, 2026-11-12): https://medium.com/@abhinav.dobhal/this-weeks-top-github-ai-repos-put-coding-agents-to-work-auditing-code-26579d841458
- License: MIT (measured on the repo page, 2026-11-13)
- Language: the skill itself is Markdown (SKILL.md + references); no dependencies, no bundled scripts

## Douyin copy

- 标题：强模型只审代码不干活？一周涨1600星
- 正文：shadcn 开源的 improve 技能，让最强的模型审代码、写计划，再交给便宜模型去执行，自己绝不动源码。11,546 星，本周登上 GitHub Trending 日榜第 4。源码：github.com/shadcn/improve。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #shadcn #ClaudeCode

## YouTube copy

- Title: Your Best Model Audits, Your Cheapest Executes | Top Skills Daily Ep. 21
- Description: shadcn's improve skill turns your strongest model into a senior advisor: it audits any codebase across nine categories and writes self-contained plans with verification gates — then a cheaper model executes them. It never touches your source code. Source code: github.com/shadcn/improve
- Tags: #TopSkillsDaily #AIAgent #OpenSource #shadcn #ClaudeCode

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2121441011406701045) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-13) and keep growing — check the repository page for live numbers.*
