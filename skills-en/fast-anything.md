# Ep. 36 · fast-anything (2026-11-28)

**Repository:** https://github.com/EL4CTEO/fast-anything
**Category:** Coding & Productivity
**Date:** 2026-11-28

**Summary:** Don't rewrite the whole project in Rust — hand just the slowest 5% to a coding agent to rewrite in Rust: find the hot function first, record real calls, verify identical results before enabling, and roll back with one command if anything is wrong.

## Why this pick

- **4,466 stars in 7 days and still climbing:** measured on the GitHub repo page (2026-11-28 00:56 UTC): **4,466 stars, 318 forks**, MIT license; created 2026-11-21, 251 commits, 20 releases. A third-party agent skills radar (ramishaheen.cloud, data as of 2026-11-27 06:15 UTC) counted 4,298 stars — the **#1 newly created agent skills project of the last 30 days** — and about 170 more stars a day later.
- **Hit the Hacker News front page:** heatdrop.ai (2026-11-23) records: HN front page, 180 points, 151 comments; the same day navsplace recorded the repo at 2.1k stars with v0.8.0 released.
- **A new angle:** past episodes were mostly about "making agents write code better / get numbers right"; fast-anything adds "making agents make code faster" — performance optimization, the job most afraid of breaking things, and it locks the risk down with "change one function + verify against real recorded calls"; it also ships with Claude Code / Codex plugins, an MCP server and an official agent skill (`skills/fast-anything`), a new member of the agent skills ecosystem.
- **Independent measurements back it up, not just the README:** dev.to (frankchu) measured his own Python fuzzy dedup: 10.06 seconds → 129 milliseconds, **78×**, changing a single function, 48 lines of Rust; aliirz.com (2026-11-23) measured 3.6× on his own blog-paragraph dedup with fast-anything 0.8.0, and reproduced 150× on the same bundled example — how fast it gets depends on how concentrated the hotspot is, and the tool does not exaggerate.
- **Publisher:** individual developer EL4CTEO; npm package `@el4cteo/fast-anything`, same name on crates.io.

## What it does

fast-anything solves this problem: "rewrite it in Rust" is a joke everyone has heard, but nobody wants to pay the real cost of rewriting a whole project — months of work, two codebases to maintain together. Its approach is the opposite: **touch only the slowest 5%, one function at a time, with evidence at every step.**

- **Scan (find hotspots, honestly):** run your app the way you normally do (e.g. `fast-anything scan -- python app.py`) and functions are ranked by time × portability, marking "port it" targets. Functions under 2% of total time are skipped outright — porting them would show no difference. Functions that cannot be ported (I/O, randomness, globals, functions inside entry scripts) are marked with the reason, not silently skipped; in dev.to's test, `make_names` was marked non-deterministic for using `random.Random` and left as-is.
- **Port (record real calls, generate a task brief):** `fast-anything port <id>` re-runs the app, records up to 500 real calls of that function, and generates a single-function Rust crate (`.fast/ports/<id>/`, with stub `src/lib.rs` and `TASK.md`). TASK.md contains the original source, the recorded calls, and hard rules: semantics must match (Unicode compared by code point, float error within 1e-9, places where the original raises must also raise). Then a coding agent (Claude / Codex, or any command that can read a prompt from stdin) writes the Rust.
- **Verify (verification: replay, not vibes):** `fast-anything verify` builds in release mode and replays every recorded call one by one for comparison; plus boundary cases (NaN, ±infinity, -0.0, empty input, non-ASCII, larger input), answered live by the original function. Every 5th recorded call is withheld from the agent so the port cannot "cheat" against inputs it has seen. Only ports that pass everything may be enabled; ports slower than the original are refused outright — the README admits: when only the inner Levenshtein loop was ported, the function got 35× faster but the whole app only 1.9×, because it crossed the language boundary millions of times per second; so it ports the outermost loop instead, crossing the boundary once per app run.
- **Enable / Disable (one command to enable, one to roll back):** `fast-anything enable` wires the Rust in; `disable` or the environment variable `FAST_ANYTHING_DISABLE=1` returns to the original version anytime. The original function is not changed by a single line — enabling only appends a marked import block at the end of the module, and falls back to the Python implementation automatically if the import fails.
- **Bench / Report (measure the whole app, produce a PR card):** `bench` runs the original and Rust versions interleaved, takes the median, and runs an A/A noise control; `report` generates a Markdown + SVG card ready to paste into a PR.
- **11 languages covered:** Python 3.10+ (PyO3), JavaScript / TypeScript (node 22+, bun, deno, napi-rs), Ruby 3.3+, Java 22+, Kotlin, Go 1.22+, PHP 8.1+ (FFI), C / C++, C# / .NET 8+, R 4.0+. Python and JS/TS use native bindings; other languages call through a single C entry point, with no extra headers or tools needed. Only top-level, deterministic pure functions are ported (numbers, strings, lists, dicts, arrays); `scan` explains why other functions cannot move yet.
- **Android only queues, does not port:** `fast-anything scan --android com.example.app` ranks the app's own methods on a real device via adb with simpleperf; ART timings are not compared against host timings, and no code is ported.
- **Three ways to connect:** CLI (`npm i -g @el4cteo/fast-anything` or `cargo install fast-anything`, `fast-anything doctor` checks the environment and Rust); Claude Code plugin (`/plugin marketplace add EL4CTEO/fast-anything`), Codex plugin (`codex plugin marketplace add EL4CTEO/fast-anything`); MCP server (`claude mcp add fast-anything -- fast-anything mcp`, tools are `fast_scan / fast_port / fast_verify / fast_enable / fast_bench / fast_report`); the official skill in `skills/fast-anything/SKILL.md` teaches any agent the scan → port → write Rust → verify → enable loop.
- **One caution (a reservation from independent testing):** aliirz.com's test notes that verify's guarantee only covers "recorded calls" — one of his ports passed 35/35 recorded checks, but fuzzing with 20,000 random inputs showed 16.7% disagreement with the Python original (he fixed two spots by hand before they aligned). dev.to also hit a generated stub that would not compile (a PyO3 signature issue, fixed by making the parameter types concrete). In other words: **it proves "identical results on real traffic", not "identical results on all inputs"**; before putting it on a critical path, it is worth adding another round of your own fuzzing or unit tests.

