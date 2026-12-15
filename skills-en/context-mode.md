# Ep. 50 · context-mode (2026-12-12)

**Repository:** https://github.com/mksglu/context-mode
**Category:** Coding & Productivity
**Date:** 2026-12-12

**Summary:** Stop tool output from flooding your context — crunch it in a local sandbox, give the agent only the answer, and keep 99% of the bytes on your own machine.

## Why this pick

- **Yesterday's #1 trending riser:** thejesh23's daily-updated AI plugin rankings (updated 2026-12-11T18:56:50Z): context-mode gained **+727 stars in 24 hours**, #1 on the Top 20 trending list; **+1,751 stars in 7 days**. Measured on the GitHub repo page (2026-12-12 00:56 UTC): **36,826 stars, 2,495 forks, 123 watchers**.
- **A new category for this series:** the first 49 episodes covered design, video, memory and search skills, but none was about context engineering. context-mode is the first pick that specifically treats the agent context window being flooded by tool output — every file read, test run and web fetch lands in the window in full, the window fills up, compaction kicks in, and the details are gone.
- **Numbers with a stated method, and reproducible:** every headline number in the README names its rule — 36 rows with 10 KB or more of raw output, median of 5 runs per row, and the plugin keeps a median of **99.4%** of output bytes out of the context (bench of 2026-11-01; raw JSON in bench/results, rerun offline with `cd bench && node run.mjs`).
- **Real adoption:** 36K GitHub stars and **1.1M npm downloads** (read 2026-12-11 from stats.json); it reached the Hacker News front page on 2026-02-28 (570+ points, 107 comments, titled "MCP server that reduces Claude Code context consumption by 98%").
- **Mature and maintained:** created 2026-02-23, with 4,934 commits and 256 releases; supports 11 coding agents, each install exercised with the real agent binary in CI on Linux, macOS and Windows.

## What it does

context-mode solves this: a coding agent reads files, runs commands and fetches pages, and every result goes into its context window verbatim — one `gh issue list`, one docs page, one log can eat tens of thousands of tokens, the window fills fast, and after compaction the details are lost. Its answer is to **move the work into a local sandbox**: the full output lives in a SQLite index on your machine, and the agent gets only the part it asks for.

- **The one-liner:** "A free, local plugin for 11 coding agents. It keeps tool output out of your agent's context window and keeps all usage data on your machine."
- **Code Mode (the core mechanism):** instead of reading the data, the agent writes a short script that runs in the sandbox; only what the script prints reaches the context. Live README example: fetching 5,000 JSON records to find the longest title — 1,039,898 B raw, only 393 B reached the context, 99.96% saved.
- **Hook interception:** the `PreToolUse` hook checks each call before it runs — WebFetch, curl/wget, inline HTTP and build commands, a full-file Read over 16,384 B, and `cat`/`tail`-style file dumps are stopped and answered with the exact `ctx_*` call to use instead; on hosts that run the tool first, the `PostToolUse` hook indexes output over 4,096 B whole and returns only the best-matching chunks.
- **Local index and search:** full output is chunked at most 4,096 B and stored in two SQLite FTS5 tables (a Porter-stemmed table for words, a trigram table for paths and name fragments); `ctx_search` ranks with BM25 plus Reciprocal Rank Fusion. One `context.db` per project under `~/.context-mode`.
- **Long sessions survive compaction:** the hooks journal every prompt, edit, command, tool error and decision; after compaction the agent gets a state snapshot of at most 2,048 B, reads it back with `ctx_resume`, and finds any earlier output by keyword with `ctx_search`. In the bench, a scripted session of 40 tool outputs and one compaction made a 442,893 B transcript, and the resume block was 2,019 B.
- **9 ctx tools:** `ctx_execute` (run code or a shell command in the sandbox, return what it prints), `ctx_batch` (many commands, index the output, search in one call), `ctx_index` (index a file, text or URL), `ctx_search` (search the local index), `ctx_resume` (state block or one full row), `ctx_stats` (how much stayed out), `ctx_doctor` (install check, PASS or a fix command per row), `ctx_upgrade` (install, upgrade, uninstall), `ctx_purge` (delete indexed data by session, source or project); plus three skills: `ctx-doctor`, `ctx-stats`, `ctx-upgrade`.
- **Works with 11 agents:** Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code (Copilot) and ZCode — each with its own install command, hooks + MCP + skills included.
- **Privacy boundaries stated plainly:** zero telemetry, all data local, works offline after install; the network is used for four calls you or your agent start (fetch a URL, check for a new version, upgrade, install), and a guard test scans the source so that table stays true. Note the sandbox means the output stays in the sandbox — code still runs on your host as your user, so keep your agent's own permission prompts on.
- **What it does not do:** no plugin fee (free forever under the ELv2 source-available license, home and work use included; the reserved use is offering it to others as a hosted service); no sending your data to a cloud. The paid Context Mode Gateway is a separate hosted product for whole-conversation Recall and Memory — for one project on one machine, the plugin covers the job.

