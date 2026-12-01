# Ep. 17 · archify (2026-11-09)

**Repository:** https://github.com/tt-a1i/archify
**Category:** Design & UI
**Date:** 2026-11-09

**Summary:** One sentence turns your idea — or your whole code repository — into an interactive architecture diagram you can click, search, and trace.

## Why this pick

- **Stars (measured live on the GitHub repo page, 2026-11-09 00:56 UTC): 94,735 stars and 6,463 forks**; license Apache-2.0 (earlier versions were MIT, now Apache-2.0).
- **Growing fast:** about 2,360 new stars in the last 7 days (reporadar, 2026-11-08 data); 16,067 new stars in the last 30 days (opensourcedex); from 83,343 stars on Oct 14 to 94,735 on Nov 9 — about 11,000 new stars in 26 days.
- **It has topped the charts:** #1 on GitHub Trending weekly across all languages on 2026-09-01 (the author's screenshot that day, included in the README); 61 trending appearances in total (reporadar).
- **Install base:** 130K+ installs on skills.sh.
- **Fresh enough:** latest stable version v3.2.0 (released 2026-10-19), repo last updated 2026-11-08; author Tu Shaokun (online name "也无风雨也雾晴", X: @t20000622yy).
- **Why this one instead of the week's other hot picks:** the week's fastest climbers were mostly development-methodology collections (like superpowers, and mattpocock/skills already covered in Episode 15); Archify is the benchmark solution for the concrete, everyday need of "drawing diagrams" — 10 diagram types plus a validate-before-deliver mechanism that stands out — and it has verifiable real-repo test cases, which makes it a good episode.

## What it does

Archify is a diagramming skill for coding agents, supporting Claude Code, Codex CLI, Cursor, and OpenCode (plus a community DeepSeek Harness plugin). It solves a core problem: **AI-drawn architecture diagrams are often "plausible-looking but actually wrong" Mermaid collages** — nodes invented, edges guessed, and nobody dares trust them in a PR.

Its mechanism is "write the structure first, validate it, then render" — instead of letting the model draw the diagram directly:

- **Typed JSON intermediate representation (Typed JSON IR):** the agent first writes a schema-validated structured JSON from your description or repo code, describing nodes, edges, hierarchy, and boundaries; the diagram isn't drawn — it's "compiled".
- **Validated before delivery:** a built-in validator checks schema, layout, HTML/SVG, routing, and labels item by item; if anything fails, the diagram never replaces the last good version, and on failure it returns a machine-readable "fix receipt" (rule number + exact location + allowed fix), which the agent uses to fix it in two rounds.
- **10 diagram types:** architecture, flow, sequence, data-flow, lifecycle, ERD, class, tree, timeline, and waterfall (the last 5 added in v3.1); plus Architecture Delta: compare two snapshots before and after a change as Before / Delta / After, listing additions, deletions, changes, and moves item by item.
- **One-page answers (Explainer, new in v3.2):** not just a diagram — it can answer one question on one page: conclusion first, one question answered per panel, claims with numbered references, and repo snippets pinned to a commit you can click to verify.
- **Source evidence:** when diagramming a repo, nodes are marked `SRC n` — click one and it jumps to the exact Git-verified file and line number (pinned to a public commit), not "somewhere in this file".
- **Interactive viewer:** the finished diagram is a single self-contained HTML file: search nodes, click a node to see upstream and downstream, trace paths along edges, compare by role (Lens), presentation mode, dark/light themes; export PNG, SVG, WebM animations, and 1200×630 share cards; it works offline too.
- **Honest interaction:** the README states clearly that interactions like focus, traceability, paths, and role comparison only reuse "the nodes and relationships the author wrote down" — it never invents topology or claims runtime impact; when timeline or waterfall example data is illustrative, it is labeled as such.

## Typical use cases

