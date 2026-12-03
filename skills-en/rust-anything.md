# Ep. 41 · rust-anything (2026-12-03)

**Repository:** https://github.com/erkamyaman/rust-anything
**Category:** Coding & Productivity
**Date:** 2026-12-03

**Summary:** Rewrite your app in Rust piece by piece, checking every port against the original's recorded behavior — a port only counts when it runs exactly the same. It supports 12 languages including TypeScript, Python, Go and Java, and can move CLIs, HTTP services and libraries alike.

## Why this pick

- **About 3,500 stars gained in the last 7 days:** hotskills.dev (updated 2026-12-02, ranked by measured star velocity) lists it as the hottest skill right now (HOTTEST RIGHT NOW, Heat 9.9): ★ 13.1k (+3.5k / 7 days).
- **13,120 stars, 1,092 forks:** measured on the GitHub repo page (2026-12-03 00:56 UTC): **13,120 stars, 1,092 forks**; created 2026-11-16, only 17 days old, 981 commits, 25 releases.
- **#1 Rust repo of the week on Trendshift:** badges embedded in the README show erkamyaman/rust-anything as the #1 Rust repository of the day and of the week on Trendshift; it also ranked #2 on GitHub's AI daily ranking on 2026-11-18 (+822 stars that day).
- **Not "translating code" — "reconciling behavior":** it doesn't write Rust for you; it gives you ground truth: it records what the original does on real inputs, replays every case, and only lets a port ship when all of them match — the fundamental difference from ordinary "AI rewrite" tools.
- **12 languages, verified on real code:** TypeScript/JavaScript, Python, Go, Ruby, Java, C, C#, PHP, Kotlin, PowerShell and Swift; verified end to end on real codebases such as CPython's colorsys, Go's path and the JDK 21 facade (see the case card).

## What it does

rust-anything solves this problem: you want your app in Rust for performance and memory safety, but rewriting a whole codebase is too risky — Rust that an AI translates directly may look runnable while its behavior quietly drifts. It splits the migration into "one unit at a time", with a verifiable definition of done at every step.

