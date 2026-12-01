# Ep. 28 · diagram-design (2026-11-20)

**Repository:** https://github.com/cathrynlavery/diagram-design
**Category:** Design & UI
**Date:** 2026-11-20

**Summary:** A skill that lets an AI agent draw diagrams that are "ready to publish" — describe it in one sentence and get a self-contained HTML + SVG file, 51 diagram types, all drawn in your brand colors, no Mermaid default look.

## Why this pick

- **On GitHub Trending daily today (measured 2026-11-20 00:56 UTC):** #9 on the day's trending list, alongside Claude-BugHunter, obra/superpowers, cursor/plugins, and others. Not an old repo going viral again — a repo the whole internet is opening today.
- **Stars (measured on the GitHub repo page, 2026-11-20 00:57 UTC): 68,630 stars, 4,616 forks**; MIT license; created 2026-04-16, 473 commits; author Cathryn Lavery (LittleMight, littlemight.com).
- **A new track for the series:** The first 27 episodes covered security audits, bug hunting, design, trading, memory, architecture diagrams, research, and more; this one is "drawing diagrams" — not UI interface design (Hallmark and Impeccable already covered that), but architecture diagrams, sequence diagrams, quadrant charts, Gantt charts — the diagrams inside technical docs. Anyone who writes docs, gives talks, or draws architecture can't avoid them.
- **What makes it different, in one sentence:** Mermaid can draw but everything looks the same, draw.io / Excalidraw take half an hour of dragging by hand, and Figma takes learning. diagram-design's answer: write the "taste" into the skill — one accent color, 1px hairlines, a 4px grid, no shadows — and the agent draws straight to that aesthetic, and can even apply your own website's brand colors automatically.

## What it does

diagram-design solves one core problem: **the model actually understands the content — what it lacks is taste.** When the author drew diagrams for her own blog, every time she asked Claude she got a "generic rounded-box diagram" that didn't match the site's style at all; either spend 30 minutes fighting Figma, or just don't draw the diagram. This skill writes taste down as rules, so the agent hands over a diagram in one sentence that can go straight into an article, a deck, or a document.

- **51 diagram types, three static variants each (counted from the README):** architecture, flowcharts, sequence diagrams, state machines, ER/data models, timelines, swimlanes, quadrant charts, radar charts, loops/flywheels, nesting, trees, org charts, layering, Venn diagrams, pyramids/funnels, bar charts, treemaps, line charts, Gantt charts, scatter plots, deployment diagrams, dependency diagrams, UML class diagrams, story maps, database schemas, Sankey diagrams, fishbone diagrams, Wardley maps, kanban boards, user journeys, waterfall charts, architecture increment comparisons, exploded axonometrics (phone teardowns, app stacks, AI agent stacks, mechanical keyboards), axonometric floor plans (office layouts, campuses, coffee shops), heatmaps, service blueprints, SBGN biological process diagrams, requirements traceability, event modeling, steps, unit grids, progress networks, and more. Each comes in minimal light, minimal dark, and full-editorial variants — double-click to open in a browser, no build step, no JavaScript, no external image dependencies.
- **Brand onboarding (one sentence to connect):** Tell the agent `onboard diagram-design to https://yoursite.com` and it fetches your homepage, extracts the primary colors and font stack, maps them to five semantic tokens — paper / ink / muted / accent / link — shows you a diff of what it plans to apply, and writes it into `references/style-guide.md` once you confirm, so every diagram after that uses your colors. It also produces a "fidelity receipt" (sampled URLs, each color role, font sources and fallbacks) and runs a WCAG AA contrast check automatically — if your site has a color that fails contrast at small sizes, it proposes an adjusted value and explains why. The default skin is ink black + orange-red (smoke-white paper, ink-black ink, deep-orange accent, body text contrast over 4.5:1). Multiple clients are isolated with named profiles + a `.diagram-design` project marker.
- **Redraw old diagrams in one click (four sources):** draw.io (.drawio / .drawio.xml / .drawio.png/.svg with embedded diagrams, including compressed payloads), Mermaid (.mmd / .mermaid / code blocks in Markdown), Excalidraw (.excalidraw scene files), PlantUML (sequence and class diagrams). Redrawing isn't format conversion — it re-adapts along four knobs: format (html / svg / png / html+png), size (doc-inline, doc-wide, slide-16x9, slide-4x3, social-og, social-square, print-a4/a3/letter, fit — size also changes the type-size scale), detail (faithful ≤24 nodes, balanced ≤12, simplified ≤7, with a fixed downgrade ladder that strips decoration, de-duplicates, merges leaf clusters, and compresses infrastructure), audience (engineer / mixed / executive — only the wording changes, not the count: `Auth Service / JWT · RS256 · :8443` → `Auth Service / token check` → `Sign-in`). Every import ends with a "fidelity checklist" stating what was merged, folded, or dropped.
- **Export PNG / SVG:** `/export-diagram path/to/diagram.html` (or `--svg-only`, `--png-only --scale=3`, `--registry`); SVG extraction pulls out the `<svg>` node and injects Google Fonts, ready to drop into Figma / Illustrator; PNG renders at 2× by default via Playwright. `--registry` also produces a `<basename>.registry.json` of structured metadata for traceable block-decomposition mode.
- **Design system (one-sentence version, quoted from the README):** One accent color, 1–2 focus elements per diagram; three typefaces: Instrument Serif (headings and italic annotations), Geist (node names), Geist Mono (ports, URLs, field types, and other technical sub-labels); 1px hairlines, no shadows, max border radius 10px; every coordinate, width, and spacing divisible by 4 — "this rule is non-negotiable; it is exactly what makes a diagram not look AI-generated". Target information density 4/10 — "the highest-quality move is usually deletion".
- **Semantics before graphics:** Pick the behavior pattern before the diagram type — 9 routing patterns covering fan-in queues and bottlenecks, repeated stage slots, unstructured input conversion, paired strategy tracking, paved-road security, governance catalogs, compensating safety layers, traceable block decomposition, and lifecycle stage diagrams; optional animation (none / reveal / step / loop), default none — static, no scripts, and a full static frame under `prefers-reduced-motion`.
- **Accessibility and self-checks are built in:** Every template gives inline SVGs a `role="img"`, a resolvable `aria-labelledby`, and a leading `<title>` / `<desc>`; `python3 skills/diagram-design/scripts/self_check.py <file>` scores the generated file OK (adding `--offline` will also fail because of the Google Fonts links); the repo CI runs skin lint, render lint, geometry checks, and docs-sync checks.
- **Install once, works on 10+ hosts:** Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, Pi, Gemini CLI, Cline, Windsurf, Amp, and more. `npx skills add cathrynlavery/diagram-design` installs all hosts in one command; Claude Code can also use the plugin marketplace (`/plugin marketplace add` + `/plugin install diagram-design@diagram-design`, remember to turn on auto-update).
- **Honest, written in the README ("When not to use this skill"):** Diagrams that live in Git and change every sprint → still Mermaid; quick unicode diagrams for tweets or terminals → wiretext-style skills; lists → tables; before/after comparisons → tables; a "diagram" with a single box → just write the sentence. Before drawing, ask: will readers learn more from this diagram than from a well-written paragraph? If not, don't draw it.