## Typical use cases

1. **Big test suites, verdict only:** 1,106 Vitest tests with verbose output, 62,909 B raw, 429 B reaches the context (99.3% saved, bench of 2026-11-01) — which tests failed, at a glance.
2. **Logs and lint reports, filtered first:** Docker logs 60,374 B → 587 B (99.0%); Biome lint JSON 288,523 B → 577 B (99.8%); counting authentication failures in a 1,999-line syslog, 216,485 B → 566 B (99.7%).
3. **GitHub bulk data in one pass:** `gh issue list` for 40 issues, 182,943 B → 850 B (99.5%); 25 pull requests with checks, 195,471 B → 776 B (99.6%); 300 commits with file stats, 164,385 B → 268 B (99.8%).
4. **Large docs and API replies, relevant part only:** a 265 KB docs page via WebFetch, 271,731 B → 439 B (99.8%); a 214 KB API reply, 219,175 B → 291 B (99.9%); finding the example and rules on React's useEffect page, 601,984 B → 20,860 B (96.5%).
5. **An afternoon of debugging:** files, test suites and docs all day without flooding the window; after compaction, the ≤2,048 B snapshot plus `ctx_search` bring old output back instead of re-briefing from scratch.

## Architecture

The README has no standalone architecture image (the architecture is presented as the 11 steps of "How it works" plus the Tools table); here it is in the repo's own terms.

```
Your agent (Claude Code / Codex / Gemini CLI and 8 more)
        │  tool calls (Read / Bash / WebFetch / MCP tools…)
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Hook layer (PreToolUse / PostToolUse / SessionStart)          │
│ Before the call: WebFetch, curl, a full-file Read over        │
│ 16,384 B and cat-style dumps are stopped, with the exact      │
│ ctx_* replacement named; on hosts that run first, output      │
│ over 4,096 B is indexed whole and only the best chunks        │
│ return. A hook error always exits 0 — the agent keeps working │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Sandbox layer (Code Mode: ctx_execute / ctx_batch)            │
│ The agent writes a short script; the script reads the data    │
│ locally and computes the answer; only what it prints comes    │
│ back (capped at 16,384 B). 600s timeout kills the process     │
│ group; preload env vars are stripped                          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Index layer (SQLite FTS5, ~/.context-mode/<project>/          │
│ context.db)                                                   │
│ Full output chunked at ≤4,096 B into two tables (stemmed +    │
│ trigram); ctx_search ranks with BM25 + RRF (k=60), snippets   │
│ ≤800 B; the journal logs prompts/edits/commands/errors/       │
│ decisions, and a ≤2,048 B snapshot returns via ctx_resume     │
│ after compaction                                              │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Delivery layer (MCP tools + 3 skills)                         │
│ 9 ctx_* tools; /ctx-stats shows the saving, /ctx-doctor       │
│ self-checks, /ctx-upgrade upgrades; all data local, zero      │
│ telemetry, ctx_purge deletes                                  │
└──────────────────────────────────────────────────────────────┘
```

