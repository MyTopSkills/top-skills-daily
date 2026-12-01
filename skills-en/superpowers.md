# Ep. 30 · Superpowers (2026-11-22)

**Repository:** https://github.com/obra/superpowers
**Category:** Coding & Productivity
**Date:** 2026-11-22

**Summary:** A skill pack that sets rules for coding agents — 15 composable skills forming a complete development methodology, making the agent think things through before it starts writing code.

## Why this pick

- **The biggest repo in this tier, still growing:** Measured on the GitHub repo page (2026-11-22 00:56 UTC): **323,731 stars, 28,714 forks**, MIT license; created 2025-10-09, 687 commits, 17 releases.
- **Not an old repo whose growth is over:** RepoTrending, measured 2026-11-21: +738 stars that day, #25 on GitHub Trending daily, +5,673 stars this week (#13 weekly), +19,712 stars in 30 days (Oct 22–Nov 21); a GitHub Trending daily article from 2026-11-18 measured +1,917 stars that day. It passed 100K stars seven months ago and is now at 320K and still climbing.
- **The weekly chart that week was a skills showcase:** A Medium article from November 2026 checked that 18 repos on the GitHub weekly list for the week of Nov 7 included Superpowers (313,782 stars at the time), alongside Anthropic's official skills, Impeccable, and Hallmark — in that skills wave it was the oldest and the most-starred.
- **It's in the official marketplace now:** Listed on Anthropic's official Claude Code plugin marketplace (`/plugin install superpowers@claude-plugins-official`), and also covering Codex, Cursor, Gemini CLI, OpenCode, Devin, Kimi Code, and 17 agent hosts in total — one repo for all of them.
- **Honest disclosure:** Per task rule 6, this episode picks the hottest of the last two weeks, not a brand-new release — the repo was created in October 2025, with no major release recently; the heat comes from sustained growth + November's skills discovery wave. Author Jesse Vincent (Prime Radiant); the README states plainly that commercial support goes through sales@primeradiant.com, enterprise tiers are paid, and personal use is free.

## What it does

Superpowers doesn't teach your agent a specific skill (drawing, searching, writing SQL) — it sets a **way of working**: from the moment you say what you want to build until the code merges into main, everything follows a fixed process, with skills firing automatically when they should, so you never have to call them by hand.

- **The problem it solves:** A coding agent's biggest flaw isn't that it can't write code — it's that it starts writing immediately: requirements never talked through, no plan, no tests, no review, two hours in and it's drifted off somewhere. Superpowers nails "think first" down into a process: the moment the agent sees you're building something, it first asks what you actually want and why, instead of diving straight in.
- **The seven-step core workflow (quoted from the README):**
  1. **brainstorming** — fires before work starts: questions pin down what you really want and why, then it repeats its understanding back to you for correction; small changes are settled in chat, big projects get written into a design doc.
  2. **using-git-worktrees** — fires after the design passes: creates a new branch, sets up an isolated worktree, runs project setup, and verifies the test baseline is clean.
  3. **writing-plans** — writes an implementation plan from the approved design: broken into tasks of 2–5 minutes each, every task naming exact file paths, complete code, and verification steps, detailed enough that "an enthusiastic but tasteless junior engineer with no project context who hates tests" could follow it.
  4. **subagent-driven-development** or **executing-plans** — executes the plan: the former dispatches a fresh subagent per task and reviews each one as it finishes (most thorough); the latter executes inline in the current session and reviews the whole branch once at the end (cheapest on tokens).
  5. **test-driven-development** — fires during implementation: enforces red-green-refactor — write the failing test first, watch it fail, write the minimum code, watch it pass, commit; code written before the tests gets deleted.
  6. **requesting-code-review** — fires between tasks: reviews against the plan, reports issues by severity, and serious issues block progress.
  7. **finishing-a-development-branch** — fires when tasks are done: verifies tests, offers merge / PR / keep / discard options, and cleans up the worktree.
  8. **In the README's own words:** "The agent checks for relevant skills before any task. Mandatory workflows, not suggestions." — mandatory processes, not suggestions.
