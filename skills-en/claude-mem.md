# Ep. 10 · claude-mem (2026-11-02)

**Repository:** https://github.com/thedotmack/claude-mem
**Category:** Coding & Productivity
**Date:** 2026-11-02

**Summary:** A cross-session memory compression system: not a chat-log backup, but a way for the agent to automatically record what it did when a session ends and automatically hand the relevant context back when a new session opens — closed sessions don't break the thread.

## Why this pick

- **It topped the charts just yesterday**: GitHub's trends daily, Daily Diff, put claude-mem at #1 on its 2026-11-01 daily chart, with about **+1,700 stars that day**; the Week 44 chart (October 26 – November 1) also ranks it near the top.
- **It is already first-tier in scale**: live check of the repository page on 2026-11-02 shows **109,287 stars, 9,565 forks, and 3,782 commits**, with the current version **v15.8.1** (shown as Latest, with a commit published just 5 hours earlier).
- **Still updating at a high frequency**: the official architecture docs were updated on 2026-10-20; v5.5.0 renamed the search skill from "search" to "mem-search" and raised trigger effectiveness from 67% to 100% (per the docs); the repo recently added new hosts — Grok Bot, T3 Code, OpenClaw Gateway, DeepSeek Harness, and others — matching the second-priority rule of "a classic with major recent updates".
- **A change of track from previous issues**: Episodes 6–9 were four straight design skills (Hallmark, baoyu-design, ai-design-skills, unslop); this issue switches to the memory track: design solves "does what you build look human-made?", memory solves "does the agent still remember tomorrow what it did yesterday?"

## What it does

claude-mem's core is a pipeline of "record it, compress it, hand it back when needed" — fully automatic, no manual note-taking required:

**Step 1 — Hooks record automatically (Lifecycle Hooks)**

The plugin hooks Claude Code's lifecycle events: SessionStart (session opens), UserPromptSubmit (message sent), PreToolUse (before reading a file), PostToolUse (after every tool call), Stop (when it stops), and SessionEnd (session ends) — each one a shell-free `claude-mem hook claude-code <event>` command. In other words: you just work normally, and it quietly records tool calls and observations in the background — no need to tell it "remember this".

**Step 2 — Worker processing + local storage**

A local Worker service (Express HTTP API, managed by Bun, default port `37700 + (uid % 100)`) reads the observation records, uses the Claude Agent SDK (or Gemini / OpenRouter) to generate semantic summaries, and writes them back to a **SQLite** database (`~/.claude-mem/claude-mem.db`, with FTS5 full-text indexing); an optional **Chroma** vector store handles semantic retrieval. There is also a React-based Viewer interface (bundled with the Worker, with SSE live updates) for watching the memory stream in real time and filtering by project.

**Step 3 — The next session is injected automatically**

When a new session starts, the SessionStart context hook reads the relevant summaries from the store and injects them into the context — the bug you were halfway through yesterday, the interface conventions you settled on, the pitfalls you hit — all picked up without being re-explained.

**Step 4 — Three-layer progressive disclosure for memory lookup (the key to saving tokens)**

Looking up memory doesn't dump everything at once; the `mem-search` skill / MCP tool works in three layers:

1. `search` — first returns a compact index, about 50–100 tokens per result;
2. `timeline` — if a result looks interesting, view the context around it on the timeline;
3. `get_observations` — finally fetch the full details of only the few IDs you filtered, about 500–1,000 tokens each.

The README states this "filter first, fetch later" approach saves about **10× tokens**; the docs give another set of numbers: the skill approach saves about 2,250 tokens per session versus the MCP approach (a skill preamble of about 250 tokens + full instructions of about 2,500 tokens loaded on demand).

**Other things worth knowing**

- **Privacy controls**: content wrapped in `<private>` tags is never stored; the screenshot feature is off by default and needs manual opt-in, and cloud sync only uploads when enabled.
- **Team sharing**: TeamBrain is an optional shared workspace — each person decides what to share, while personal requests and review notes stay separate.
- **Multiple hosts**: besides Claude Code, there are install paths for OpenClaw Gateway (one-click `curl … | bash`), Cursor, Grok Bot, T3 Code, Pi, DeepSeek Harness, OMP, and more; note that `npm install -g claude-mem` only installs the SDK and does not register hooks — you must use `npx claude-mem install` or install from the plugin marketplace.
- **Limitations (as stated)**: after installing, you first need to log in via email magic link in a browser and claim a memory key to use the official observer (30-day free trial, after which it falls back to your own Anthropic plan); you can also skip login with `--provider` and use your own OpenRouter / Gemini key or a local observer. Memory lives locally + optional cloud sync, so moving to a different machine is your own job to handle; it records "what was done", not decisions for you — if the direction was wrong, it will only help you remember the wrong direction more firmly.

## Typical use cases