## Typical use cases

1. **Diagrams for a technical article:** "Draw an architecture diagram of my app: frontend, backend, database, Redis cache" — the agent picks the type, explains the plan, and hands over an `.html` whose colors match your blog, ready to screenshot into the article.
2. **Quarterly planning for management:** "Draw a Q2 project impact vs. effort quadrant" — same diagram, audience set to executive, and the node wording automatically downgrades from `Auth Service / JWT · RS256` to `Sign-in`.
3. **Refreshing Mermaid diagrams in old docs:** `/diagram-design:import-mermaid README.md --diagram=all`, or "redraw this Mermaid for my slides" — same content, layout, type sizes, and colors all re-arranged for slide-16x9.
4. **A sequence diagram with token refresh:** "Draw a bearer token auth flow with a 401 refresh" — using ALT combined-fragment syntax, nodes, messages, and timing land in one pass.
5. **Multi-client consulting / contracting:** Onboard each client once into a named profile, drop a `.diagram-design` marker in the project, and draw for different clients in parallel on the same machine without brands bleeding into each other; after drawing, `--registry` exports structured metadata into your own toolchain.

## Architecture

The repo README has a complete Architecture tree (text version) and no embedded architecture image (measured 2026-11-20); the architecture below is transcribed from the README's "Architecture" and "What loads when" sections — no image links invented:

- **Progressive disclosure:** At startup the agent only sees the skill name and description; only after a request matches does it load `SKILL.md`; semantic, type, and animation reference docs load only when relevant. A typical request reads only `SKILL.md` + exactly one type reference, at most plus the two core references `primitives-core.md` and `layout-budget.md` — "no matter how many types there are, the agent reads only the one you need".
- **Skill itself (`skills/diagram-design/`):** `SKILL.md` (philosophy, selection guide, checklists); about 50 on-demand reference files under `references/`: `style-guide.md` (the single source of truth for colors and fonts), `semantic-patterns.md` (behavior patterns independent of layout), `animation.md` (animation and accessibility contract), `onboarding.md` (URL-to-token flow), `profiles.md` (named client profiles and project markers), `doctor.md` (environment diagnosis), `import-drawio/mermaid/excalidraw/plantuml.md` (the four redraw flows), `output-spec.md` (format × size × detail tiers), `export.md` / `export-registry.md`, plus one `type-<name>.md` per type (e.g. `type-architecture.md`, `type-sequence.md`, `type-exploded.md`), and `primitives-core.md`, `layout-budget.md` (4px grid and per-type budgets), `primitive-annotation/icons/sketchy/terminal.md`.
- **Script layer (`skills/diagram-design/scripts/`):** `drawio_extract.py` / `mermaid_extract.py` / `excalidraw_extract.py` / `plantuml_extract.py` (four sources → structured intermediate representation IR); `export_svg.py`, `export_png.py` (Playwright rendering); `self_check.py` (self-check of installed output), `verify_geometry.py` (geometry checks for labels, connectors, and ports).
- **Assets layer (`skills/diagram-design/assets/`):** `index.html` (a live gallery with light / dark / full-editorial tags, all 51 types browsable), `icons.html` (icon library browser), `template*.html` (new-diagram scaffolds: minimal light / editorial / motion), `example-<type>.html` (finished examples, 3 variants per type, plus special examples like `example-sequence-oauth` and `example-policy-trace-animated`).
- **Host adapter layer:** `.claude-plugin/`, `.codex-plugin/`, `.factory-plugin/`, `.qoder-plugin/`, `.agents/plugins/marketplace.json` — each host's plugin manifest; `commands/` (seven slash commands: export-diagram, import-*, profile, doctor); `prompts/` (same-named prompt templates for Pi).
- **Repo-level CI (`scripts/`):** `lint-skin.py` (colors, fonts, accessibility, single-file safety), `lint-render.py` (layout checks after Chromium rendering), `verify-docs-sync.py` (routing, gallery, README, and type counts in sync), `verify-geometry.py`, `render-canonical-screenshots.py` (deterministic per-type PNG directory rendering), `build-readme-thumbs.py` (README thumbnail regeneration), `verify-sbgn.py`; every PR runs all checks on Linux, Windows, and macOS.