- **The skill library (15 skills in 4 groups, quoted from the README's "What's Inside"):**
  - **Testing:** test-driven-development — the red-green-refactor loop, with a test anti-patterns reference.
  - **Debugging:** systematic-debugging — four-phase root-cause location (with root-cause tracing, defense in depth, and conditional waiting techniques); verification-before-completion — confirm it's really fixed before calling it done; diagnosing-superpowers — when something goes wrong, reads the session log, gives evidence line by line, and can pack a redacted bundle for filing a bug.
  - **Collaboration (9 skills, the bulk of it):** brainstorming, writing-plans, executing-plans, dispatching-parallel-agents (concurrent subagent workflows), requesting-code-review, receiving-code-review (responding to review feedback), using-git-worktrees, finishing-a-development-branch, subagent-driven-development (two-phase review: compliance first, then code quality).
  - **Meta:** writing-skills — write new skills following best practices (including how to test them); using-superpowers — an introduction to the skill system.
- **Philosophy (quoted from the README's "Philosophy", four points):** Test-driven development — always write tests first; systematic beats ad hoc — process beats guessing; keep it simple — simplicity is the primary goal; evidence beats assertion — verify before declaring success.
- **Cross-host coverage is the selling point:** The same repo carries plugin entry points for 17 hosts (Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Devin, Antigravity, Factory Droid, GitHub Copilot CLI, Grok Build CLI, Kimi Code, Pi, Qwen Code, Hermes Agent, Muse, and more) — install commands differ per host, but the skill content is the same set; the README warns explicitly: install separately for each host you use.
- **Two things to watch (from the README):** ① test-driven-development deletes code written before the tests — don't point it at a half-finished branch you want to keep. ② brainstorming's optional visualization companion loads a logo from the Prime Radiant website by default, which carries the Superpowers version you're using (no project, prompt, or information about what you're building); to turn it off, set the environment variable `SUPERPOWERS_DISABLE_TELEMETRY` — it also honors Claude Code's `DISABLE_TELEMETRY` and `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`.
- **When something goes wrong, there's a self-diagnosis skill:** If a session goes off track (a skill that should have fired didn't, one that shouldn't have did, plans ignored, work repeated, too many tokens burned), ask the agent to "figure out what went wrong with superpowers in this session" — it calls the diagnosing-superpowers skill to read the log and give evidence.

## Typical use cases

1. **Building a product from scratch:** Tell the agent "Let's make a react todo list." (the README's own words) — a normal install auto-fires brainstorming first, asking what you want and why, repeating it back for confirmation before writing a design doc, breaking it into a plan, and starting work — instead of dumping a pile of code on you.
2. **A big refactor / many tasks in parallel:** After the design passes, the agent creates an isolated git worktree branch and writes a task list at 2–5-minute granularity; subagent-driven-development dispatches one subagent per task, reviewing first whether it matches the spec and then code quality, with serious issues blocking progress outright.
3. **Fixing a stubborn bug:** systematic-debugging's four-phase root-cause location (root-cause tracing, defense in depth, conditional waiting), then verification-before-completion re-checks that it's really fixed rather than just coincidentally not erroring.
4. **Setting rules for a team:** Everyone shares the same process: talk the requirements through first, write the plan first, write tests first, review before merging; a new person (or a new agent) can work from the plan without tribal knowledge.
5. **Writing your own skills:** writing-skills teaches you to write new skills following best practices, with testing methods included; the contribution guide requires new skills to run on every supported agent, and the repo ships a drill-eval test framework (superpowers-evals) to verify skill behavior.

## Architecture

The repo README has no embedded architecture or flow diagram (measured 2026-11-22); the architecture below is transcribed from the README and the skill library structure — no image links invented:

- **Three layers: startup instruction layer → skill layer → execution layer.** One sentence from you → the agent loads only each skill's name and description at startup (~100 tokens each, per the Agent Skills standard's progressive disclosure) → at the start of a session / when tasks change, the `using-superpowers` startup instruction makes the agent check for relevant skills before every task → when one matches, it loads that skill's SKILL.md body (then references on demand) → the skill calls the agent's own tools per its steps (write files, run tests, dispatch subagents, create worktrees) → each step's results go back to the review skills (requesting-code-review / verification-before-completion) for a check.
- **Skill set itself (`skills/`, 15 skills × 4 groups):** Each skill is a folder: `SKILL.md` (task controller) + `references/` (knowledge base: anti-patterns, tracing techniques, checklists) + `scripts/` (executable checks). 1 testing, 3 debugging, 9 collaboration, 2 meta skills; collaboration dominates because the core of this methodology is process, not one-off tricks.
- **Host adapter layer (17 plugin entry directories):** `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/`, `.opencode/`, `.agents/plugins/`, `.muse-plugin/`, `.pi/extensions/`, and more — install and discovery differ per host (Claude Code via the official marketplace, Codex via plugin search, OpenCode via the INSTALL.md guide), but the skill content is the same; the README states: install separately for each host you use.
- **Review gates (where the mandatory process lands):** plan granularity gate (tasks 2–5 minutes, with file paths and verification steps spelled out); TDD gate (failing test first, code written before the tests deleted); two-phase review gate (subagent-driven-development: spec compliance first, then code quality); completion verification gate (verification-before-completion: confirm it's really fixed); branch close-out gate (finishing-a-development-branch: verify tests, clean up the worktree).
- **Self-diagnosis and feedback loop:** diagnosing-superpowers reads the session log and gives evidence line by line, locating which step went off track; optional version telemetry reports only the version number (and can be turned off); skill behavior is tested with drill evals (`evals/`), and plugin infrastructure tests live in `tests/`.

```
One sentence from you ──▶ agent sees only skill names + descriptions at startup (~100 tokens each)
                                │
                                ▼
        using-superpowers startup instruction: check for relevant skills before every task
                                │
                                ▼
        Match → load SKILL.md (+ references on demand)
                                │
                                ▼
        Seven-step mandatory flow: clarify the ask → isolated branch → write the plan
                → subagents execute → TDD implementation → review between tasks → close out and merge
                                │
                                ▼
        Review gates: plan granularity / TDD first / two-phase review / completion verification
                                │
                                ▼
        When it drifts, diagnosing-superpowers reads the log and gives evidence line by line
```

## Install & usage

```bash
# Claude Code (recommended, Anthropic official marketplace):
/plugin install superpowers@claude-plugins-official

# Claude Code (Superpowers' own marketplace — register first, then install):
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace

# Codex CLI (official marketplace): open /plugins and search for superpowers to install
# Cursor: /add-plugin superpowers
# Gemini CLI: gemini extensions install https://github.com/obra/superpowers
# OpenCode: have OpenCode follow https://raw.githubusercontent.com/obra/superpowers/refs/heads/main/.opencode/INSTALL.md
# Devin CLI: devin plugins install obra/superpowers
# Qwen Code: qwen extensions install obra/superpowers

# Verify after installing (the README's own words): open a new session and say one sentence —
# > Let's make a react todo list.
# A normal install auto-fires brainstorming first, asking what you want before doing anything;
# if it starts writing code directly, it isn't installed.

# To stop reporting the version number: export SUPERPOWERS_DISABLE_TELEMETRY=true
```

- **No new commands to learn after installing:** Skills fire automatically by scenario; talk to the agent the way you normally would.
- **Install per host:** Claude Code, Codex, and Cursor are installed separately — installing one doesn't install them all.
- **Don't expect it to write specific skills for you:** It's a methodology — it doesn't cover vertical skills like drawing or searching; stack other skill packs for vertical abilities (e.g. design ones like Hallmark or Impeccable).
- **TDD deletes code:** Tests first, then implementation — code written before the tests gets deleted; don't point it at a half-finished branch you want to keep.

---

## Source & links

- Source repo: https://github.com/obra/superpowers
- Official plugin marketplace (Claude Code): `/plugin install superpowers@claude-plugins-official`
- Author: Jesse Vincent / Prime Radiant (https://primeradiant.com)
- Original announcement: linked in the README, https://blog.fsck.com (Jesse Vincent's announcement)
- License: MIT (measured on the repo page, 2026-11-22)
- From: obra (Jesse Vincent) / Prime Radiant
- Measured references: RepoTrending stars page https://repotrending.com/repo/obra/superpowers/ ; Claude Code skills roundup (measured 2026-11-14) https://urielpapa.com/blog/best-claude-code-skills-plugins-github ; GitHub Trending daily article (2026-11-18, Superpowers +1,917 stars that day) https://medium.com/@lssmj2014/offense-takes-the-top-spot-the-veterans-return-and-a-tiny-model-you-can-train-in-two-hours-day-089d58e54a4e ; skills roundup (2026-11-14, systematic-debugging 332.4K installs) https://www.w3docs.com/article/most-popular-claude-skills.html

## Douyin copy

- 标题：别让 AI 上来就写代码！这套规矩绝了
- 正文：Superpowers 是给 coding agent 立规矩的技能包，15 个技能组成一整套开发方法论：先问清需求、再写计划、测试先行、子 agent 分工干活。32 万星还在涨，源码在 obra/superpowers。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Stop Your AI From Coding Blind — Give It Rules First
- Description: Superpowers is a rulebook for your coding agent — 15 skills forming a full dev methodology: clarify the spec, plan first, test first, subagents build. 323K stars and still climbing. Source: obra/superpowers.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2124312278568952068) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-22) and keep growing — check the repository page for live numbers.*
