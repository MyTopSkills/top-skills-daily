# Ep. 24 · REA (2026-11-16)

**Repository:** https://github.com/morluto/rea
**Category:** Search, Data & Reverse Engineering
**Date:** 2026-11-16

**Summary:** One MCP that lets your agent reverse engineer any software without the source code — from app behavior all the way down to the native binary.

## Why this pick

- **#1 star gainer on all of GitHub last week:** #1 on the GitHub Trending weekly list (2026-11-09 to 11-15), +17,604 stars in a single week (source: ghtrends.dev weekly, updated 2026-11-16).
- **Stars (measured on the GitHub repo page, 2026-11-16 00:56 UTC): 461,986 stars, 113,125 forks**; MIT license; created 2026-04-14, 7,996 commits, 40 releases; the README already carries a "🎉 400,000 GitHub stars" milestone.
- **Fresh release:** v6.9.0 released 2026-11-11 (5 days ago), with highlights including "build and test desktop tasks from recorded app state", more offline-checkable deliverables (app packages, firmware, NTFS forensics, API contracts, V8 code caches), and evidence pagination with coverage.
- **Why this one over other hot repos this week:** Caveman (119K stars, v4.1.0 just shipped) is also on the charts this week, but it is a "save tokens with phrasing" gag that already went viral in September, and its angle is more humorous; openai/codex-security (~12K stars) overlaps with the Ep. 1 Cloudflare security-audit review route; awesome-gamedev-agent-skills (a 79-skill game-dev pack) gets its heat mostly from skills.sh installs rather than the repo itself. REA is the first "reverse engineering" skill in the series — a brand-new angle — and it was last week's #1 star gainer site-wide.

## What it does

REA solves one core problem: **you see a feature you like, but there's no source code, so you don't know how it works.** Reverse engineering used to mean opening Hopper/Ghidra by hand and chewing through assembly; REA packages that capability as one MCP so the agent checks it for you, hands back the evidence and the limitations together, and then explains it from the evidence — or even writes you an implementation to match.