## Typical use cases

1. **Python data processing is too slow, but a big rewrite is too risky:** fuzzy dedup, text cleaning, batch scoring and similar pure-function hotspots — scan pinpoints them at a glance, and changing one function takes it from 4.91 seconds to 42 milliseconds, with zero changes to the rest of the code.
2. **An old project wants Rust, but you are afraid of breaking it:** move one function at a time, each backed by 500 real recorded calls + boundary cases; nothing ships until it all passes, and a failed port rolls back with `disable` anytime.
3. **Check whether "rewriting in Rust is worth it":** run `scan` first to see the hotspot share — below 2% of total time, do not bother; if the hotspot is concentrated, go ahead, and let bench speak in medians + noise controls, not gut feeling.
4. **One speedup flow for a multi-language team:** the same flow covers 11 languages — Python, TS, Go, PHP, Ruby, Java and more; the agent writes Rust from TASK.md, and reviewers only read the verify report and bench numbers.
5. **Attach trustworthy speedup evidence to a PR:** `report` generates a Markdown + SVG card, and before/after numbers plus the reproduction method (the `examples/` directory) go into the PR together, so reviewers can run it themselves.

## Architecture

The README contains no embedded architecture diagram (measured 2026-11-28), but the repo's `docs/assets/` has two real animated demos: `demo.gif` (a full `fast-anything go` walkthrough) and `verify.gif` (verify catching a bad port). The architecture below is transcribed from that loop, with no fabricated image links.

```
Your app (run it as usual: python app.py / node app.ts / go run . …)
        │  scan: sample-profile, rank by time × portability
        ▼
┌─────────────────────────────────────────────────────────┐
│ fast-anything CLI (written in Rust, installed via npm / cargo)  │
│  scan → port → verify → enable/disable → bench → report │
│  Every command supports --json                          │
└──────┬──────────────────────┬──────────────────┬────────┘
       │ port: record ≤500    │ verify: release  │ enable: append a marked
       │ real calls, generate │ build + replay   │ import block at the end
       │ .fast/ports/<id>/    │ each call +      │ of the module,
       │   ├─ src/lib.rs      │ boundary cases,  │ fall back to the original
       │   └─ TASK.md         │ hold back 1 in 5 │ implementation on failure
       ▼                      ▼                   ▼
  Coding agent (Claude / Codex / any command that reads a prompt from stdin)
       │ Write a single-function Rust crate from TASK.md
       │ (Python/JS via PyO3 / napi-rs native bindings;
       │  other languages via one C entry point, no extra headers)
       ▼
  Rust toolchain (cargo) — porting needs it; scan only needs the app runtime
        │
        ▼
  Roll back: FAST_ANYTHING_DISABLE=1 or fast-anything disable <id>
```