1. **A newcomer taking over an old repo:** one sentence — "draw this repo's runtime architecture" — and you get 8–12 core components + the main path + trust boundaries, with each node opening to source lines; half a day of reading code becomes ten minutes of looking at a diagram.
2. **Explaining one request clearly:** draw a cache-miss sequence diagram — Browser → API → Redis, and on a miss, PostgreSQL, then backfill the cache — with the path highlighted, it's clear at a glance.
3. **PR review / design review:** Architecture Delta compares snapshots before and after a change, listing which services were added, which edge was rerouted, and which node moved — no more relying on verbal descriptions.
4. **Incident postmortems:** a Timeline puts release, monitoring, and response events from all sides on one clock in different swimlanes, with measured and illustrative times clearly separated.
5. **Explaining a plan to non-technical colleagues:** a one-page explainer — conclusion first, claims with numbered references — that product and operations can read and forward directly.
6. **Beyond code:** the community turned a four-day Shanghai CityWalk guide into an interactive itinerary (switch by day, click a place for details, jump to Amap/Xiaohongshu) — the itinerary diagram itself became a trip tool.

## Architecture

The workflow has five steps (from the README's "How it works" section):

1. **Generate:** the agent writes a typed JSON IR from your description.
2. **Validate:** the built-in validator and layout rules check the JSON; on failure it returns machine-readable JSON with rule numbers pointing to exact local fix points.
3. **Preview (optional):** a local loopback desktop session watches a JSON file and only refreshes after the latest candidate passes all checks; on failure it keeps the last diagram that passed validation.
4. **Deliver:** a candidate file in the same directory is rendered and checked, and only then atomically replaces the target file, with an optional `--open` to open it right away.
5. **Iterate:** keep talking in the chat — "add a Redis", "move auth to the left", "highlight the rollback path" — and the agent only changes the matching part of the JSON, keeping the rest of the structure stable.

```
Your description / code repository
      │  the agent reads it and writes a Typed JSON IR
      ▼
  Validator (schema / layout / HTML·SVG / routes / labels)
      │  on failure → fix receipt (rule number + location + fix)
      ▼ on pass
  Deterministic renderer → self-contained HTML (SVG + interactive viewer)
      │  export PNG / SVG / WebM / share card
      ▼
  Open in browser: search / trace / path tracing / lens / presentation
```

A real architecture diagram from the repo README (an official measured case, not an illustration):

![MCO runtime architecture generated from the public mco-org/mco repository](https://raw.githubusercontent.com/tt-a1i/archify/main/docs/assets/mco-runtime-share-card.png)

The image above is Archify's trace result for the public repo `mco-org/mco` at commit `9f1a1cf` (README, "Understand a real repository" section); the interactive version is at https://archify.si/cases/mco-runtime.architecture.html

## Install & usage

```bash
# Install in one line (global)
npx skills add tt-a1i/archify -g
```

Or just tell the agent (no install needed first):

```
Install Archify for me by reading https://raw.githubusercontent.com/tt-a1i/archify/main/llms.txt
```

Once installed, just describe what you need — no repo required first:

```
Use Archify to draw: Browser -> API -> Redis cache -> PostgreSQL fallback.
```

Read a repo and draw its architecture:

```
Analyze this repository, then use archify to create a high-level runtime architecture diagram.
Show 8–12 core components, one primary path, external dependencies, and trust boundaries.
```

Keep iterating: "Add authentication", "Highlight the cache-miss path", "Switch to the light theme".

Try without installing: `npx skills use tt-a1i/archify@archify --agent codex`. There is also an update reminder (it checks the stable-version list about once a day — it doesn't download or auto-upgrade; disable with `ARCHIFY_UPDATE_CHECK_DISABLED=1`).

---

## Source & links

- Repo: https://github.com/tt-a1i/archify
- Website: https://archify.si
- License: Apache-2.0 (measured on the repo page, 2026-11-09)
- Language: JavaScript; requires Node.js 18+; supports Claude Code, Codex CLI, Cursor, OpenCode

## Douyin copy

- 标题：一句话，代码自己画成架构图？
- 正文：一句话就能让 AI 把想法变成可交互的架构图，Archify 7 天涨了 2,300+ 星，还登顶过 GitHub 周榜第一。读老仓库、讲清一次请求、事故复盘都有图可看，源码免费：github.com/tt-a1i/archify。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Archify #架构图

## YouTube copy

- Title: One Sentence — and Your Code Draws Itself? | Archify
- Description: Archify turns one sentence into an interactive architecture diagram you can click. 94K stars on GitHub, once #1 on GitHub Trending weekly, 130K+ installs on skills.sh. Source code: github.com/tt-a1i/archify — install with: npx skills add tt-a1i/archify -g
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Archify #ArchitectureDiagram

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-09) and keep growing — check the repository page for live numbers.*