- **One MCP, 30+ kinds of analysis targets:** native binaries (pseudocode, assembly, strings, symbols, calls and references), JavaScript / Electron apps (modules, imports, source maps, routes, IPC, native addons), .NET assemblies, Android APKs (manifest, classes, decompiled methods), websites (page structure, scripts, network observations, screenshots), packet captures (HAR / SAZ), firmware, Go / Rust binaries, GPU code objects, model files (GGUF / safetensors), SQLite, WASM, EVM bytecode, macOS crash reports, and more (full table in the README's "What you can analyze").
- **Evidence first, no invented conclusions:** Every analysis runs locally, and results come with evidence and limitations — what can be checked gets code and citations, what can't be checked is explicitly marked unknown, so the agent never writes guesses into an implementation as if they were facts.
- **Plugs into mainstream reverse-engineering engines:** Native analysis can connect to Hopper, Ghidra, IDA, or Kuna you already have (setup can install Hopper for you with approval); static JS and .NET checks need no native engine at all; offline checks also support objdump and Rizin.
- **Two ways to use it:** Ask the agent ("figure out how search works in the Notes app, show me the evidence, then build me a similar feature"), or hit the terminal directly (`npx -y rea-agents@latest analyze-javascript-application /path/to/app --json`).
- **Bonus: it can build RL training environments:** Turn a recorded web app session into agent-callable tools and export them as an AgentEnv environment for reinforcement-learning training or evaluation; desktop apps can also get an environment recorded from a single sentence describing a task.
- **Runs locally, clean privacy:** Analysis happens entirely on your machine and the target app is never uploaded (your agent's own model provider's data policy is a separate matter); the MCP uses a compact schema by default to save context, and output schemas are not broadcast by default — the server validates them itself.
- **Docs in many languages:** The README has 23 language versions (including Simplified Chinese); the website rea.tools has illustrated guides and a library of real cases.
- **Note:** Requires Node.js 22.x (≥22.23.4) / 24.x (≥24.22.1) / 26.12.1+; commercial reverse-engineering tools (IDA Pro, Hopper, JEB) must be licensed legally by you — REA doesn't provide cracks or licenses; for legitimate research, education, interoperability, and software you have the right to inspect only (README Disclaimer, quoted).

## Typical use cases

1. **Learning a competitor's good feature:** Let the agent check "how is this search implemented", get the evidence chain, then write your own implementation from it — no guessing at a black box.
2. **Tracing an Electron app's internals:** For example Notion's clipboard feature — starting from the renderer-process API, following preload and IPC into the main process, then looking at the rich-text clipboard format (a real case from the official Showcase).
3. **Building practice environments for agents (RL training / evaluation):** Record a web app session, export an AgentEnv environment, and let the agent practice tasks like "find the issue, create the folder" inside it without running the original app.
4. **Old games and binary archaeology:** The bullet-ring calculation in a 16-bit DOS game, the sound-panning algorithm of a classic game's audio — both can be recovered from the binary and verified with tests.
5. **Pre-release security checks on app deliverables:** Check APK signatures, PE certificates, app package resource manifests, and release exposure (`rea audit-release-exposure`) before shipping.

## Architecture

The repo README includes an official flow diagram (verified openable), a four-step loop:

![REA investigation flow](https://raw.githubusercontent.com/morluto/rea/main/website/public/assets/figures/rea-investigation-flow.svg)

Flow diagram direct link (verified 2026-11-16 00:58 UTC, renders normally in the browser): https://raw.githubusercontent.com/morluto/rea/main/website/public/assets/figures/rea-investigation-flow.svg

- **Ask layer:** Your agent + a local target (app / binary / browser), asking the question to figure out.
- **Inspect & trace layer:** REA connects via MCP / CLI, with "local analysis adapters" (Analysis tools / Local analysis adapters) below it, calling Hopper / Ghidra / IDA / Kuna or built-in static checks.
- **Evidence layer (Read the evidence):** Returns code, references, and unknowns — conclusions always carry evidence and limitations.
- **Use-what-you-learn layer:** The agent explains, implements, and tests from the evidence; if there are follow-up questions, it loops back from step 4 to step 2 to dig deeper.
- **Distribution layer:** npm package `rea-agents` (`npx rea-agents setup` registers the MCP + workflow instructions in one go, supporting Claude Code, Codex, Cursor, Gemini CLI, Grok Build, and more), the skills.sh skill page, and Claude Code / Codex plugins plus a Cursor Marketplace plugin.
- **End-to-end data flow:**

```
Your question ──▶ agent asks (local target)
                       │
                       ▼
        REA (MCP / CLI) ──▶ local analysis adapters ──▶ Hopper / Ghidra / IDA / Kuna / built-in static checks
                       │
                       ▼
        Evidence returned: code + references + unknowns
                       │
                       ▼
        agent explains / implements / tests ──▶ follow-up questions loop back to the inspect layer
```

## Install & usage

```bash
# One command to connect to your agent (recommended):
npx rea-agents setup
# Follow the prompts to pick your agent, confirm the changes, and restart the agent
# Supports Claude Code, Codex, Cursor, Gemini CLI, Grok Build, and more

# Ask your agent (swap Notes for your target app):
# Understand how search works in the Notes app, show me the evidence,
# and build a similar feature for my project.

# Analyze a JS / Electron app directory directly from the terminal:
npx -y rea-agents@latest analyze-javascript-application /absolute/path/to/app --json

# Keep a persistent rea command:
npm install --global rea-agents
rea --help

# Stay up to date (REA iterates fast):
rea update
# or
npx rea-agents@latest setup
```

- **Note:** Deep native analysis needs one of Hopper / Ghidra / IDA / Kuna (setup can install Hopper for you with approval); static JS and .NET checks need none; on Linux, Ghidra, JADX, and others need a procps-compatible system `ps` to start.

---

## Source & links

- Source repo: https://github.com/morluto/rea
- Website: https://rea.tools/
- Guides: https://rea.tools/guides/
- Real-case library: https://rea.tools/showcase/
- skills.sh skill page: https://skills.sh/morluto/rea/reverse-engineer-anything
- npm package: https://www.npmjs.com/package/rea-agents
- Star History: https://www.star-history.com/?repos=morluto%2Frea&type=date
- License: MIT (measured on the repo page, 2026-11-16)
- Language: TypeScript + integrations with various native analysis engines; requires Node.js 22.x / 24.x / 26.12.1+

## Douyin copy

- 标题：不用源码，也能看懂任何软件？这 skill 上周涨星全站第一
- 正文：REA 让你的 agent 不用源码就能逆向任何软件——原生二进制、Electron 应用、APK、网站全都能查，每个结论都附证据。上周 GitHub 全站涨星第一（+17,604 星），v6.9.0 刚发布。源码：github.com/morluto/rea。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #逆向工程 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Your Agent Can Reverse Engineer ANY App — No Source Code Needed | Top Skills Daily Ep. 24
- Description: REA gives your coding agent one MCP to reverse engineer anything — native binaries, Electron apps, APKs, websites — with evidence behind every finding. It was the #1 star gainer on all of GitHub last week (+17,604 stars, 461,986 total). The DX-Ball showcase: rebuilt C code passed 3,205 original x86 cases and reproduced all 63 compiled function bytes. Source code: github.com/morluto/rea
- Tags: #TopSkillsDaily #AIAgent #OpenSource #ReverseEngineering #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2122138523281072360) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-16) and keep growing — check the repository page for live numbers.*