- **The core idea in one sentence:** "Migrate your app to Rust, and check it still behaves the same."
- **Done means behavior, not tests:** `record` runs the original code and captures what it returns, throws and prints on generated and given inputs; a port is done only when `gate` passes — every recorded case matches (an error must have the original's type; its message text is not compared), and fmt, clippy, `cargo test`, the unsafe check, the stub check and the check for recorded answers pasted into the port all pass, with your own tests running too.
- **Your tests become cases:** `record --from-tests -- npx jest` (or pytest) runs the original's own test suite and records the calls it makes to the unit being ported; `--pin-clock` fixes the clock and random numbers so date-dependent code can match on both sides.
- **Whole apps too — CLIs and servers:** `app record` records a CLI (exit code, stdout, stderr, files written) or, with `--http`, a server's answers to every request; `app front-door` scaffolds a Rust front door that owns the entry point while unported parts still fall back to the original; `app wire` moves units over one at a time, `app replay` must stay at 100% while the fallback rate drops to zero, and `app lift` leaves a pure Rust app.
- **Side effects count:** a port that forgets to send the webhook or the email must fail. `app record --effects http,smtp` points the app at local stand-ins that record every outgoing call and mail; `--db-dump "sqlite3 app.db .dump"` records the database after each request; replay checks the port does the same.
- **Report first, then act:** `analyze` and `profile` only report and cost no tokens — a ranked migration plan, and what is hot under a real workload; `go` migrates one unit: it bridges the hottest function, records it, hands the port to your agent, then builds, diffs and gates it, and switches it on only when everything matches (in-place switching for TS/JS and Python, `disable` switches it back off).
- **The original keeps changing?** `app drift` replays the original against its recording and lists what now answers differently, and a GitHub Action runs `gate` on every push.
- **You make the calls:** when you correct the port's behavior, `rules --add "<rule>"` keeps it, and every later agent prompt includes it; everything rust-anything generates lives in `<repo>/rust/`; `enable` edits the original's files with one removable block.
- **Agent access surface:** `rust-anything setup` adds it to Claude Code, Codex, Cursor, Gemini CLI and OpenCode in one step; any MCP client can run `rust-anything mcp`; the skill also installs on its own with `npx skills add erkamyaman/rust-anything`; `.claude-plugin`, `.codex-plugin` and `.agents/plugins` are included.
- **A free Rust beginner book, included:** the repo ships "Rust for Everyone", a free beginner book whose every code example was compiled and run, in 15 languages including Simplified Chinese.
- **Bridging mechanisms:** napi-rs or wasm-bindgen for TS/JS, PyO3 for Python, C ABI for C, cgo for Go, Magnus for Ruby, JNI for Java.

## Typical use cases

1. **Speed up the hottest function:** `profile` finds the most expensive function under a real workload, `go` ports it to Rust, `bench` compares both sides on the spot, and it only goes live once `gate` passes.
2. **Port a whole CLI to Rust:** `app record` captures the CLI's exit codes and output, `front-door` + `wire` migrate it unit by unit, and `lift` finishes with a pure Rust binary.
3. **Migrate an HTTP service:** `--http` records the answer to every request, `--effects` checks webhooks and emails together, and `--db-dump` compares the database request by request.
4. **Rewrite a legacy library, behavior intact:** port library functions one at a time — real libraries like CPython's colorsys only count as done when all 2,400 recorded cases pass, not when they "look right".
5. **Decide whether to migrate at all:** `analyze` / `profile` only produce reports and cost no tokens — which units to port, what the risks are — so the team reads the plan before lifting a finger.

## Architecture

The README contains no standalone architecture diagram file; the architecture below is transcribed from the README's own "record → diff → gate" workflow and three layers, with no fabricated image links. The README includes Trendshift ranking badges and download badges; the case cards use the real verification data from its Languages table.

```
Original app (TS / Python / Go / Java / C / Ruby …)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Recording layer (record / app record)                        │
│ Runs the original's real code: return values, throws, prints,│
│ stdout/stderr, side effects (HTTP, SMTP, DB dump) +          │
│ --pin-clock to fix the clock and random numbers               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ 1 Bridge │───▶│ 2 Port   │───▶│ 3 Diff   │───▶│ 4 Gate   │
│ bridge   │    │ agent    │    │ replay   │    │ fmt /    │
│ napi /   │    │ writes   │    │ every    │    │ clippy / │
│ PyO3 /   │    │ the Rust │    │ recorded │    │ tests /  │
│ cgo / JNI│    │ code     │    │ case     │    │ unsafe   │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
        ▲              │               │               │
        └────── enable: switch on in place (disable to revert) ─┘
                       │
              ┌────────┴────────┐
              │ Ongoing safety: drift · GitHub Action runs gate on every push
              │ Obligations: obligations / attest / waive (writes an ADR)
              └─────────────────┘
```

- **Three layers:** the first is the "recording layer" (record / app record — running the original's real code to collect ground truth); the second is the "migration layer" (bridge → port → diff → gate, four steps, one unit at a time); the third is the "assurance layer" (enable/disable switching, drift detection, the obligations list, and a GitHub Action that runs gate on every push).
- **Tech stack (per the README):** a Rust CLI (distributed via crates.io and npm), napi-rs / wasm-bindgen, PyO3, C ABI, cgo, Magnus, JNI; an MCP server; a GitHub Action.
- **Key invariants:** done always means behavior reconciliation, never just "the tests pass"; error types must match; everything generated lives in `<repo>/rust/`; decisions (attest / waive) are always made by a person — the MCP server only reads, it never decides.
- **Trust boundary:** recording runs the original's real code — the README warns explicitly to work on a copy and point servers at a test database; `record --sandbox` and `app record --sandbox` run with no network, the repository read-only and a CPU limit.
- **Popularity chart:** star-history growth curve (verified direct image link): https://api.star-history.com/svg?repos=erkamyaman/rust-anything&type=Date

## Install & usage

```bash
# Fastest start: paste this into your coding agent
#   Install Rust Anything with npm i -g rust-anything, then run rust-anything setup.
#   Run rust-anything go -- <slow command of this app> and finish the port
#   until rust-anything gate passes.

# Install it yourself:
cargo install rust-anything   # or: npm install -g rust-anything
rust-anything setup           # adds it to Claude Code, Codex, Cursor, Gemini CLI and OpenCode
rust-anything doctor          # checks the runtimes your original needs, with the fix for each

# Install only the skill (no CLI):
npx skills add erkamyaman/rust-anything

# Common commands:
rust-anything analyze <repo>              # ranked migration plan (report only, costs no tokens)
rust-anything profile <repo> -- <workload> # what is hot under a real workload
rust-anything go -- <workload>            # port one unit: bridge, record, port, diff, gate, switch on
rust-anything gate <crate>                # the definition of done: all cases match + all checks pass
rust-anything app record --http <app>     # record a whole server's behavior
rust-anything app front-door              # Rust front door takes the entry point, rest falls back
rust-anything app lift                    # finish with a pure Rust app
rust-anything mcp                         # MCP server for any MCP client
```

- **Prerequisites:** a Rust toolchain (for the cargo install) or Node.js (for the npm install); `setup` writes each agent's config file.
- **How to use:** install → `setup` to connect your agents → `analyze` / `profile` to see the plan and the hot spots → `go -- <slow command>` to port the first unit → `enable` once `gate` passes; for a whole app, go `app record` → `front-door` → `wire` → `lift`.
- **Note:** recording runs the original's real code — always work on a copy, point servers at a test database, or use `--sandbox`; the Linux sandbox path has not been run yet (stated in the README, see STATUS).

## Source & links

- Source repository: https://github.com/erkamyaman/rust-anything
- Website & docs: https://rustanything.ai/ (agent install guide: https://rustanything.ai/llms.txt)
- Publisher: Erkam Yaman (solo maintained, Türkiye; X: @RustAnything, @erkamyaman_ng)
- License: MIT or Apache-2.0, dual licensed (either, at your option)
- Measured references: GitHub repo page https://github.com/erkamyaman/rust-anything (2026-12-03 00:56 UTC: 13,120 stars, 1,092 forks; created 2026-11-16T12:10:36Z; 981 commits; 25 releases); last-7-day popularity: hotskills.dev (updated 2026-12-02): ★ 13.1k (+3.5k / 7 days), hottest right now, Heat 9.9; #1 Rust repo of the day and week on Trendshift; status: actively maintained, updated 2026-12-02

## Douyin copy

- 标题：17 天涨 1.3 万星的 Rust 搬家神器
- 正文：rust-anything 帮你把应用一段一段重写成 Rust，每搬一段都拿原版的真实行为逐条核对，跑起来一样才算数，支持 TS、Python、Go、Java 等 12 种语言。建仓 17 天已涨到 13,120 星，源码在 erkamyaman/rust-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Rust
- 发布由用户手动操作。

## YouTube copy

- Title: This Skill Rewrites Your App in Rust — Piece by Piece, Verified
- Description: rust-anything ports your app to Rust one unit at a time, checking every port against the original's recorded behavior — a port only ships when `gate` passes. 12 languages supported, 13,120 stars in 17 days. Source: erkamyaman/rust-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Rust
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2128300237580300378) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-03; star counts and other popularity data are measured on the recommendation date (2026-12-03) and keep growing — check the repository page for live numbers.*
