# Ep. 33 · Caveman (2026-11-25)

**Repository:** https://github.com/JuliusBrussee/caveman
**Category:** Coding & Productivity
**Date:** 2026-11-25

**Summary:** A skill + local proxy that makes your coding agent say less and read less — shorter replies, smaller tool outputs, code untouched, brain still big.

## Why this pick

- **122K stars and still climbing:** measured on the GitHub repo page (2026-11-25 00:56 UTC): **122,650 stars, 7,158 forks**, Apache-2.0 license; created 2026-04-04, 2,065 commits, 59 releases. A third-party report on Nov 15 counted about 120.4K stars (growing about +508 stars/day); about 2,250 more stars in the 10 days since.
- **Backed by external measurements, not just its own claims:** Adobe Research's CAVEWOMAN paper cites this repo — costs down 1.4–2.4× across 8 models and 5 datasets; JetBrains' paired A/B test on 86 real coding tasks found no measurable quality loss (p = 0.82) with 8.5% fewer output tokens; Elasticsearch Labs' replication saw 63.6% fewer response tokens, concluding "zero information loss".
- **Topped the charts:** Hacker News #1 (904 points), GitHub Trending overall #1 in July 2026, Trendshift #1 repo of the day in April 2026; ThePrimeagen's video verdict: "No way this actually works."
- **Major recent updates (explained per task rule 6):** not a brand-new release — the repo was created in April 2026 and is now in the 4.x major-version era: 4.0 (2026-10-13) expanded caveman from a single skill into "six rocks" (Say less / Read less / Auto / Blocks / Waste fixes / Browse), latest version v4.2.0; November also brought the free **Caveman Code** (a terminal coding agent, same subscription, same window), which on Terminal-Bench 4 costs 21% less per solved task than Codex (GPT-6.1 Sol: $1.21 vs $1.52).
- **A new angle:** past episodes were mostly skills that make an agent "better at doing things"; Caveman makes an agent "cheaper" — it saves the token bill, filling the "cost control" gap in the agent ecosystem; and the author states the limitations of each number in the README (see the honest note at the end), so the numbers are more trustworthy than projects that only report wins.

## What it does

Caveman solves this problem: most tokens in an agent session are wasted on verbiage — small talk, hedging, repeated context, and tool outputs of tens of thousands of tokens: logs, JSON, CSV, test output. Its approach has two halves. README: "Caveman make your AI agent say less and read less. Code stay exact. Brain still big."

- **Say less (compressed reply style).** A set of writing rules: answer first, no small talk, no repeating the question; one idea per sentence, max 20 words, active voice; articles can be dropped, but *not / never / no / only* are never dropped, and numbers and units stay exact; code, commands, paths and error messages are reproduced verbatim. Based on ASD-STE100, the controlled English of aircraft maintenance manuals. Three strengths: `/caveman` (standard), `/ultracave` (aggressive), `/megacave` (classical Chinese). Measured (10 dev questions, Claude Opus 5.5): no instruction 6,983 tokens → "Answer concisely." 4,334 → `/caveman` 4,119 → `/ultracave` **2,693**. The README honestly notes: the real baseline is "Be concise" — `/caveman` only saves a further 3% (median) on top of it, `/ultracave` saves 35%.
- **Read less (tool output compression).** A local proxy compresses logs, JSON, CSV and test output before the model reads them; the original text stays on local disk and the agent can retrieve it anytime. Measured (6 synthetic large-tool-output tasks, 18 control groups, August 2026 engine): whole-session input tokens down **33.2%** (885,793 → 591,673); single-file compression is more dramatic: CSV 28,041 → **314** (98.9% saved), logs 22,810 → 348, YAML 20,447 → 178, test output 18,806 → 203, JSON 18,837 → 281; 18/18 control-group answers were all correct. HTML has no compressor yet and actually got 9.9% worse — the README keeps that red line undeleted.
- **Auto (new): pick model and effort per question.** An Auto option appears in the agent's model picker: hard problems go to big models, easy ones use less. Measured (85 real coding tasks, SWE-Interact + SWE-Together, one try each): Opus 5.5 xhigh $7.83 per question, 44.3% solve rate, median 35.2 minutes; Auto (Claude models only) $3.59, 43.7% solve rate, median 15.9 minutes — cost **0.46×**, less than half the time. Requires a free login to enable; only available in Claude Code, OpenCode, and Codex signed in with ChatGPT.
- **Blocks (new): reusable code-pattern scripts.** Agents habitually hand-write the same script over and over (e.g. `go test -v ./... | tail -20`); Blocks store common scripts in the repo, checked on every PR, and the agent calls one line directly next time. Measured: `go test -v ./...` (326 tests) originally 10,561 tokens → agent's hand-written tail version 397 → Block `test-summary` **76**; a 1.4 MB JSON file 251,893 → Block `json-peek` 227. Eight built-in Blocks: `json-peek`, `jsonl-stats`, `test-summary`, `first-error`, `wait-for`, `grep-defs`, `http-json`, `replace-in-file`. Currently pre-release (v0.1.0-rc.5), Python only, no sandbox.
- **Waste fixes (token-waste diagnosis):** `caveman learn` scans your machine's existing agent history, ranks where tokens went, and applies fixes one diff at a time; a new "warm cache" feature keeps Anthropic's prompt cache alive while you step away.
- **Browse (browsing compression):** `caveman browse <url>` compresses a web page into an agent-sized version; a 200-row table's Playwright snapshot goes from 15,704 tokens → **121**; whole pages are 14.9% smaller than Playwright's.
- **Supports 30+ agents:** Claude Code, Codex, Gemini CLI, Cursor, OpenCode, Windsurf, Cline, Copilot and more, covered in one install; plus a Claude plugin, a Gemini extension, and middleware for Vercel AI SDK / LangChain / OpenAI / Anthropic calls.
- **Privacy (quoted verbatim from the README):** the skill itself runs locally and sends nothing (exception: `/caveman-compress` sends the file to be compressed to your configured model provider); the CLI sends usage statistics by default (commands, token counts, a random install ID, OS, IP), with no prompts, code or file paths; `caveman telemetry off` or `DO_NOT_TRACK=1` turns it off permanently; Auto only sends your last two questions and similar data to Caveman Cloud after you log in and select it, and the free plan may retain them to improve routing.

