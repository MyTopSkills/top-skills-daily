# Ep. 22 · Elephant-Goldfish Model (2026-11-14)

**Repository:** https://github.com/google/elephant-goldfish-model
**Category:** Official Collections & Specials
**Date:** 2026-11-14

**Summary:** An agent skills plugin open-sourced by Google — it makes a coding agent write the design doc before it writes the code: the Elephant remembers everything and writes the design, the Goldfish remembers nothing and only picks holes in the design.

> Note: EGM was created on 2026-09-13, not a new release this week; but it is accelerating up the charts this week and is one of the hottest agent skills of the last two weeks, so it was picked under the "hottest in the last two weeks" rule. None of the previous 21 episodes covered a spec-driven skill like this — "design first, then a zero-context review panel reviews the design" — so there is no overlap.

## Why this pick

- **Stars (measured on the GitHub repo page, 2026-11-14 00:57 UTC): 18,624 stars, 1,388 forks, 76 watchers**; license Apache-2.0; created 2026-09-13, 202 commits.
- **Accelerating this week:** ~8,800 stars on 2026-11-01 → ~13,400 stars on Nov 8 → 15,225 stars on Nov 9 (GitHub API, 02:22 UTC) → 17,558 stars on Nov 11 → **18,624 stars as of Nov 14**. GitHub Trending weekly: **+5,560 stars this week**, in the weekly top 5; 4,738 stars gained in five days, Nov 6–11 (whatstrending.ai AI Repo Acceleration Report).
- **Official release cadence:** Google Open Source Blog announced it on 2026-10-22; v0.1.0 released 2026-10-27, v0.1.1 released 2026-11-06.
- **Dense community coverage:** Nov 8–13 brought a full hands-on tutorial from AI Frontier Post and several in-depth analyses on Medium / FourWeekMBA / The Metaverse Guy; Shubham Saboo (@Saboo_Shubham_) posted on X on Nov 8 calling it "Google's new open-source plugin for AI coding agents". All around the same contrast — "the Elephant remembers everything, the Goldfish remembers nothing, and that is exactly why it can find the flaws".
- **Why this one over other hot repos this week:** anthropics/skills (already covered in Ep. 19), mattpocock/skills (Ep. 15), and cloudflare/security-audit-skill (Ep. 1) are all covered already; addyosmani/agent-skills (+3,502 stars this week) is a collection from February 2026 that was already evaluated in Ep. 21 and is not being repeated yet. EGM is the **only unfeatured pure skill plugin** near the top of this week's Trending list, and its "design first + zero-context review" approach is an angle no previous episode covered.

## What it does

EGM solves one core problem: **the faster AI writes code, the faster it gets things wrong**. One session interviews requirements, writes the design, and writes the code, and its context fills up with its own guesses and conversation biases — the model starts treating its own wrong assumptions as true (the authors call this "context collapse"); and agents default to skipping design and going straight to code, only to discover later that the architecture went in the wrong place. EGM's answer is to turn "design" and "review" into two roles with completely opposite memory states, plus a fixed workflow:

- **Elephant:** A deep-context session holding the project history, requirements, past decisions, and a map of the codebase. It interviews you, debates trade-offs, and drafts the design doc. It remembers everything, but **never writes code**.
- **Goldfish:** A panel of zero-context subagent reviewers who only receive the finished design doc and the source material it cites, with no idea how the design was debated — so they can catch the implicit assumptions and blind spots that "the writer assumes you know, but the reader actually doesn't". Each Goldfish scores against one review rubric.
- **You:** The human stays the decision-maker: resolving trade-offs, approving the design, deciding what gets built; reviews don't replace testing, and they don't replace human judgment.
- **7 skills (all under `skills/`, each a SKILL.md + reviewer persona + document standards):**
  1. `egm-brainstorm` — brainstorming: the Elephant first anchors the core assumptions, then sends in 7 Goldfish from different angles to shoot down the ones that don't hold up, producing `concepts_brief.md`.
  2. `egm-draft` — drafts the design doc section by section, pausing after each section to wait for your feedback in chat, producing `docs/designs/FEATURE.md`.
  3. `egm-review` — a five-stage review pipeline (see the Architecture section), 8 reviewers in sequence, with a human confirmation gate at the end of each stage.
  4. `egm-review-loop` — dispatches a configured panel of reviewers concurrently, customizing the panel for a specific review task.
  5. `egm-resolve` — interactively works through review findings, agrees on changes, and lands them as patches.
  6. `egm-drift-report` — compares the checked-in design docs and README against the current code item by item, reporting where things have drifted (design docs rot once written; the moment code changes, the doc is out of date).
  7. `egm-bootstrap` — bottom-up, recursively generates documentation for an existing codebase, giving later agents a map to onboard with.
