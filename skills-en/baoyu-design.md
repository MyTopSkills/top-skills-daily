# Ep. 7 · baoyu-design (2026-10-30)

**Repository:** https://github.com/JimLiu/baoyu-design
**Category:** Design & UI
**Date:** 2026-10-30

**Summary:** Claude Design (the design engine behind claude.ai/design) packaged as an Agent Skill you can run in a local agent: no website, no separate subscription — let your agent generate hi-fi UI mockups, landing pages, dashboards, and slides right in your editor, all as deliverable, self-contained HTML.

## Why this pick

- **Single-day surge on October 29**: third-party trending tracker Early Signal (2026-10-29) records +**1,087 stars in one day**, for a total of **5,027 stars** at the time; live check of the repository page on the morning of 2026-10-30 shows **5,113 stars and 369 forks** — still rising within a day, one of the fastest-rising skills of the past week.
- **To be clear**: this repository was created on 2026-06-07 — it was not newly created on October 29. It was picked because of the October 29 single-day surge, not because it was "just released". By this column's rules, that counts as "rapid heat growth in the last week", not a forced obscure pick.
- **It hits a real pain point**: claude.ai/design's design ability has only ever been usable on the website — offline use, working inside a project, and producing work to brand guidelines were all awkward. baoyu-design moves the whole thing into a local agent, so design drafts land directly in your own repository, where they can be version-controlled and iterated on — the natural next question after yesterday's Hallmark ("inspect the page"): can the page be generated locally in the first place?
- **One repository, five skills**: besides the main skill, it ships 4 Artifact skills (slides, canvas, design system, dashboard) — not a single-SKILL.md one-off tool.

## What it does

baoyu-design's core judgment is: **design ability should not belong only to a website; it should belong to the agent you are already using**. It repackages Anthropic's Claude Design skill (the README states clearly: this is an independent community project, not endorsed by Anthropic) so a local agent can produce work by the same methodology:

1. **Main skill: baoyu-design**: hi-fi UI drafts, interactive prototypes, wireframes, landing pages, dashboards, mobile apps, and slides, output as self-contained HTML under `designs/<project>/`.
2. **Four Artifact skills, one editable artifact type each**:
   - `claude-slides`: slides (`deck.json` + one HTML file per slide), editable in the editor with full-screen presenting, text editing, drag-and-drop, and charts; exportable to PDF, HTML, or PowerPoint;
   - `claude-design`: canvas (multiple artboards side by side, e.g. a landing page next to its mobile version), playable as an interactive prototype, exportable to HTML, PDF, or PNG;
   - `claude-design-system`: design systems (tokens, brand-manual README, component previews, fonts, asset groups), able to import real components from a component library for live previews;
   - `claude-dashboard`: data dashboards (CSV / TSV / JSON datasets + charts, numbers, tables), with charts computed live, and a Sources panel that traces every number back to its original data row.
3. **Point at it and change it, no re-describing needed**: the finished product is ordinary HTML served on localhost, and with the agent's browser preview (Cursor Browser / Claude Preview / Codex Browser) you can point at an element in the preview and say "make this button bigger" — the agent edits the source directly. That second editing loop is hard to do on the website version.
4. **A design system is a "binding contract", not a suggestion**: once a system is chosen, the agent syncs a self-contained, version-locked copy of it into the project's `_ds/<slug>/` and records the binding in `_d_meta.json`; every screen after that must use that system's real tokens, fonts, spacing, and components — no inventing colors or styles outside the system; when multiple systems are used together, the primary system sets the overall style and resolves token conflicts.
5. **Real assets before descriptions**: built-in import skills can decode a Figma `.fig` file offline (no Figma account, API token, or MCP needed), use a GitHub repository as a design source (browse first with `gh api`, then sparsely check out only the paths needed), or read the real style values of existing HTML/CSS directly; the README's measured example: importing one Chakra UI Figma Kit in one pass yielded **28 semantically grouped components, 400+ curated tokens**, guide cards, and a showcase page of its own, all collected into a single `preview.html`.
6. **Slide animations carry into PowerPoint**: add a `data-anim` attribute to an element for step-by-step reveals, fly-ins, motion along a path, and other animations; on PPTX export they become native PowerPoint animations (not animations baked into images); local export uses the bundled gen-pptx CLI (headless Chromium + Playwright rendering the real page, then translating it node by node into PptxGenJS objects).
7. **The built-in skills are comprehensive**: core design, hi-fi, interactive prototypes, wireframes, mobile, animated video, sound effects, landing pages, social content, HTML email, flyers, tri-folds, web research, data visualization, maps, 3D objects, watercolor illustrations, plus creating/using design systems, importing, and exporting (standalone HTML, PDF, PPTX, MP4, sending to Figma / Canva, handing back to Claude Code), and more; there is also a ready-made scaffold set (device / browser / social shells, pan-and-zoom canvases, slide / animation / chart / document / file / 3D stages, parameter panels, etc.), so the agent doesn't have to hand-write the basics from scratch.

**Limitations (as stated)**: the README recommends **Claude Opus 5.5** for best results — the weaker the model, the more the draft quality suffers; Artifact editors need Node 20+ (dashboards need Node 22+); PPTX export needs a one-time Playwright + Chromium install; it is a community repack, not an official Anthropic release, so it may not reproduce claude.ai/design's full capabilities 1:1 (the README's own wording is "the vast majority").

## Typical use cases

