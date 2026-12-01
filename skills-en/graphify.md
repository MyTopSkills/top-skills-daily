# Ep. 3 · graphify (2026-10-26)

**Repository:** https://github.com/Graphify-Labs/graphify
**Category:** Search, Data & Reverse Engineering
**Date:** 2026-10-26

**Summary:** A skill that turns an entire codebase (code, docs, SQL, config, PDFs, images, video) into a queryable knowledge graph: let the agent query the graph instead of grepping over and over and reading source files one by one.

## Why this pick

- **The latest release landed just two days ago**: the newest release is **0.9.95, released 2026-10-24** (verified on the repository page; 0.9.92 was 10-16 and 0.9.88 was 10-12 — it iterates extremely fast, with 241 releases in total).
- **Stars are still climbing fast**: live check of the repository page on 2026-10-26 shows **135,258 stars and 12,908 forks**; against 131,248 stars verified by a third party on 10-21, that's about 4,000 new stars in 5 days.
- **Still on this week's hot lists**: the "GitHub repos to watch in week 4 of October" list of 2026-10-25 (Medium) includes it among the week's 5 must-see projects; earlier in October, GitHub Trending coverage also held it up alongside PageIndex as a representative of the shift from "structured retrieval replacing vector retrieval".
- **No overlap with previous issues**: 10-24 was the Cloudflare security-audit skill, 10-25 was the visual-explanation skill anatomy; today is a completely different direction — codebase knowledge graphs / context retrieval — and a tool-type project in the dual form of "CLI + skill".

## What it does

graphify's core claim is: **the bottleneck in an agent understanding old code is not generation ability, but context retrieval**. It does no vector indexing and no embeddings; instead, it first parses the project into a real graph, and the agent then asks the graph questions.

Specifically, it can:

