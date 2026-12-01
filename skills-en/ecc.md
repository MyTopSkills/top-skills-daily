# Ep. 31 · ECC (2026-11-23)

**Repository:** https://github.com/affaan-m/ECC
**Category:** Coding & Productivity
**Date:** 2026-11-23

**Summary:** An operating system for your coding agent — 72 subagents, 328 skills, hooks, memory and security scanning in one install, so the agent works a fixed loop: plan → test → implement → review → verify → remember → improve.

## Why this pick

- **300K stars and still climbing:** measured on the GitHub repo page (2026-11-23 00:56 UTC): **309,031 stars, 45,464 forks**, MIT license; created 2026-01-18, 5,174 commits, 19 releases, current version 2.2.3 (2026-10-01).
- **One of the hottest of the last two weeks:** RepoTrending, measured 2026-11-22: +510 stars that day (daily rank #31), +4,919 this week (weekly #17), +21,797 this month (monthly #13); +44,397 stars in 60 days, with a "typical" star distribution (not a one-day spike).
- **Unique positioning:** it is not a single skill but a whole "agent harness performance optimization system" — the README has called it "The Agent Harness Operating System" since v2.0.0 (June 2026); one repo covers Claude Code, Codex, Qoder, Cursor, OpenCode, Gemini, Zed, Qwen, Kimi and 10+ other agent hosts.
- **Honest note:** per task rule 6, this pick is the hottest of the last two weeks, not a brand-new release — the repo was created in January 2026, with no major release recently (2.2.3 is from October 1); the heat comes from steady growth + November's skill discovery wave, with a single maintainer still shipping across 7 hosts every week.
- **Largest in its class:** unlike last episode's Superpowers (a methodology, 15 skills), ECC is the "everything included" route: 328 skills + 72 subagents + 99 commands + hooks + rules + a unified memory vault + security scanning — the most complete in the skills ecosystem by an order of magnitude.

## What it does

ECC solves this problem: a coding agent is not short on ability, it is short on a **repeatable engineering system** — every new task means re-explaining the workflow in the prompt, plans scattered across chat history, tests left to reminders, reviews done by the same context that wrote the code, and a full reconfiguration when switching tools. ECC installs that workflow into the agent once, making it the agent's default way of working.

- **Core work loop (quoted verbatim from the README):**

```
plan -> test -> implement -> review -> verify -> remember -> improve
```

  Plan first, then write a failing test, then implement, review in a fresh context, verify, write the lesson down, and turn it into a reusable skill next time. README: "Instead of rebuilding that process in every prompt, you install it once and make it part of how your agent works."

- **Six parts (from the README "Included" table):**
  - **Agents (72):** specialist subagents for planning, review, build-error fixes, security, architecture and domain work, such as planner, architect, tdd-guide, code-reviewer, security-reviewer, build-error-resolver, e2e-runner and refactor-cleaner; per-language review and build-fix agents for C++/Go/Python/Java/Kotlin/Rust and more.
  - **Skills (328):** reusable workflows for TDD, research, security, docs, frontend, data, ML and ops; complete per-language sets (patterns + testing + security + TDD + verification for Python/Go/C++/Django/Laravel/Spring Boot and more) as well as non-code skills (market research, investor materials, article writing, content engines, OSINT investigation).
  - **Commands (99):** slash-command entry points such as `/ecc:plan`, `/code-review`, `/build-fix`, `/security-scan`, `/test-coverage` and `/refactor-clean`; the README says skills are the main interface and commands are compatibility entry points, migrating toward skills-first.
  - **Hooks and memory (runtime):** deterministic checks triggered by tool events (e.g. automatically grepping out `console.log` when a TS file is written), session summaries, continuous learning, instincts (experience patterns distilled from real sessions, with confidence scores) and context control.
  - **Rules (always-on, pick what you need):** language/project standards loaded at all times, split into `common/` plus language directories for TypeScript/Python/Go/Swift/PHP/ArkTS and more — install only the ones you want.
  - **AgentShield (built-in security scanning):** scans the agent harness itself as an attack surface: prompts, hooks, MCP configuration, permissions, secrets and agent files.
- **Unified Memory Vault (new in 2.2):** the `ecc memory` command gives Claude, Codex, Hermes, OpenClaw, Kimi and other hosts one shared, locally inspectable Markdown memory format (`ecc.memory.v1`); project memory lives in `.ecc/memory/`, user memory in `~/.ecc/memory/`; `ecc memory handoff --from hermes --target codex` hands context from one agent to another. The README reminds you: memory is "unreviewed context, not executable policy" — verify important conclusions against authoritative sources.
- **Continuous learning with Instincts:** continuous-learning-v2 automatically extracts patterns from sessions, with confidence scores, and recalls them on relevant tasks; experience that goes off track does not become a rule directly.
- **Token optimization is a design goal:** the README's motto is "Optimize the context window. Persist everything else." Skills load on demand, subagents each use their own context, and rules are installed selectively, to keep context bloat under control.
- **TDD is an evidence-based gate, not a slogan:** `/ecc:plan` → confirm or revise the plan → activate tdd-workflow → get RED evidence (a failing test) first → implement to GREEN → review in a fresh context → fix issues found in regression tests → verify build, lint, types and tests. The result is not just code but an evidence chain: plan, failing test, passing test, review notes, final verification.
- **Cross-host, but not equal:** Claude Code is the stable primary host; Codex and Qoder have native plugin paths; Cursor, OpenCode, Gemini, Zed, Qwen, Hermes, OpenClaw, Kimi, Antigravity and others are capability-limited adapters — the README explicitly says to check the support status matrix first and not assume every host works the same.
- **Two things to watch (from the README):** ① Pick only one install path per harness — do not stack plugin installation on top of manual installation, or skills and hooks will load twice. ② Install only from official channels: the GitHub repo, npm packages `ecc-universal` and `ecc-agentshield`, the GitHub App, plugin slug `ecc@ecc`, and ecc.tools; "Third-party re-uploads and unofficial mirrors are not maintained or reviewed by the project and may contain malware."
- **The paid part is separate:** the open-source repo is MIT forever; ECC Pro is a hosted GitHub App for private repos, from $19/person/month, with sponsorships and Pro subscriptions funding development.

## Typical use cases

1. **Build a new feature from scratch:** `$ /ecc:plan "Add usage-based billing alerts"` (README's own example) — confirm or revise the plan first, then activate tdd-workflow: write a failing test for RED evidence, implement to GREEN, review in a fresh context, fix issues in regression tests, and finally verify the build and tests, with an evidence chain throughout.
2. **Fix a stubborn bug:** the tdd-workflow skill first writes a failing test that reproduces the bug, then fixes it and verifies the test passes; `/code-review` has code-reviewer catch regressions from a fresh context; if the build breaks, build-error-resolver takes it.
3. **Pre-release security check:** `/security-scan` has security-reviewer audit against the OWASP Top 10, the e2e-testing skill runs tests for key user flows, `/test-coverage` verifies 80%+ coverage; AgentShield also scans hooks, MCP configuration and secrets for leaks.
4. **Switch tools without losing momentum:** Claude Code most days, Codex or Kimi Code occasionally — the same skills, memory and workflow follow you, and `ecc memory handoff` moves the context "keep working on the auth migration" from one harness to another without re-explaining.
5. **Set reusable rules for a team:** turn repeatedly proven practices into instincts and skills (continuous-learning-v2 distills them automatically, with confidence scores) for new members or new agents to reuse directly; rules are installed per language, so a TypeScript project only loads TS standards and keeps its context clean.

## Architecture

The repo README contains no embedded architecture or flow diagram (measured 2026-11-23); the architecture below is transcribed from the README's component tree and concept tables, with no fabricated image links. The README top has a banner image and a star-history growth curve (links in the Source & links section), which can serve as evidence of its popularity.

- **Five layers: host adapter → concepts → execution → memory → security.** You say one sentence → the agent loads skills on demand (skills are the main interface, commands are the compatibility entry point) → relevant work is dispatched to specialist subagents (each with its own context and tool permissions) → hooks run deterministic checks on tool events (outside model context) → session experience settles into the Memory Vault and instincts → AgentShield scans the harness itself from the outside.
- **Concept roles (from the README table "Skills keep the context focused"):** Skills are reusable workflows loaded on demand; Agents are specialist workers with their own context and tool permissions, isolating planning, implementation and review; Rules are always-on standards, installed selectively; Hooks are host-event-triggered scripts that run outside model context; Instincts are patterns learned from real sessions, with confidence scores, recalled when relevant.
- **Repo structure (from the README "What's Inside" tree):** `agents/` (72 subagents) `skills/` (328 workflows) `commands/` (99 commands) `rules/` (common + language standards) `hooks/` (runtime automation and enforcement) `scripts/` (install, fix, sync, orchestration and checks) `docs/` (public install, architecture and operations guides); each host adapter directory (`.claude-plugin/`, `.codex/`, `.opencode/`, `.cursor/`, etc.) only packages/maps the same set of workflows, with no separate copies.
- **Memory and handoff:** the Memory Vault uses portable `ecc.memory.v1` Markdown documents and does not copy vendor transcripts; project memory is fail-closed by default via `.gitignore`, and sharing it with a team requires manual review before committing.
- **Review gates (where the enforced workflow lands):** plan gate (the plan becomes an editable artifact before work starts); TDD gate (RED evidence first, then implementation, 80%+ coverage); fresh-context review gate (the same context writing and reviewing code fools itself with blind spots); completion verification gate (build, lint, types and tests all verified); security gate (AgentShield scans prompts, hooks, MCP configuration, permissions and secrets).

```
One sentence from you ──▶ skills load on demand (main interface; commands are the compatibility entry)
                │
                ▼
        Dispatched to specialist subagents (72, each with its own context and tool permissions)
                │
                ▼
        Seven-step loop: plan → test → implement → review → verify
                → remember → improve
                │
                ▼
        Gates: plan written down / TDD first, RED→GREEN / fresh-context review
              / 80%+ coverage / build, lint and types all verified
                │
                ▼
        Experience settles: Memory Vault (cross-host handoff) + instincts (with confidence scores)
        Outside: AgentShield scans the harness itself (prompts/hooks/MCP/secrets)
```

## Install & usage

```bash
# Recommended: universal guided install (Claude Code / Codex / Kimi Code)
npx ecc-universal@2.2.3 setup

# Set up multiple hosts at once (pick combinations in the wizard):
npx ecc-universal@2.2.3 install --guided

# Claude Code native plugin route (pick one, don't stack them):
/plugin install ecc@ecc

# Codex:
codex plugin add ecc@ecc

# Cursor / OpenCode / Gemini CLI / Zed etc. via adapters:
bash ./install.sh --target cursor   # --target can be opencode / gemini / zed etc.

# Verify after installing: open a new Claude Code session and run
/plugin list
# Confirm ecc@ecc is enabled; then run
$ /ecc:plan "Add authentication"
# Normally it asks you to confirm or revise the plan first, instead of writing code right away.

# Unified memory vault (install the runtime separately):
npm install -g ecc-universal@2.2.3
ecc memory init --scope project
ecc memory search "authentication migration" --target-harness codex
```

- **Prerequisites:** Node.js 18+; installing the Claude Code plugin also requires Git and Claude Code 2.1+ on PATH.
- **No need to learn the whole catalog:** the README says "Start with the workflow you need, not the full catalog." The four everyday entry points are: `/ecc:plan` for features, `/code-review` for reviewing code, `/build-fix` for fixing builds, `/context-budget` for checking context pressure.
- **One install method per harness:** do not stack plugin installation on manual installation — skills and hooks will load twice; different hosts can each be installed their own way.
- **Do not assume every host works the same:** Claude Code has the fullest support, Codex/Qoder are next, Cursor and others are adapters; check the support status matrix in the repo README before installing.
- **Install only from official channels:** the repo, npm packages `ecc-universal` / `ecc-agentshield`, the GitHub App, `ecc@ecc`, ecc.tools; third-party re-uploads may contain malware.

## Source & links

- Source repository: https://github.com/affaan-m/ECC
- Website: https://ecc.tools
- Star growth chart (embedded in README): https://www.star-history.com/affaan-m/ecc
- Author: affaan-m (single maintainer; the README says he ships across 7 hosts every week)
- License: MIT (measured on the repo page, 2026-11-23; README: "This repo is MIT-licensed forever.")
- Publisher: affaan-m / ECC Tools
- Measured references: RepoTrending star page https://repotrending.com/repo/affaan-m/ECC/ ; GitHub Trending monthly article (2026-11-12, ECC +7,552 stars that month, 81,569 total at the time) https://medium.com/@altairaisolutions/39-ai-repos-gaining-the-most-github-stars-this-month-887944fb2a22 ; GitHub AI hot repo report (2026-11-18, ECC +1.1k stars that day, 306.3k stars) https://raw.githubusercontent.com/JuliaYu907/github-ai-radar/main/reports/2026-11-18/github_ai_hot_repo_2026-11-18_en.md

## Douyin copy

- 标题：给 AI 装个操作系统？30 万人都装了这个
- 正文：ECC 是给 coding agent 装的操作系统：72 个子 agent、328 个技能，一次装齐，先计划、再测试、最后才写代码。30.9 万星还在涨，源码在 affaan-m/ECC。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Give Your AI an Operating System — 309K Stars Agree
- Description: ECC is an operating system for your coding agent — 72 subagents, 328 skills in one install: plan first, test second, code last. 309K stars and still climbing. Source: affaan-m/ECC.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2124674325592629620) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-23) and keep growing — check the repository page for live numbers.*