- **60-second quick start:** You don't need the full flow — run `/egm:egm-review docs/designs/webhooks.md` directly against an existing doc and a fresh reviewer checks the design, clarity, fit with the code, and implementation plan on the spot; or run `/egm:egm-drift-report docs/designs/` to sweep a whole design-doc directory for drift at once.
- **Hard rules (written into the skill):** Goldfish reviews must use a brand-new subagent context; if the host agent cannot create a brand-new subagent context, EGM stops the review outright — a review that "pretends not to have seen it" inside the same context doesn't count as a Goldfish review. Design docs are living, checked-in assets (`docs/designs/`), not long essays in the chat log.
- **Honest disclosure (in the repo's own words):** This is not a model — no weights to download, no new service, no API key to buy; it is a set of skills + reviewer personas + document standards that runs inside an agent session you already have (subscription or API fees still apply). The README states plainly that "this is not an officially supported Google product". Google says "thousands of Google engineers use it every day to ship production code" — that is Google's claim, with no independent verification; and there is **no published accuracy benchmark** proving it catches more defects than a conventional process.

## Typical use cases

1. **Design a new feature before building it:** For a feature that needs architecture trade-offs (e.g. what happens when webhook delivery fails, what to do when the same event arrives twice), run `/egm-brainstorm` to argue it out first, then `/egm-draft` to write the design section by section, and only let the coding agent implement it after the review passes.
2. **Review an existing design before a release:** You already have a design doc or PR plan — run `/egm-review` once in 60 seconds and let reviewers who weren't part of the discussion cold-read it, catching vague requirements and unstated assumptions.
3. **Clean up documentation drift:** After a project has run for a few months, run `/egm-drift-report` to compare `docs/designs/` against the current code, flagging item by item whether the doc is stale or the code has wandered — then you decide which side to fix.
4. **Onboard onto an unfamiliar codebase:** Run `/egm-bootstrap` to generate a documentation map of the codebase bottom-up, so later agents read that map when they start instead of relying on verbal handovers.
5. **Review someone else's proposal:** Throw in someone else's design doc and use `/egm-review-loop` to assemble a panel (comprehension, design critique, implementation readiness…) for a structured review, landing the findings as an evidence-backed list to resolve one by one.

## Architecture

The repo README has no architecture or flow diagram (only text chapters like Install / Quickstart / How it works), so this report includes no repo architecture diagram. Architecture details live in the repo's `docs/designs/architecture.md` ("EGM Architecture & System Lifecycle", 2026-06-06), which contains a Mermaid sequence diagram (transcribed here as a text flow). The architecture itself is four decoupled subsystems + a five-stage pipeline:

- **L1 — skill layer (`skills/`):** 7 modular skills, runnable via slash commands or direct invocation (brainstorm / draft / review / review-loop / resolve / drift-report / bootstrap).
- **L2 — persona layer (`agents/`):** Stateless system prompts defining 8 Goldfish reviewers: Comprehension, Design Critic, Implementation Readiness, Codebase Auditor, Structural Validator, Style Editor, Inventive Catalyst, Synthesizer.
- **L3 — document standards layer (`resources/document_standards/`):** Versioned review rubrics that Goldfish reviewers score against; standards are separated from the skill implementation and can evolve independently.
- **L4 — living documentation layer (`docs/`):** User guides + technical design docs; once design docs are checked in, drift-report keeps monitoring them.
- **Five-stage review pipeline (the egm-review core, Stages 5 → 9):** ① Initial Zoom Out → ② Comprehension Test (can a reviewer who wasn't part of the design understand it?) → ③ Critic Review → ④ Intermediate Zoom Out → ⑤ Implementation Readiness Test; every stage ends with a human confirmation gate, and each stage allows at most 1 re-review.
- **End-to-end data flow (transcribed from the sequence diagram in the repo's architecture doc):**

```
You ──/egm-brainstorm──▶ Elephant (multi-angle ideation + shoot-downs) ──▶ concepts_brief.md
You ──/egm-draft───────▶ Elephant (drafts section by section) ──────────▶ docs/designs/FEATURE.md
You ──/egm-review──────▶ Goldfish review panel (zoom out → comprehension → critique → zoom out → readiness)
                          human confirmation gate after each stage, max 1 re-review per stage
                       ▶ review report + findings list (written to files, not stuffed into chat)
You ──/egm-resolve─────▶ work through findings one by one, agree on changes
You ──open PR──────────▶ design docs land with the code, merged together
You ──hand to coding agent──▶ implements from the approved design
      ▲
      └─ /egm-drift-report keeps comparing docs with code, reports drift when found
```

## Install & usage

```bash
# Claude Code (2.1.271+):
claude plugin marketplace add google/elephant-goldfish-model
claude plugin install egm@egm

# Codex CLI:
codex plugin marketplace add google/elephant-goldfish-model
codex plugin add egm@egm

# Antigravity CLI:
agy plugin install https://github.com/google/elephant-goldfish-model

# ChatGPT / Codex desktop: install the published EGM plugin from inside the app (desktop only).
# Open a fresh session after installing. See the repo setup guide for Claude Cowork / ChatGPT Work.
```

```text
# 60-second quick start: review an existing doc (use the /egm: prefix in Claude Code / Antigravity;
# pick the skill in the skill picker in Codex):
/egm:egm-review docs/designs/webhooks.md
/egm:egm-drift-report docs/designs/

# Full flow (new feature):
/egm-brainstorm Add webhook delivery to this project.   # argue out the direction → concepts_brief.md
/egm-draft                                              # draft section by section → design_draft.md
/egm-review design_draft.md                             # five-stage review, human confirmation each stage
/egm-resolve                                            # work through findings one by one
# After approval, let the coding agent implement from the design;
# design docs go into docs/designs/ and land with the code
```

- **Note:** Goldfish reviews require the host agent to be able to create a brand-new subagent context, otherwise the review stops outright; reviews don't replace testing or human judgment; there is no published accuracy benchmark; verified records in the repo (docs/verification): 16 native reviewers ran in sequence and passed cleanly on Antigravity CLI 1.4.5; 15 native reviewers completed on Codex 0.163.0, with two measured runs taking 573.13 seconds (~10 minutes for one full review cycle).

---

## Source & links

- Repo: https://github.com/google/elephant-goldfish-model
- Architecture doc: https://github.com/google/elephant-goldfish-model/blob/main/docs/designs/architecture.md
- Quick start: https://github.com/google/elephant-goldfish-model/blob/main/docs/getting_started.md
- Review skill: https://github.com/google/elephant-goldfish-model/blob/main/skills/egm-review/SKILL.md
- Website: https://egm.dev
- Source of the idea (Dave Rensin, original post): https://medium.com/@drensin/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874
- Google announcement (Google Open Source Blog, 2026-10-22): Introducing the Elephant-Goldfish Model plugin
- Hands-on tutorial (AI Frontier Post): https://aifrontierpost.com/articles/google-elephant-goldfish-model-hands-on-tutorial/
- License: Apache-2.0 (measured on the repo page, 2026-11-14; README notes it is "not an officially supported Google product")
- Language: the skill itself is Markdown (SKILL.md + reviewer personas + document standards); no model weights, no bundled service

## Douyin copy

- 标题：写代码前先让金鱼挑刺？一周涨5600星
- 正文：Google 开源的 EGM 插件，大象记全局写设计，金鱼零记忆审稿，写代码前先把设计文档审透。18,624 星，本周 GitHub Trending 周涨 5,560 星。源码：github.com/google/elephant-goldfish-model。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Google #ClaudeCode

## YouTube copy

- Title: Design Like an Elephant, Review Like a Goldfish | Top Skills Daily Ep. 22
- Description: Google's Elephant-Goldfish Model (EGM) makes your coding agent write the spec before it writes the code. The Elephant holds all project context and drafts the design; Goldfish reviewers read it with zero memory of the conversation and tear it apart. 18,624 stars, +5,560 this week on GitHub Trending. Source code: github.com/google/elephant-goldfish-model
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Google #ClaudeCode

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2121441736430133336) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-14) and keep growing — check the repository page for live numbers.*