1. **Build the graph with one line**: in your agent, type `/graphify .` and it scans the current project and produces three things — `graphify-out/graph.html` (an interactive graph in the browser: clickable, searchable, filterable), `graphify-out/GRAPH_REPORT.md` (key concepts, surprising connections, suggested questions), and `graphify-out/graph.json` (the complete graph, queryable any time without re-reading source code).
2. **Code parsing is fully local and deterministic**: about 40 languages are parsed with tree-sitter ASTs — no LLM calls, nothing leaves the machine; docs, PDFs, images, and video/audio go through an optional semantic pass (using your assistant's own model or a configured API key). That means the code graph can be generated completely offline, with reproducible results.
3. **Every edge carries a provenance label**: edges are tagged `EXTRACTED` (explicitly written in source, e.g. imports, direct calls), `INFERRED` (inferred by parsing, e.g. a second pass over the call graph), or `AMBIGUOUS` (uncertain — flagged in the report for human review). When hunting a bug, trust the first kind first — this is its biggest difference from "letting an LLM guess the dependency graph".
4. **Three ways to query the graph, replacing grep**: `graphify query "<question>"` (returns a bounded subgraph for a natural-language question), `graphify path "A" "B"` (the shortest path between two concepts, e.g. `FastAPI --uses--> … --references--> ModelField`), and `graphify explain "<concept>"` (a node's source file, line numbers, degree, and all its connections).
5. **Graph analysis comes out of the box**: it identifies "god nodes" (the most-connected core concepts), cuts the graph into subsystems with Leiden community detection, finds import cycles, finds "surprising connections", and generates suggested questions per community; it can also generate a Markdown wiki in one click (one article per community + an index), Mermaid architecture/call-flow HTML, and exports to Neo4j / FalkorDB / Obsidian / SVG / GraphML, and more.
6. **Makes "check the graph first" the assistant's default behavior**: once installed, commands like `graphify claude install` write configuration — on platforms that support hooks (Claude Code / Gemini CLI), a hook steers the assistant toward the graph before search-style tool calls (and before Claude Code's per-file Read/Glob); on platforms like Codex / Cursor, the instruction is written into AGENTS.md / rules files as a hard "check the graph first" rule. There is also `graphify watch` (rebuild automatically when files change), git hooks (rebuild on commit, then `graphify update .` after committing), and `graphify prs` (a PR dashboard: CI status, review status, graph-based impact analysis and merge-order risk hints).
7. **External material can be merged into the same graph**: `/graphify add <paper link>` fetches a paper, `/graphify add <YouTube link>` transcribes a video into the graph; multiple repositories can be combined with `graphify merge-graphs`; teams can commit `graphify-out/` and share it so everyone queries the same context.
8. **Benchmark data (repo BENCHMARKS.md, vendor's own measurements, for reference)**: LOCOMO recall@10 is 0.497 with zero LLM cost for building the graph; LongMemEval-S QA accuracy is 76% (on par with dense RAG); ERPNext cross-tool key-fact coverage is 82.0% (vs a 70.8% grep/read baseline). These are the project's own numbers, not third-party conclusions.

**Limitations (as stated)**: the semantic pass for non-code material costs your own model tokens; community names on small models may be little more than a pile of filenames (third-party measurement: running it with a local 1.7B model did not finish in 11 minutes, though the code graph itself is unaffected); concepts with the same name (e.g. a `Client` in code vs a `Client` doc heading) collide and need disambiguation in the form `path::symbol`; the PyPI package name is `graphifyy` (double y) — all other `graphify*` packages are unofficial, and a typo risks installing a copycat package; large graphs render only 5,000 nodes by default, and beyond that an aggregated community view is shown first.

## Typical use cases

1. **Taking over an unfamiliar large repository**: when joining a company or inheriting a legacy system, run `/graphify .` first, look at the interactive graph plus the god nodes and community splits in the report, and get a grip on "who depends on whom" in half an hour instead of reading 200 files first.
2. **Cross-file debugging and impact analysis**: before changing a core function, use `path` to see where it connects and which callers a change would affect; before opening a PR, use `graphify prs --conflicts` to see which PRs share communities and whether the merge order carries risk.
3. **Saving your agent tokens and guesswork**: in daily use, have Claude Code / Codex / Cursor check the graph before acting, so it doesn't burn its context window grepping file by file to find a definition; the README's claim of "80% fewer tokens" is the vendor's wording — a measured single query of 628 tokens vs 13,659 tokens (a third party's individual case on the httpx repo) can serve as a reference, but should not be taken as a general promise.
4. **Writing docs and onboarding material**: use `--wiki` to generate a Markdown wiki straight from the graph, organized by subsystem, or export Mermaid call-flow HTML for tech talks / review material.
5. **Merging papers, videos, and docs into code context**: when researching, add relevant arXiv paper links and explainer videos to the graph so the agent's answers cite both the code implementation and external material, instead of checking each separately.

## Architecture

The repo README contains **no ready-made flow diagram of its own architecture** (the diagrams in the README are example knowledge graphs, see below); but the repo ships with `ARCHITECTURE.md`, and that document states "tests import every symbol mentioned in it, so the docs cannot drift from the code." The architecture below is described in words following that document — no image links are invented.

```
User's one-liner: /graphify . (or graphify query / path / explain)
        │
        ▼
┌─ Skill layer (the entry point the agent reads: SKILL.md + per-platform install scripts) ─┐
│  graphify install: writes config / hooks / rules files per platform so the assistant defaults to checking the graph first │
│  Hook platforms (Claude Code / Gemini CLI): trigger before searches, steer toward the graph   │
│  Instruction-file platforms (Codex / Cursor, etc.): AGENTS.md / rules files hard-code it   │
└──────────────────────────┬────────────────────────────────────────────────────────────────┘
                           ▼
┌─ Python library pipeline (ARCHITECTURE.md, verbatim: one-way, no shared state) ─┐
│                                                                                 │
│  detect() → extract() → build() → cluster() → analyze                            │
│      → report.generate() → export.to_*()                                        │
│                                                                                 │
│  detect.py: scans the directory, groups output into a file list and word counts  │
│  extract.py: tree-sitter AST parsing → {nodes, edges}                            │
│    Each edge carries a relation (calls/imports/inherits/uses…) and a             │
│    confidence (EXTRACTED / INFERRED / AMBIGUOUS),                                │
│    and passes validate.py schema validation before entering build                │
│  build.py: extraction dict → NetworkX graph                                      │
│  cluster.py: community detection (Leiden; falls back to Louvain when the leiden  │
│    package is absent). The graph itself is not modified; only                    │
│    {community_id: [node_id…]} is output                                         │
│  analyze.py: god nodes, surprising connections, suggested questions, import      │
│    cycles, old-vs-new graph diffs (no single analyze() entry point — a set of    │
│    functions)                                                                     │
│  report.py: graph + analysis → GRAPH_REPORT.md text                              │
│  export.py: to_json / to_html / to_svg / to_obsidian /                           │
│    to_graphml / to_canvas / to_cypher, etc. — one function per format            │
│  Surrounding modules: wiki.py (wiki per community), callflow_html.py             │
│    (Mermaid call flows), ingest.py (fetch URLs into the graph), cache.py         │
│    (semantic cache), security.py (URL/path/label validation), serve.py            │
│    (MCP stdio / HTTP service), watch.py (watch and rebuild)                      │
│                                                                                 │
│  Stages pass only plain Python dicts and NetworkX graphs between each other;     │
│  no shared state. Extractors can be extended per language (a new language = a    │
│  new extract_<lang> + suffix registration + tree-sitter dependency + fixture     │
│  tests).                                                                         │
└──────────────────────────┬──────────────────────────────────────────────────────┘
                           ▼
        graphify-out/: graph.html + GRAPH_REPORT.md + graph.json
        (also exportable as wiki / Neo4j / FalkorDB / SVG, etc.)
        ▲ All later agent queries hit this already-built graph, never re-reading source code
```

The key architectural idea is "**parsing and querying are separate, evidence and guesswork are separate**": building the graph is a one-time, deterministic local parse, and querying is cheap graph traversal; the EXTRACTED / INFERRED labels on edges let the agent (and humans) tell "written in the source" apart from "inferred by the tool" — that is the basis for its claim of "no vector database needed". The paid Graphify Cloud is a separate track (persistent cross-repo graphs, formal verification, Sentry/Jira connectors); the open-source CLI does not depend on it.

**Example image (first image in the repo README, verified direct link — note: this is an example knowledge graph of the FastAPI codebase, not graphify's own architecture diagram)**:

![Knowledge graph of the FastAPI codebase mapped by graphify](https://raw.githubusercontent.com/Graphify-Labs/graphify/v8/docs/graph-hero.png)

> Caption: the first image in the repo README — the interactive graph.html of the FastAPI codebase: each node is a concept, colors are the detected communities, and the whole graph is clickable, filterable, and searchable in a browser. There is also a path-query demo animation (not an architecture diagram): https://raw.githubusercontent.com/Graphify-Labs/graphify/v8/docs/demo-path.svg

## Install & usage

```bash
# Prerequisites: Python 3.10+, plus uv (recommended) or pipx
uv tool install graphifyy      # Note: the PyPI package name is graphifyy (double y), but the command is still graphify
graphify install               # Auto-detects your assistant and registers the skill
```

Then tell your assistant:

```
/graphify .                    # Build a graph for the current project
/graphify query "How does auth connect to the database?"
/graphify path "UserService" "DatabasePool"
/graphify explain "RateLimiter"
```

Examples for other platforms (README, verbatim): Codex uses `graphify install --platform codex` (and add `multi_agent = true` under `[features]` in `~/.codex/config.toml` to enable parallel extraction); Cursor uses `graphify cursor install`; Gemini CLI uses `graphify install --platform gemini`; a generic Agent Skills standard location uses `graphify install --platform agents`. Add `--project` to install only for the current project. Optional extensions can be added on demand: `uv tool install "graphifyy[pdf]"` (PDF), `"graphifyy[office]"` (docx/xlsx), `"graphifyy[video]"` (video transcription), `"graphifyy[mcp]"` (MCP service), `"graphifyy[watch]"` (watch and rebuild), and more; uninstall with `graphify uninstall` (add `--purge` to also delete `graphify-out/`).

**Prerequisites**: Python 3.10+; uv or pipx; macOS / Linux / Windows all supported. The code graph is fully local and needs no API key; only the semantic pass for docs/images/video needs your assistant's own model or a configured backend key.

---

*Data verified on 2026-10-26; star / fork counts and the latest release (0.9.95, 2026-10-24) were checked live on the repository page and in a browser that day; the 10-21 star count is as shown on a third-party page, cited only as a growth reference.*

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-10-26) and keep growing — check the repository page for live numbers.*