- **Two phases:** phase one locates and gathers evidence (scan profiles + port records calls and writes the task brief); phase two writes code and ships it (agent writes Rust → verify replays to validate → enable turns it on → bench measures the whole app → report produces a PR card).
- **Trust boundary:** verify is the only release gate — a port that has not passed verify cannot be enabled; a port slower than the original is refused even if it passes; recording files are not editable (SKILL.md states: Never edit the recordings).
- **Cross-language-boundary strategy:** port the outermost loop, not small inner functions, so the app crosses into Rust once instead of millions of times per second; this is the key design the README explains with numbers (a 35× function speedup from the inner loop only bought a 1.9× whole-app speedup).
- **Reproducible:** every number in the README's Results table comes from the `examples/` directory, measured on an i5-10500 / Windows 11 (C and C++ on GitHub Actions Linux runners); independent tests dev.to (78×) and aliirz.com (150× on the example, 3.6× on their own workload) reproduced the same order of magnitude on their own machines.

## Install & usage

```bash
# Install (pick one)
npm i -g @el4cteo/fast-anything      # or: cargo install fast-anything
fast-anything doctor                 # Check that the app runtime and Rust are ready

# One command for the full flow: find hotspots → agent ports → verify → enable
fast-anything go --agent claude -- python app.py
# --agent can be claude, codex, or any command that reads a prompt from stdin;
# run the app the way you normally do: node app.ts, go run ., gradle run, dotnet run …

# Step by step (every step supports --json)
fast-anything scan -- python app.py   # Profile and rank functions, marking "port it"
fast-anything port <id>              # Record ≤500 real calls, generate crate + TASK.md
# → the agent writes src/lib.rs (Rust) from TASK.md
fast-anything verify <id>            # Build and replay all calls + boundary cases; only all-pass ships
fast-anything enable <id>            # Enable; roll back anytime with fast-anything disable <id>
fast-anything bench                  # Measure the whole app: original vs Rust, median + A/A noise control
fast-anything report                 # Generate a Markdown + SVG card to paste into a PR

# Plugin / MCP connections
# Claude Code: /plugin marketplace add EL4CTEO/fast-anything, then /plugin install fast-anything@fast-anything
# Codex: codex plugin marketplace add EL4CTEO/fast-anything
# MCP: claude mcp add fast-anything -- fast-anything mcp
# Skill: repo skills/fast-anything/SKILL.md — any agent can learn this loop directly
```

- **Prerequisites:** scan only needs your app's own runtime; porting needs Rust (rustup); `fast-anything doctor` checks each item.
- **Note:** only top-level deterministic pure functions are ported; functions under 2% of total time are not worth moving; verify's guarantee covers recorded real calls and boundary cases — for critical paths, add another round of your own fuzzing or unit tests first (see the reservation above).

## Source & links

- Source repository: https://github.com/EL4CTEO/fast-anything
- Official skill: https://github.com/EL4CTEO/fast-anything/blob/main/skills/fast-anything/SKILL.md
- npm package: https://www.npmjs.com/package/@el4cteo/fast-anything
- Author / Publisher: EL4CTEO (individual developer)
- License: MIT (measured on the repo page, 2026-11-28)
- Measured references: GitHub repo page https://github.com/EL4CTEO/fast-anything (2026-11-28 00:56 UTC: 4,466 stars, 318 forks; created 2026-11-21T14:40:27Z; 251 commits; 20 releases); #1 newly created agent skills project of the last 30 days: ramishaheen.cloud agent skills radar (2026-11-27, data as of 06:15 UTC: 4,298 stars); HN popularity: heatdrop.ai (2026-11-23: HN front page, 180 points, 151 comments); independent tests: dev.to frankchu (78×, 10.06s → 129ms, 48 lines of Rust), aliirz.com (2026-11-23: 150× on the example, 3.6× on their own workload, noting verify only covers recorded calls)

## Douyin copy

- 标题：只改 5% 的代码，速度快 116 倍？
- 正文：fast-anything 是给 coding agent 的提速工具：先找到最耗时的函数，再让 agent 只把这一个函数用 Rust 重写，还会拿真实调用回放验证、错了不启用。7 天 4,466 星，源码在 EL4CTEO/fast-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Rust
- 发布由用户手动操作。

## YouTube copy

- Title: Change 5% of Your Code. Go 116× Faster.
- Description: fast-anything finds the slowest 5% of your app and has your coding agent port just those functions to Rust — then proves the port gives identical results on real recorded calls before switching it on. 4,466 stars in 7 days. Source: EL4CTEO/fast-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Rust
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2126487219229614416) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-28) and keep growing — check the repository page for live numbers.*