```
You describe the diagram in one sentence ──▶ agent picks the type + semantic pattern + size, explains the plan
                                                 │
                                                 ▼
        Loads only the references needed: SKILL.md + 1 type-*.md (+ core primitives / layout-budget)
                        │   reads style-guide.md tokens if the brand is already onboarded
                                                 ▼
        Draws to the design system: 1 accent color · 1px hairlines · 4px grid · no shadows · density 4/10
                                                 │
                                                 ▼
        One self-contained .html (inline SVG): double-click to open, works offline,
        optional system fonts with zero requests
                                                 │
                                                 ▼
        Self-check: self_check.py scores OK → export SVG / PNG when needed (Playwright 2×)
```

## Install & usage

```bash
# Option A — universal (Claude Code / Cursor / Codex / Copilot / Gemini CLI, etc.):
npx skills add cathrynlavery/diagram-design
npx skills update diagram-design   # update later

# Option B — Claude Code plugin marketplace (with slash commands and auto-update):
/plugin marketplace add cathrynlavery/diagram-design
/plugin install diagram-design@diagram-design
# After installing, open Enable auto-update for diagram-design under /plugin → Marketplaces

# Option C — Codex:
codex plugin marketplace add cathrynlavery/diagram-design
codex plugin add diagram-design@diagram-design

# Option D — Pi:
pi install https://github.com/cathrynlavery/diagram-design

# Getting started (just say one sentence after installing):
# > Make me an architecture diagram of my app: frontend, backend, database, Redis cache.
# > I need a quadrant showing Q2 projects by impact vs effort.
# > Onboard diagram-design to https://yoursite.com
# > Redraw this drawio file for my deck.
# > Export this diagram as SVG and PNG.
```

- **Browse the gallery before you start:** Open `skills/diagram-design/assets/index.html` (or the online gallery) and flip through all 51 types to know what it can draw, then make your request.
- **Brand onboarding takes 60 seconds:** One sentence onboards your site; after you confirm the diff, every diagram automatically uses your colors and fonts; for multiple clients, save named profiles and drop a `.diagram-design` marker in the project to isolate them.
- **Self-check:** `python3 skills/diagram-design/scripts/self_check.py <file>` must print `OK` for a diagram to count as done; PNG export needs one `pip install playwright && playwright install chromium`.

---

## Source & links

- Source repo: https://github.com/cathrynlavery/diagram-design
- Skill itself: https://github.com/cathrynlavery/diagram-design/tree/main/skills/diagram-design
- Online gallery (live preview of all 51 types): https://cathrynlavery.github.io/diagram-design
- Website: https://diagramdesign.dev
- Changelog: https://github.com/cathrynlavery/diagram-design/blob/main/CHANGELOG.md
- License: MIT (measured on the repo page, 2026-11-20)
- Author: Cathryn Lavery (LittleMight); icons from Tabler Icons (MIT) and Simple Icons (CC0)

## Douyin copy

- 标题：AI 画的图，终于能直接发了？
- 正文：diagram-design 是个 agent skill，一句话就能画出 51 种编辑级图表，还能自动套上你网站的品牌配色。68,630 星、今天登上 GitHub Trending 日榜，旧的 Mermaid、draw.io 图也能一键重画，源码在 cathrynlavery/diagram-design。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #diagramdesign
- 发布由用户手动操作。

## YouTube copy

- Title: AI Diagrams You Can Actually Publish
- Description: diagram-design is an agent skill that draws 51 kinds of editorial diagrams as one self-contained HTML + SVG file — in your brand's colors. 68,630 stars on GitHub and on Trending today. It also redraws your old Mermaid and draw.io diagrams. Source: cathrynlavery/diagram-design.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Diagrams #diagramdesign
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2123588642132386208) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-20) and keep growing — check the repository page for live numbers.*