## Typical use cases

1. **Read long logs without burning money:** a production error dumps 20,000 lines of logs; instead of reading all of them before analyzing, the agent first compresses them to 300+ tokens, still finds the root cause, and the session input is halved.
2. **Slim down an API bill:** in pay-per-use agent sessions, verbose replies are the biggest cost; `/ultracave` cuts each reply from nearly 7,000 tokens to about 2,700, with code and errors untouched.
3. **Handle big JSON / CSV:** a 1.4 MB JSON response file or a CSV with tens of thousands of rows — the agent no longer loads it all into context; Blocks like `json-peek` pull out just the key fields.
4. **Cut costs on long sessions:** multi-turn debugging sessions get more expensive as they run; Read less cuts whole-session input by 33.2%, and Auto routes easy questions to cheaper models / lower effort, bringing cost to about half.
5. **Save money on your own agent:** Caveman Cloud (the cloud part of the same project) gives agents you build yourself observability + evaluation + automatic cost-cutting: it proposes cheaper approaches, tests them first on recorded real traffic, and only opens a PR after you approve — when the answers are just as good.

## Architecture

The README contains no embedded architecture or flow diagram (measured 2026-11-25); the architecture below is transcribed from the README's "Six rocks, one install" section and its subsections, with no fabricated image links. The README top has a star-history chart (generated by star-history.com), which can serve as evidence of its popularity.

```
Your question (verbatim, never rewritten)            Tool output (logs / JSON / CSV / test output)
        │                                        │
        ▼                                        ▼
┌──────────────────┐                    ┌──────────────────┐
│  Say less (skill) │                    │  Read less (local proxy)│
│  /caveman · /ultracave · /megacave   │  Compressed before entering context      │
│  Answer first, one idea per sentence, code verbatim │  Original kept on local disk, retrievable│
└────────┬─────────┘                    └────────┬─────────┘
         │                                        │
         ▼                                        ▼
┌──────────────────────────────────────────────────────────┐
│  Auto (new): pick model + effort by question difficulty (login required) │
│  Blocks (new): common scripts stored in the repo, agent calls one line  │
│  Waste fixes: caveman learn ranks where tokens go, fix per diff         │
│  Browse: web page compressed to a 121-token version                     │
└──────────────────────────────────────────────────────────┘
         │
         ▼
  Model (your own subscription / key, works across 30+ agents)
         │
         ▼
  Caveman Cloud (optional, for agents you build): observability → evaluation → auto cost-cutting proposals → PR only after you approve
```

