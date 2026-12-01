# Ep. 15 · mattpocock/skills (2026-11-07)

**Repository:** https://github.com/mattpocock/skills
**Category:** Coding & Productivity
**Date:** 2026-11-07

**Summary:** The public version of renowned TypeScript educator Matt Pocock's own `.agents` directory: a "skills pack for real engineers" that interrogates the requirements first, writes tests second, and reviews the architecture last — so Claude Code, Codex, and other coding agents work by real engineering discipline instead of vibe coding.

## Why this pick

- **The hottest skills repo on GitHub this week**: on 2026-11-07 the repo page showed **316,714 stars and 26,495 forks**; third-party tracker reporadar records **+9,241 stars in the past 7 days**; on Nov 4 it was GitHub's hottest repo of the day (311,419 stars), and on Nov 6 it gained +2,071 stars in a single day, #3 on the daily ranking.
- **It has passed React in stars**: on Oct 13 it had about 289K stars, already past React (about 251K stars); on Nov 1 it was 307,711 stars (+876 in a day), on Nov 7 it was 316,714 stars — about 9,000 new stars in a week, still climbing.
- **skills.sh install counts are just as striking**: as of Nov 6, the single skill `improve-codebase-architecture` had 1,206,178 installs, `systematic-debugging` 315,685 installs; `grill-me` already had about 1.3 million installs on Oct 13.
- **Community testing and discussion keep coming**: several outlets and reviews followed up this week (AI Parabellum's hands-on test on Oct 31, notatechguy's Nov 1 report on its daily-ranking win, a Medium article walking through the week's skill changes) — this is not a cold repo with only a star count.
- **Data sources and dates**: star count, fork count (26,495), watcher count (1,632), creation date (2026-02-03), commit count (553), release count (10), and license were all measured live on the GitHub repo page on 2026-11-07; the 7-day growth of +9,241 stars comes from reporadar, the single-day +2,071 stars and daily #3 from git-homed (2026-11-06), the 311,419 stars on Nov 4 from smartotics AI Daily, and the 307,711 stars and +876 in a day on Nov 1 from notatechguy; skills.sh install counts come from appsgit (2026-11-06 data) and a YouTube hands-on video (2026-10-13 data).

## What it does

mattpocock/skills is not one skill — it is a collection of **27 small skills** in two groups: Engineering (for writing code — 11 user-invoked + 9 model-invoked) and Productivity (general workflows — 5 user-invoked + 2 model-invoked). The README's premise is blunt: heavy process frameworks like GSD, BMAD, and Spec-Kit "take over the process — and take away control with it". This pack goes the opposite way — **small, easy to change, composable, usable by any model** — distilling decades of engineering experience into repeatable habits. The author first names four common ways agents fail, then gives a fix for each:

**1. Failure mode #1: the agent didn't build what you wanted → interrogate first (grill-me)**

The README quotes *The Pragmatic Programmer*: "Nobody knows exactly what they want." The most common failure is misaligned requirements. The fix is a **grilling session**: make the agent ask you questions round after round before it touches anything, until every branch of the design tree is settled.

- `/grill-me` (usable for non-code scenarios too): relentlessly questions a plan or design, offering a recommended answer each round, and writes no files until you confirm;
- `/grill-with-docs`: same questioning, but also builds the project's domain model — collecting terms into `GLOSSARY.md` and writing hard-to-explain decisions as ADRs;
- The shared primitive behind them is `/grilling`, reused by `triage`, `wayfinder`, and `improve-codebase-architecture`.

**2. Failure mode #2: the agent is too wordy → build a shared language**

A fresh agent doesn't know the project's jargon, so it uses 20 words for a 1-word idea. The fix is a **GLOSSARY.md shared glossary**: the README gives a real example — BEFORE: "There's a problem when a lesson inside a section of a course is made 'real' (given a filesystem location)", AFTER: "There's a problem with the materialization cascade". One sentence says it clearly, and every session after that benefits: consistent naming, a codebase easier for the agent to navigate, and fewer tokens spent thinking.

**3. Failure mode #3: the code doesn't run → add a feedback loop (TDD + debugging)**

Even with aligned requirements, an agent can still produce bad code — the root cause is no runtime feedback. The fix is the standard feedback-loop trio: static types, browser access, and automated tests.

- `/tdd`: red-green-refactor, one vertical slice at a time — write the failing test first, then make it green;
- `/diagnosing-bugs`: a disciplined debugging loop with stage gates — first make the bug reproducible (turn it red) → minimize → hypothesize → verify with instrumentation → fix → regression test;
- `/code-review`: two parallel sub-agents review the diff on two axes — whether it follows repo conventions (with a Fowler code-smell baseline) and whether it faithfully implements the original issue/spec;
- `/pr`: prescribes the shape of a PR body — a minimal visual summary, before/after evidence, and a merge-risk judgment (one-way or two-way door, blast radius).

**4. Failure mode #4: the code rots into a mess → care about architecture every day**

Agents make writing code faster — and make software entropy grow faster too. The fix is to build "caring about design" into every layer:

- `/improve-codebase-architecture`: scans the codebase for chances to "deepen modules", presents candidates in a visual HTML report, then grills each one to decide whether to do it; the README suggests running it every few days, and warns it is an investigation, not a rescue — it can find real problems in an old codebase, but it won't untangle the mess for you;
- `/to-spec`: first asks which modules you touched, then turns the current conversation into a spec and files it in the issue tracker;
- `/to-tickets`: splits a plan/spec/conversation into a set of tracer-bullet tickets, each declaring its blocking edges, written to local files or as real tracker links;
- `/implement` and `/implement-spec`: drive implementation from tickets, running `/tdd` at the agreed seams and `/code-review` at the end; the latter takes the whole spec as a task graph, with multiple implementation sub-agents working the ready frontier in parallel;
- `/wayfinder`: for work too big for one session, first draw a map of decision tickets and resolve them one by one until the path is clear;
- `/retro`: after a session, suggests improvements to the agent environment (navigation, automatic checks, coding standards, steering files, tools), worst problems first.

**5. The Productivity group: not just code**

- `/handoff`: compresses the current conversation into a handoff document so another agent can pick up where you left off;
- `/teach`: uses the current directory as a stateful teaching workspace, teaching you a new skill or concept over multiple sessions;
- `/to-questionnaire`: turns a decision you can't make alone into a Markdown questionnaire to send to the person who can decide, to fill in asynchronously;
- `/wait-what`: triggers immediately when a message is unclear — the agent re-explains it in plain words, using the vocabulary from your `GLOSSARY.md`;
- `/ask-matt`: a router that helps you ask "which skill/process should I use for this situation";
- `/wizard`: generates an interactive bash wizard that walks a human step by step through things only a human can do (provisioning infrastructure, setting up credentials, navigating an unfamiliar third-party console, doing a one-off migration).

**6. Two trigger styles**: user-invoked skills only run when you type the command — they do the orchestration; model-invoked skills can be called by you or the agent, and they install reusable discipline. A user-invoked skill may call model-invoked skills, but never another user-invoked skill.

**Honest limitations**: AI Parabellum's hands-on test on Oct 31 (Claude Code v2.1.312 + skills v1.3.2, a small project, a single run) found the skills did not produce more correct code than bare Claude Code — they were slower and more expensive instead; the most useful one was `/grill-me`, provided you actually read its answers instead of accepting them wholesale. The README itself offers no benchmarks or third-party audit proving how much time it saves — star counts measure attention, not guaranteed results.

## Typical use cases

1. **Requirements are still fuzzy — don't rush to code**: run `/grill-me I want to add team accounts` first, let the agent ask round after round with a recommended answer each time, and only start once every branch of the design tree is settled — so you don't finish and realize "that's not what I wanted at all".
2. **Setting the rules for a new project**: `/grill-with-docs` questions you while building `GLOSSARY.md` and ADRs, so the agent's wording, naming, and navigation follow your terms from then on — and it gets cheaper in tokens the more you use it.
3. **A stubborn bug**: `/diagnosing-bugs` reproduces first, then minimizes, then tests hypotheses — the fix must come with a regression test as a safety net, instead of letting the agent guess.
4. **Regular checkups for old code**: run `/improve-codebase-architecture` every few days, read the HTML report, and pick one or two "deepen the module" opportunities — stopping the agent from writing the code into a bigger mess.
5. **Splitting big work and running it in parallel**: `/to-spec` produces a spec → `/to-tickets` cuts it into tickets with blocking edges → `/implement-spec` has multiple sub-agents implement in parallel, with `/code-review` at the end.

## Architecture

The repo README has **no architecture diagram in the traditional sense** (only a skills.sh badge image at the top; since no verifiable direct link to an architecture diagram was available, this episode has no image — the architecture is explained in words below):

```
Your task / one-sentence request
        │
        ▼
┌─ Routing layer: /ask-matt ─────────────────────────┐
│  Ask "which skill should I use right now" and get   │
│  routed to the matching user-invoked skill           │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Orchestration layer: user-invoked skills (only run   │
│  when you type the command) ─────────────────────────┐
│  grill-me / grill-with-docs / to-spec / to-tickets /  │
│  implement / implement-spec / wayfinder / triage /    │
│  improve-codebase-architecture / retro / handoff /    │
│  teach / to-questionnaire / wait-what / setup          │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Discipline layer: model-invoked skills (you or the   │
│  agent can call them) ───────────────────────────────┐
│  grilling (the questioning primitive) / tdd /         │
│  diagnosing-bugs / domain-modeling / codebase-design  │
│  / code-review / pr / prototype / research / wizard / │
│  writing-for-agents                                   │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Shared context layer ─────────────────────────────┐
│  GLOSSARY.md (shared terms) / ADR (architecture      │
│  decision records) / PRODUCT.md / issue tracker       │
│  (tickets and blocking edges)                         │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Feedback-loop layer ──────────────────────────────┐
│  Static types + browser access + automated tests      │
│  (red-green-refactor); /code-review reviews the diff  │
│  on two axes; /retro reviews and improves the setup   │
└─────────────────────────────────────────────────────┘
```

The key idea is "**small skills + composable + align first, then build**": instead of one heavy framework taking over the process, engineering habits are split into 27 small files (one `SKILL.md` per skill, with YAML frontmatter declaring when it auto-triggers); user-invoked skills orchestrate, model-invoked skills install discipline, and a shared glossary makes the agent understand your project better the more you use it; the feedback loop (types, tests, reviews) makes sure the agent isn't writing blind.

## Case study: third-party test — /grill-me really asked 20 questions (AI Parabellum, 2026-10-31)

AI Parabellum tested the most popular skills with Claude Code v2.1.312 + skills v1.3.2 on a small store project (single run, Sonnet model):

- `/grill-me`: **asked 20 numbered questions in 3 rounds**, each round with a recommended answer, and **wrote no code at all before confirmation** — the review called it "the most useful one", provided you actually read its answers instead of accepting them wholesale;
- `/tdd` and `/diagnosing-bugs` are for "work where getting it wrong really costs you": the review's advice is to start the next fuzzy task with `/grill-me` and save `tdd` and debugging for the critical parts;
- Another YouTube hands-on test (Day 8/30 series, 2026-10-22 data): `/grill-me` asked 8 questions before writing code, `/tdd` went 7 tests green on the first run, and `/diagnosing-bugs` reproduced and fixed a real 1-paisa GST rounding bug.

Sources: AI Parabellum, "Matt Pocock's Skills for Claude Code: Tested Review" (tested 2026-10-31); YouTube, "Stop Vibe Coding: Grill Me, TDD and Debugging Skills for AI Agents | Day 8/30". All figures are from the original third-party tests, unchanged; the reviews also honestly note the skill pack is slower and pricier on small projects — see the "Honest limitations" section.

## Install & usage

```bash
# 1. Get the skills (pick one: the plugin auto-updates, or skills.sh copies editable files — don't install both, or you'll get two copies)
# Claude Code (plugin, auto-updates by default)
claude plugin install mattpocock-skills@claude-plugins-official

# Codex
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock

# GitHub Copilot (CLI / VS Code)
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock

# Gemini CLI (updates manually — run both lines)
gemini skills install https://github.com/mattpocock/skills.git --path skills/engineering
gemini skills install https://github.com/mattpocock/skills.git --path skills/productivity

# Other agents (Cursor / OpenCode / Windsurf / Amp / Pi, etc.)
npx skills@latest add mattpocock/skills -a <agent>

# 2. Configure once per repo (pick the issue tracker, triage labels, where docs go)
/setup-matt-pocock-skills

# 3. Start using them
/grill-me I want to add team accounts          # interrogate the requirements first
/grill-with-docs Refactor the payments module  # interrogate + build glossary and ADRs
/tdd Write the failing test first, then implement  # red-green-refactor
/improve-codebase-architecture     # scan the architecture regularly, get an HTML report
/ask-matt                          # not sure which one — ask it first
```

---

*Data verified on 2026-11-07: stars (316,714), forks (26,495), watchers (1,632), creation date (2026-02-03), commit count (553), release count (10), and license (MIT) were all measured live on the GitHub repo page that day; the 7-day growth of +9,241 stars comes from reporadar, the single-day +2,071 stars and daily #3 from git-homed (2026-11-06), the 311,419 stars on Nov 4 from smartotics AI Daily, and the 307,711 stars and +876 in a day on Nov 1 from notatechguy; skills.sh install counts come from appsgit (2026-11-06 data: improve-codebase-architecture 1,206,178 installs, systematic-debugging 315,685 installs) and a YouTube hands-on video (2026-10-13 data: grill-me about 1.3 million installs); the 27 skills' groupings, the four failure modes and their fixes, the GLOSSARY.md before/after example, the install commands, and the two-trigger-style rule are all from the repo README as of that day; the test figures come from AI Parabellum (2026-10-31) and the YouTube Day 8/30 hands-on video; the README has no traditional architecture diagram, so this episode has no image and the architecture is explained in words.*

---

## Douyin copy

标题：31万星技能包：先逼AI闭嘴提问

正文：mattpocock/skills 是 Matt Pocock 亲用的 27 个技能：先 /grill-me 拷问需求、再 /tdd 写测试、定期扫架构防代码腐烂。11 月 7 日实测 316,714 星，MIT 开源，源码在 mattpocock/skills。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #编程提效

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: 316K Stars: This Skill Makes Your Agent Ask Before It Codes

Description: mattpocock/skills is Matt Pocock's own agent skills pack: 27 small, composable skills that grill requirements first (/grill-me), test first (/tdd), and scan architecture regularly. Verified Nov 7, 2026: 316,714 stars. Source: github.com/mattpocock/skills, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #Coding

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-07) and keep growing — check the repository page for live numbers.*