1. **Three hi-fi options for a product, fast**: as in the README's example prompt — "Design 3 hi-fi variations of a settings screen for a meditation app", or "make a pricing page using the brand in this screenshot" — without drawing on a website first and moving it back into the project.
2. **Turn a PRD straight into presentable slides**: e.g. "make a 10-slide deck from this PRD for an engineering all-hands", and in the same conversation say "export it as PPTX" — the animations come along into PowerPoint.
3. **Turn a CSV into an interactive dashboard**: e.g. "turn this analytics CSV into a dashboard comparing the last 28 days with the 28 before" — swap in new data and re-export, the page recomputes automatically, and every number traces back to a data row.
4. **Turn an existing UI kit into a team design system**: import a Figma `.fig` (e.g. a Chakra UI kit) offline into a design system, after which every page is produced to that set of tokens — no more one color scheme per person.
5. **Review a landing page and its mobile version side by side**: put the landing page and the mobile version side by side on the claude-design canvas, look and edit as you go, then export a single self-contained HTML file to send to the client or ship.

## Architecture

The repo README contains **no overall architecture or flow diagram** (only a directory-tree sketch and a gen-pptx export pipeline diagram), so no image is attached here; the text architecture below is verified against the README's "How baoyu-design works" section:

```
User's one-line request ("Make 3 settings-page versions for a meditation app")
        │
        ▼
┌─ Entry: skills/baoyu-design/SKILL.md ─────────────────┐
│  Orchestrates the whole flow; detects the current     │
│  agent environment                                    │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Methodology: system-prompt.md ───────────────────────┐
│  Design method and craft standards (the single source │
│  of truth)                                            │
│  + references/{claude,cursor,codex}.md tool mappings  │
│    (each environment handles its own asking / preview │
│    / screenshots / verification)                      │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Load on demand: built-in-skills/ ────────────────────┐
│  Only the skills a task needs are loaded              │
│  (slide skills load only for slides, dashboard skills │
│  only for dashboards; not all rules stuffed into      │
│  context at once)                                     │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Scaffolds: starter-components/ ──────────────────────┐
│  Device / browser / social shells, canvases, slide    │
│  stages, chart / document / 3D stages, parameter      │
│  panels, etc.                                         │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Output: designs/<project>/ self-contained HTML ──────┐
│  Local localhost preview → point at an element and    │
│  say what to change → the agent edits the source      │
│  directly (visual second editing loop)                │
└──────────────┬────────────────────────────────────────┘
               ▼
        Finished product (version-controllable, exportable, deliverable)
        │
        ├─→ Artifact route: each of the four skills writes its own file format,
        │    and skills/*/scripts/artifact.mjs starts a local editor
        │    (open / check / upload / list), with the human and the agent
        │    taking turns editing the same file
        └─→ Export route: PPTX is rendered in a real browser by the local
             gen-pptx CLI and translated node by node into native PPTX
```

The key architectural idea is "**pure Markdown + a little scaffolding — no build step, no runtime**": craft rules are environment-independent, tool mappings split by environment; only the skills a generation needs are loaded, keeping context lean; the finished product is ordinary HTML files that live in your own repository, not locked inside some website's account.

## Install & usage

```bash
# Recommended: install with the skills CLI (auto-detects your current agent)
npx skills add JimLiu/baoyu-design

# Current project only / all projects / a specific agent
npx skills add JimLiu/baoyu-design -g
npx skills add JimLiu/baoyu-design --agent claude-code  # or cursor / codex
npx skills add JimLiu/baoyu-design --skill baoyu-design --skill claude-slides  # Install only some of them

# Update
npx skills update baoyu-design
```

Usage (once installed, just describe what you want in natural language and the skill activates automatically; in Claude Code you can also use `/baoyu-design`, in Codex `$baoyu-design`):

```
Design 3 hi-fi variations of a settings screen for a meditation app.
Make a 10-slide deck from this PRD for an engineering all-hands.
Turn this analytics CSV into a dashboard that compares the last 28 days with the 28 before.
```

**Prerequisites**: a local agent (Cursor / Claude Code / Codex, etc.); best results with Claude Opus 5.5; Node.js (Artifact editors need Node 20+, dashboards need Node 22+); preview with `python3 -m http.server 4311 --directory designs`, then open `http://localhost:4311/<project>/<file>.html`.

---

*Data verified on 2026-10-30; the star count (5,113), fork count (369), license (MIT), creation date (2026-06-07), 5 skills, 20 example slides, the Chakra import measurement (28 components / 400+ tokens), and the install commands and example prompts were all verified on the repository page that day; the October 29 single-day +1,087 stars and total of 5,027 are as shown in the third-party trending tracker (Early Signal), cited only as popularity context. The README contains no overall architecture diagram, so no image is attached for this issue; the architecture is described in text.*

---

## Douyin copy

标题：不用上网站，编辑器里就能出设计稿？

正文：baoyu-design 把 Claude Design 搬进了本地 agent，一句话就能出高保真稿、幻灯片和仪表盘，成品直接落在自己的仓库里。10 月 29 日单日涨了 1000 多 star，源码在 JimLiu/baoyu-design，MIT 开源，免费就能装。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #设计工具

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: Design in Your Editor, No Website

Description: baoyu-design brings Claude Design into your local agent — one prompt for hi-fi mockups, slides, and dashboards, with every file landing in your own repo. It gained over 1,000 stars in a single day on October 29. Source: JimLiu/baoyu-design, MIT open source and free to install.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #DesignTools

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-10-30) and keep growing — check the repository page for live numbers.*