1. **Yesterday's bug, fixed today**: the auth bug you were halfway through locating yesterday — open a new session today and ask "where did we get to with that auth bug yesterday?", and it pulls the relevant observations and conclusions from the timeline without making you re-explain the error and the investigation.
2. **A long project across weeks**: a feature built over several weeks — each time you open a session it brings back the last session's interface conventions, todos, and pitfalls, instead of spending half an hour "waking up" the agent first.
3. **Switching agents or projects without breaking the thread**: the same memory works across Claude Code, Codex, OpenCode, and other hosts (once installed via each host's install path) — switching tools doesn't mean switching brains.
4. **Team handoffs and retrospectives**: use TeamBrain to share records of "why this module was decided this way" so new joiners check the memory before acting; the Viewer filters by project and replays the memory stream for a given period, so retrospectives have evidence to work from.
5. **Setting rules for the agent and checking old debts**: to find out "have we already hit this pitfall before?", just ask in natural language (e.g. "What bugs did we fix?") — the three-layer retrieval gives you the index first, then the details, without digging through dozens of pages of chat history.

## Architecture

The repo README contains **no architecture or flow diagram** (only a star-history chart at the top), and the official architecture docs page is likewise text-only, so no image is attached here; the text architecture below is verified against the repo README and the official architecture docs (docs.claude-mem.ai/architecture/overview, updated 2026-10-20):

```
New session starts (SessionStart hook)
        │
        ▼
┌─ Injection layer: context hook ───────────────────┐
│  Reads relevant summaries from SQLite and injects │
│  them into this session's context                 │
└──────────────┬────────────────────────────────────┘
               ▼
┌─ Recording layer: lifecycle hooks ────────────────┐
│  UserPromptSubmit / PreToolUse(Read) /            │
│  PostToolUse(*) / Stop / SessionEnd —             │
│  one claude-mem hook claude-code <event> per event│
└──────────────┬────────────────────────────────────┘
               ▼
┌─ Processing layer: Worker service ────────────────┐
│  Express HTTP API (managed by Bun, SSE live push) │
│  Uses the Claude Agent SDK (or Gemini / OpenRouter)│
│  to turn observation records into semantic summaries│
└──────────────┬────────────────────────────────────┘
               ▼
┌─ Storage layer: SQLite + optional Chroma ─────────┐
│  SQLite stores sessions, observations, summaries; │
│  FTS5 full-text index; Chroma for semantic vector │
│  retrieval; files live at                          │
│  ~/.claude-mem/claude-mem.db                      │
└──────────────┬────────────────────────────────────┘
               ▼
┌─ Retrieval layer: mem-search / MCP, 3-layer disclosure ┐
│  search (compact index) → timeline (timeline) →        │
│  get_observations (fetch only the filtered details)    │
│  Plus an HTTP API and a React Viewer interface (/viewer)│
└────────────────────────────────────────────────────────┘
```

The key architectural idea is "**record everything, compress it thin, fetch it only when needed**": hooks guarantee everything is recorded (without relying on people to note things down), the Worker + summaries guarantee it is stored thin (semantic summaries, not raw streams), and three-layer disclosure guarantees it is fetched only when used (index first, details later, tokens spent where they matter). Another idea is "**local first**": the store is local SQLite, the Worker runs locally, and cloud sync and the hosted observer are options, not requirements.

## Install & usage

```bash
# Most common: one command installs it (afterward, log in via email in a browser to claim your key; login can be skipped with --provider)
npx claude-mem install

# Other hosts
npx claude-mem install --ide opencode   # OpenCode 1.3.4+
npx claude-mem install --ide t3code    # T3 Code (Codex / Claude Code)
npx claude-mem install --ide pi        # Pi
npx claude-mem install --ide antigravity

# Or install from the Claude Code plugin marketplace
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem
# Restart Claude Code after installing; context from old sessions appears automatically in new sessions

# OpenClaw Gateway
curl -fsSL https://install.cmem.ai/openclaw.sh | bash
```

Looking up memory (the MCP tool's three-layer usage, README's own example):

```
search(query="authentication bug", type="bugfix", limit=10)
# Look at the index first, pick #123 and #456
get_observations(ids=[123, 456])
```

---

*Data verified on 2026-11-02; the star count (109,287), fork count (9,565), commit count (3,782), creation date (2025-08-31), license (Apache-2.0), and version (v15.8.1) were all measured live on the GitHub repository page that day; the 2026-11-01 daily-chart #1 ranking and +1.7K stars that day are from Daily Diff's trends daily; the v5.5.0 effectiveness, ~2,250 tokens saved per session, Worker port, and database path are as stated in the official architecture docs (updated 2026-10-20); the ~10× token savings and the token magnitudes for index vs details are the repo README's own statements. Neither the README nor the official architecture docs contain an architecture or flow diagram, so no image is attached for this issue; the architecture is described in text.*

---

## Douyin copy

标题：换个会话就失忆？给它装个记忆

正文：claude-mem 不备份聊天记录，它在后台自动记你做过的事、压成摘要，下个会话自动还回来，昨天调的 bug 今天接着修。11 月 1 日登上 GitHub 日榜第一，仓库 109287 star，源码在 thedotmack/claude-mem，Apache-2.0 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #Agent记忆

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: New Session, Same Memory? Meet claude-mem

Description: claude-mem doesn't back up chat logs — it quietly records what your agent does, compresses it into summaries, and hands the context back next session, so yesterday's bugfix resumes today. #1 on GitHub's daily trending Nov 1, 109,287 stars. Source: thedotmack/claude-mem, Apache-2.0, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #AgentMemory

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-02) and keep growing — check the repository page for live numbers.*
