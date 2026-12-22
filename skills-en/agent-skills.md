# Ep. 59 · agent-skills (2026-12-21)

**Repository:** https://github.com/addyosmani/agent-skills
**Category:** Coding & Productivity
**Date:** 2026-12-21

**Summary:** Why does AI code keep breaking? Addy Osmani packaged senior-engineer discipline into 26 skills — define, plan, build, verify, review, ship — with a verification gate at every step. No evidence, not done.

## Why this pick

- **Hot:** GitHub API measured 2026-12-21: **125,937 stars**, 13,129 forks; whatstrending.ai snapshot (2026-12-21): **+1,348 stars in one week** (2026-12-14 → 12-21, 193/day), +6,537 in 30 days — the #5 gainer among skill repos that week, and the fastest gainer not already featured here (the top four were Taste Skill, Humanizer, last30days and ffmpeg-skill).
- **New:** latest commit 2026-12-19 bumped the plugin to **0.6.20**; the project is still iterating fast (a11y, evals and constraint-driven-development fixes in the same batch).
- **A universal pain point:** in the README's words, AI coding agents default to the shortest path — skipping specs, tests, security reviews and the practices that make software reliable. This pack encodes when to write a spec, what to test, how to review and when to ship as workflows the agent must follow.

## What it does

"Production-grade engineering skills for AI coding agents": 26 skills (25 lifecycle skills plus the `using-agent-skills` meta-skill), 10 slash commands, 5 specialist personas and 7 reference checklists. Skills are plain Markdown and install into 70+ agents — Claude Code, Cursor, Codex, Copilot, Gemini CLI and more.

- **10 commands mapped to the lifecycle:** `/spec` (spec before code), `/plan` (small, atomic tasks), `/build` (one slice at a time), `/test` (tests are proof), `/constraints` (decide the quality bar once, enforce it everywhere), `/review` (improve code health), `/webperf` (measure before you optimize), `/a11y` (accessibility audit), `/code-simplify` (clarity over cleverness), `/ship` (faster is safer).
- **`/build auto`:** once the spec exists, approve the plan once and it implements every task autonomously — removing the human stepping between tasks, not the verification: every task is still test-driven and committed individually, and it pauses on failures or risky steps.
- **Skill anatomy:** frontmatter (name + description with trigger conditions) → Overview → When to Use → Process → Rationalizations (excuses plus rebuttals) → Red Flags → Verification (evidence requirements). Design principles: process not prose, anti-rationalization, verification is non-negotiable ("seems right" is never sufficient), progressive disclosure to keep token use minimal.
- **Auto-activation:** designing an API triggers `api-and-interface-design`, building UI triggers `frontend-ui-engineering` — no need to invoke skills by name.
- **Standout skills:** `interview-me` (one question at a time until ~95% confidence), `spec-driven-development` (PRD before code), `constraint-driven-development` (writes CONSTRAINTS.md and catches agents silencing checks to get green), `doubt-driven-development` (adversarial review of every non-trivial decision), `code-review-and-quality` (five-axis review, ~100-line changes), `security-and-hardening` (OWASP Top 10), `performance-optimization` (Core Web Vitals first).
- **Google engineering culture:** concepts from *Software Engineering at Google* and Google's engineering practices guide — Hyrum's Law, the Beyonce Rule and test pyramid, change sizing and review speed norms, Chesterton's Fence, trunk-based development, Shift Left and feature flags.

## Use cases

1. **Starting a feature:** `/spec` writes the PRD (objectives, commands, structure, code style, testing, boundaries), then `/plan` breaks it into small tasks — no giant first dump of code.
2. **Moving fast without losing control:** `/build auto` runs the approved plan autonomously, TDD and one commit per task, pausing on failures.
3. **Fixing a bug:** `debugging-and-error-recovery` five-step triage — reproduce, localize, reduce, fix, guard.
4. **Before merging:** `/review` five-axis review plus security-auditor / test-engineer personas for targeted checks.
5. **Before launch:** `/webperf` and `/a11y` audits, then `/ship` for pre-launch checklists, feature-flag lifecycle and rollback procedures.

## Architecture

The README carries an ASCII flow diagram (DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP with the matching commands) and a skill-anatomy diagram; there is no separate architecture image. In the repo's own structure:

```
        DEFINE       PLAN        BUILD       VERIFY      REVIEW       SHIP
        Idea    ───▶ Spec   ───▶ Code   ───▶ Test   ───▶  QA    ───▶  Go
        Refine       PRD         Impl        Debug       Gate        Live
        /spec        /plan       /build      /test       /review     /ship
```

- **Shared core:** `skills/` (26 portable SKILL.md workflows) plus `agents/` (5 personas) and `references/` (7 checklists), carried by whole-repo installs.
- **Host adapters:** Claude Code (`.claude/commands/`, plugin marketplace, hooks), Gemini CLI (TOML commands), Antigravity, Codex (`.codex-plugin/`, reads `skills/` directly), Copilot CLI; tools without an adapter copy the shared `skills/` core into their native location.
- **Contributor tooling:** `scripts/`, `evals/` (26 routing case files) and CI workflows for validation.

## Install / usage

```bash
npx skills add addyosmani/agent-skills            # install all 26 skills (70+ agents)
npx skills add addyosmani/agent-skills --list     # browse before installing
```

- Claude Code marketplace: `/plugin marketplace add addyosmani/agent-skills` then `/plugin install agent-skills@addy-agent-skills` (use `/agent-skills:review` where a built-in has the same name).
- Codex: `codex plugin marketplace add addyosmani/agent-skills` then `codex plugin add agent-skills@agent-skills`; invoke with `@spec-driven-development` in chat.
- Single skill: `npx skills add addyosmani/agent-skills --skill code-review-and-quality`.

## Data sources

- GitHub API measured 2026-12-21: addyosmani/agent-skills 125,937 stars, 13,129 forks, MIT, created 2026-02-15, latest commit 2026-12-19 (0.6.20).
- whatstrending.ai (2026-12-21 snapshot): +1,348 stars 2026-12-14 → 12-21 (193/day), +6,537 in 30 days, #5 weekly gainer among skill repos.
- GitHub README read 2026-12-21: 26 skills / 10 commands / 5 personas / 7 checklists, `/build auto`, skill anatomy and design principles, install paths.

## Douyin copy
- 标题：AI写代码，为啥总翻车？
- 正文：agent-skills 是 Addy Osmani 的生产级工程技能包：26 个技能管定义到发布全流程，每步有验证门槛，还有一张「借口反驳表」。125,937 星，一周涨 1,348 星，一条命令装进 70+ agent。源码在 addyosmani/agent-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #编程提效
- 发布由用户手动操作。

## YouTube copy
- Title: Why Does AI Code Keep Breaking?
- Description: agent-skills by Addy Osmani installs senior-engineer discipline into your coding agent: 26 skills across define, plan, build, verify, review and ship — every step gated on evidence. 125,937 stars, +1,348 in a week, one command for 70+ agents. Source: addyosmani/agent-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Coding

## Video & publishing

- X: https://x.com/ITopSkills/status/2134819117769318738
- Douyin: published manually
- YouTube: https://www.youtube.com/watch?v=Wcy4is4qrBg by the author (video files are not distributed with this repo)

*This page is the original 2026-12-21 daily report; star counts were measured on the recommendation date (2026-12-21) and keep growing — see the repository for live numbers.*