- **Two compression pipelines that do not overlap:** Say less only handles the output tokens the model "says" (output tokens usually cost several times more than input); Read less only handles the tool-output tokens the model "reads"; neither touches harness overhead like system prompts or tool definitions.
- **Two key design decisions (from the README's "Proof" section):** Adobe's research found rewriting *your* prompt makes answers worse, so caveman never rewrites user prompts; JetBrains found agent sessions are mostly code and tool calls, and style does not touch those, so compression only lands on what the agent reads and what it runs.
- **Originals are recoverable:** all compressed tool-output originals stay on local disk and the agent can retrieve them anytime; `/caveman-compress` backs up memory files before rewriting them.
- **Everything on by default, each with its own switch:** all six rocks are enabled after install; `caveman status` shows the state, `caveman off browse` turns one rock off; only Auto needs an account (free).

## Install & usage

```bash
# Install everything with one command (Mac / Linux / Windows), auto-detects installed agents
npx @caveman-ai/cli@latest

# Skill only, no proxy
npx skills add JuliusBrussee/caveman -g

# Claude Code plugin (auto-starts each session, also applies to subagents)
claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman

# Gemini CLI
gemini extensions install https://github.com/JuliusBrussee/caveman

# Install to every agent on one machine at once
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.2.0/install.sh | bash

# Windows PowerShell
irm https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.2.0/install.ps1 | iex
```

- **Prerequisites:** Node.js 22.13+; after installing, just keep using your usual `claude`, `codex` and other commands — caveman is already active; it uses your own subscriptions and logins, and does not resell tokens.
- **Using it inside an agent:** type `/caveman` (in Codex it is `$caveman`) to enable, `/ultracave` for the more aggressive mode, `/megacave` for the classical-Chinese version; say `stop caveman` to restore the original behavior. `/caveman-commit` writes a one-line Conventional Commit; `/caveman-review` gives line-by-line review verdicts; `/caveman-stats` shows this session's real token usage.
- **Common terminal commands:** `caveman status` (which rocks are on), `caveman learn` (where tokens go), `caveman trial -- claude` (A/B test on your own real work), `caveman shrink -- pnpm test` (compress noisy command output), `caveman doctor` (one problem per line + how to fix it).
- **Honest note (limitations stated in the README itself, quoted):** Auto's 0.46× cost is a mid-experiment result — the experiment is only half run, and the 0.5-point solve-rate gap cannot be distinguished at this sample size (±7); Read less's 33.2% was measured with the August 2026 old engine, and HTML has no compressor yet; the skill's own rules cost about 1,160 input tokens; when you pay per request (e.g. GitHub Copilot), shorter replies save no money; Blocks is pre-release, Python only, no sandbox.
- **Note:** if you installed a version before 4.0, add `@latest` to the install command, or the old local version takes precedence.

## Source & links

- Source repository: https://github.com/JuliusBrussee/caveman
- Website: https://caveman.so
- Docs: https://docs.caveman.so
- Technical report (The caveman phenomenon): https://caveman.ac/labs/articles/caveman-phenomenon
- Author: Julius Brussee (Caveman Labs)
- License: Apache-2.0 (measured on the repo page, 2026-11-25; Apache-2.0 across the whole repo since 3.0.0)
- Publisher: Julius Brussee / Caveman Labs
- Measured references: GitHub repo page https://github.com/JuliusBrussee/caveman (2026-11-25 00:56 UTC: 122,650 stars, 7,158 forks); Nov 15 AI hot-repo report https://raw.githubusercontent.com/JuliaYu907/github-ai-radar/main/reports/2026-11-15/github_ai_hot_repo_2026-11-15_en.md (120.4k stars at the time, +508 stars/day)

## Douyin copy

- 标题：AI 废话太多？这个技能让它闭嘴省钱
- 正文：Caveman 让 coding agent 说得更少、读得更少：同样一个 React 修复，63 个 token 变成 20 个；整个会话输入 token 少 33.2%，代码一字不动。12.2 万星，源码在 JuliusBrussee/caveman。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Your AI Talks Too Much — This Skill Cuts Tokens by a Third
- Description: Caveman makes your coding agent say less and read less: the same React fix drops from 63 tokens to 20, and whole sessions use 33.2% fewer input tokens — code untouched. 122K stars and climbing. Source: JuliusBrussee/caveman.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2125399270886904020) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-25) and keep growing — check the repository page for live numbers.*