- **Three layers:** the hook layer (intercept before, or replace after — decides what never enters the window); the sandbox layer (Code Mode: the script computes, only printed results return); the index layer (SQLite FTS5 keeps the full text searchable, journal plus snapshot keep long sessions continuous).
- **Speed (bench of 2026-11-01, median of 5 runs):** hook time 7.5–12.3 ms over a bare `node` start; `ctx_search` 1.62 ms median over 20 queries on 8 indexed files; `ctx_index` about 150 ms per MB.
- **Stack (per the README):** Node.js 24.15.0 or later (plus Git for Windows on Windows); Node's built-in `node:sqlite` in WAL mode; the npm package and command are both `context-mode`; Claude Code, Codex, Gemini CLI and Qwen Code install from GitHub, the rest via npm or their own plugin marketplaces.
- **Trust boundaries:** the plugin is free, local and zero-telemetry; sandbox code runs as your user (files, network and environment included), so keep the agent's permission prompts on; the paid Gateway is a separate hosted service whose requests pass through its server — a different model from the plugin's local one.

## Install / usage

```bash
# Option 1: Claude Code plugin marketplace (recommended)
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode

# Option 2: the npm route (works for every agent)
npm i -g context-mode
context-mode setup        # shows a plan, backs up your config, then applies; also the repair

# Restart the agent, then self-check inside it
#   /ctx-doctor   PASS or a fix command, one row per check
#   /ctx-stats    how much output stayed out of context

# Then just ask in plain words, e.g.:
#   "Fetch https://jsonplaceholder.typicode.com/photos.
#    Which photo has the longest title, and how many
#    titles contain the word 'est'?"
```

- **Requirements:** Node.js 24.15.0 or later; on Windows, Git for Windows as well (the shell tools run in Git Bash, and doctor checks for it).
- **Steps:** pick your agent's install command (all 11 agents have their own block in the README Install section, with update/check/remove) → restart the agent → `/ctx-doctor` → work as usual while big output is intercepted into the sandbox and index → `/ctx-stats` for the saving report (a real one: 1015.5 KB became 3.7 KB, 99.6% kept out, about 259K tokens).
- **Note:** `context-mode setup` backs up your existing config before changing it and restores it if a step ends early; uninstall with `context-mode setup --remove` plus `npm rm -g context-mode`. The paid Gateway (`npx @context-mode/cli`) is a separate product; skipping it does not affect the plugin.

## Source and related links

- Repository: https://github.com/mksglu/context-mode
- Author: mksglu
- Publisher: mksglu (solo maintainer; the README notes the maintainer writes every change)
- License: Elastic License 2.0 (ELv2, source-available; free to use, copy, change and share at home and at work, with offering it as a hosted or managed service among the three reserved uses)
- Measured reference: GitHub repo page https://github.com/mksglu/context-mode (2026-12-12 00:56 UTC: 36,826 stars, 2,495 forks, 123 watchers; created 2026-02-23T05:56:28Z; 4,934 commits; current commit b389b89a41053740695bfb61f7a8abc445b42bf4; 256 releases, 267 tags); 24h/7d heat: thejesh23/ai-plugin-rankings (updated 2026-12-11T18:56:50Z) +727 stars in 24h, #1 trending, +1,751 in 7 days; 1.1M npm downloads (2026-12-11, stats.json); status: actively maintained

## Douyin copy

- 标题：上下文总被塞爆？这插件省 99%
- 正文：context-mode 是给 11 个 coding agent 的免费本地插件：大文件、日志、API 回复先在本地沙盒里算完，agent 只拿答案，完整输出进 SQLite 索引随时搜。36,826 星，昨日涨星趋势第一。源码在 mksglu/context-mode。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Stop Tool Output From Eating Your Context — 99% Saved
- Description: context-mode is a free, local plugin for 11 coding agents: big files, logs and API replies get crunched in a local sandbox, your agent gets only the answer, and the full output stays in a searchable SQLite index. 36,826 stars, #1 trending yesterday (+727 in 24h). Source: mksglu/context-mode.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- Published manually by the author.

## Video and publishing

- X: [View post](https://x.com/ITopSkills/status/2131557910853673079) (@ITopSkills, with the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with this repository)

*This page is translated from the daily recommendation report of 2026-12-12; star counts and other heat data were measured on the recommendation day (2026-12-12) and keep growing — check the repository page for live numbers.*
