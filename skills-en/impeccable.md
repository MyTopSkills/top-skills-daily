# Ep. 14 · Impeccable (2026-11-06)

**Repository:** https://github.com/pbakaus/impeccable
**Category:** Design & UI
**Date:** 2026-11-06

**Summary:** A "design vocabulary" for AI coding agents: 24 verb commands that change exactly what you point at (bolder, quieter, typeset…), 62 deterministic rules that catch AI slop without a large model, and an automatic design review after every UI edit — so pages agents generate no longer look AI-made at first glance.

## Why this pick

- **One of the hottest design skills this week**: third-party tracker dedupedai records **+10,921 stars this week**, about 104k total; another tracker (scanradar, 2026-11-03) also records about 12,000 new stars in a week, about 100,700 total; on 2026-11-06 the repo page showed **103,936 stars and 6,158 forks**.
- **The author stands behind it in writing**: author Paul Bakaus (legendary author of jQuery UI) wrote on paulbakaus.com that installs through skills.sh alone have passed 160,000 (when the article was written the repo had about 40,000 stars — it now has over 100,000); his company Renaissance Geek is backed by a16z and works with GitHub.
- **Same lane as Episode 6's Hallmark, different approach**: Hallmark is a theme set + gate rules; Impeccable adds three things on top of rules — 62 deterministic detectors (no LLM), a "design hook" that runs automatically after every UI edit, and a Live mode that swaps variants by clicking elements in the browser. This episode isn't a repeat — it's the more complete mechanism in the same lane.
- **Data sources and dates**: star count, fork count (6,158), creation date (2025-11-16), commit count (2,667), release count (93), and license were all measured live on the GitHub repo page on 2026-11-06; weekly growth comes from dedupedai and scanradar (2026-11-03); the 101k stars (Nov 4) come from a Medium article (Naved Alam, updated 2026-11-05); the 160,000 installs come from the author's paulbakaus.com article.

## What it does

Impeccable is not a component library or a template — it is a skill pack that teaches an agent to "speak design jargon and review its own work": one skill, 24 commands, one detector engine, running in 20 coding agents.

**1. 24 verb commands: say it in plain words, change exactly what you point at**

All commands hang off one entry point: `/impeccable <verb> <target>` (in Codex it's `$impeccable`). The README's command table has five groups:

- **Steer**: `bolder` (push a timid design further), `quieter` (tone down a noisy one), `distill` (remove what the page doesn't need), `colorize` (add color to a gray interface), `typeset` (fix fonts, hierarchy, and sizes), `layout` (fix spacing and rhythm), `animate` (add transitions and interaction feedback), `delight` (add personality), `overdrive` (shaders, spring physics, scroll-driven effects).
- **Review**: `critique` is a scored UX review (40 points total, fixes listed by priority); `audit` is a technical quality report, checking accessibility, performance, theming, and responsiveness, with issues graded P0 (blocking) to P3 (polish).
- **Finish**: `polish` (one last pass before shipping), `harden` (error states, i18n, overflow, and other edge cases), `clarify` (rewrite vague copy), `adapt` (fit screens and devices), `optimize` (fix loading and rendering performance), `onboard` (design first-run flows and empty states).
- **Iterate live (iterate in the browser)**: `live` cycles variants by clicking elements in the browser; `generate` produces variants for a given element without manual clicking.
- **Plan and set up**: `shape` (plan the UX before writing code), `init` (write PRODUCT.md), `document` (write DESIGN.md), `extract` (pull repeated patterns into a design system).

The 24th, `craft`, is just a deprecated alias for a plain new-build request. The README's key line: "Make it pop" only makes the agent guess; `/impeccable bolder the pricing cards` loads a playbook written for that one action and points at one target. The narrower the target, the better the result: one carefully reviewed region beats a whole page done in passing.

**2. Context files: understand the product first, then touch it**

Each project starts with one run of `/impeccable init`: it reads your code and only asks what it can't infer (who the product is for, what it should do, what the constraints are), then writes `PRODUCT.md`; `/impeccable document` then extracts your existing visual system into `DESIGN.md`, so later changes stay on-brand. Every command after that reads both files, so you never have to repeat the brand and audience in every sentence.

**3. 62 deterministic checks: an "AI-slop detector" that needs no LLM**

The detectors are the biggest difference from Hallmark: 62 deterministic rules that catch two kinds of problems — AI-slop traits (Inter font everywhere, purple-blue gradients, cards inside cards, gray text on colored backgrounds, a rounded icon block on top of every heading) and general quality issues (cramped padding, skipped heading levels, too-small touch targets). They don't run a large model and need no API key, so they can run in three places:

- **Inside the agent**: the design hook automatically scans after every UI file edit and hands its findings back to the agent before it finishes — the README says most AI slop is caught here, because without the hook the only safety net is a human remembering to run the check;
- **Terminal / CI**: `npx impeccable detect src/` scans a directory, `npx impeccable detect https://example.com` scans a rendered page (using local Chrome/Edge), `--json` gives machine-readable output, `--github` gives GitHub Actions annotations, and exit code 2 means findings;
- **Browser**: a Chrome extension overlays the same findings on any page online, whether or not it's yours.

**4. Live mode: click in the browser, swap variants on the spot**

`/impeccable live` opens your locally running dev server with an overlay: click an element, pick a direction, and the variant swaps in place with hot reload; accept the one you like and the change is written back to source. Supports Vite, Next, SvelteKit, Astro, Nuxt, and plain HTML.

**5. Coverage: 20 tools, one install command**

`npx impeccable install` detects which coding tools you have installed, asks whether to install for this project or globally, and installs the skill plus the design hook in the supported tools. Covers Claude Code, Cursor, Codex CLI, GitHub Copilot, Devin, Gemini CLI, Grok Build, OpenCode, Google Antigravity, Kiro, Trae, Qoder, Mistral Vibe, Pi, Hermes Agent, DeepSeek Harness, Veto, and more. You can also go through the Claude Code plugin marketplace (`/plugin marketplace add pbakaus/impeccable`), pin a version with a git submodule, or copy the skill folder manually (though manual copying skips the hook).

**6. Origin**: it grew out of Anthropic's frontend-design skill (the first widely used Claude design skill), extended by Paul Bakaus into commands + detectors + Live mode.

**Honest limitations**: the README warns that the hook runs outside the model's approval flow, and the first edit may download the engine binary — check the installed hooks before running unattended; detectors only run pattern rules on source files like JSX/TSX — rules that need a rendered page (low contrast, too-small text) require scanning a URL or dev server; Live mode only edits local code — don't inject its script into a deployed site, and don't loosen production CSP for it; when a new design starts, the skill fetches visual directions from the impeccable.style directory (telemetry can be turned off with `npx impeccable telemetry off` or `DO_NOT_TRACK=1`); the README has no traditional architecture diagram (only before/after comparison images), so this episode has no architecture diagram — the architecture is explained in words below, and the before/after images are in the case card section.

## Typical use cases

1. **Landing pages that all look alike**: an agent's default output is a centered headline + gradient + three icon cards; run `/impeccable shape` first to set the tone, then `bolder` to push a timid design further — the same brief can produce completely different pages.
2. **Refreshing an old page**: `/impeccable critique the pricing cards` scores it first and lists fixes by priority, then fix them one by one; finish with `polish` for one last pre-release pass.
3. **Pre-release safety check**: `/impeccable audit` checks accessibility, performance, theming, and responsiveness — fix the P0 blockers before shipping; or wire `npx impeccable detect --github` into CI so PRs get annotations directly.
4. **Building a design system**: `/impeccable document` extracts your existing visuals into DESIGN.md, `extract` pulls repeated patterns into a design system, and new pages after that automatically stay on-brand.
5. **Team collaboration**: a git submodule pins the skill at one version for the whole team; or use just the CLI for detection, which works without installing the agent at all.

## Architecture

The repo README has **no architecture diagram in the traditional sense** (only before/after comparison images at the top; since there was no verifiable direct link to an architecture diagram, this episode has no architecture diagram — the architecture is explained in words below):

```
Your one-liner / one command
        │
        ▼
┌─ Entry layer: /impeccable <verb> <target> ───────────┐
│  24 commands under one entry point; the narrower the │
│  target, the better the result; frequently used      │
│  commands can be pinned as shortcuts (e.g. /audit)   │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Context layer: PRODUCT.md / DESIGN.md ─────────────┐
│  init reads the code and only asks what it can't     │
│  infer, then writes PRODUCT.md; document extracts    │
│  the existing visual system into DESIGN.md; every    │
│  command reads both files first, so brand and        │
│  audience never need repeating                       │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Skill layer: command playbooks ────────────────────┐
│  One reference/*.md per verb: bolder, critique,      │
│  audit, live…; craft-floor.md is the baseline every  │
│  UI edit must read first; the engine is a self-      │
│  contained binary shipped with the skill or          │
│  downloaded on first use                             │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Execution layer: edit code / produce variants / score┐
│  Edits source directly; Live mode lets you click     │
│  elements in a browser overlay and cycle variants —  │
│  accepting one writes it back to source (Vite /      │
│  Next / SvelteKit / Astro / Nuxt / plain HTML)       │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Checking layer: 62 deterministic checks (no LLM,   │
│  no API key) ────────────────────────────────────────┐
│  A. Design hook: runs automatically after every UI   │
│     file edit and returns findings to the agent      │
│     flow; B. CLI: npx impeccable detect scans a      │
│     directory or a rendered page, --json / --github; │
│     C. Chrome extension overlays findings on any     │
│     page online                                      │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Finishing layer ────────────────────────────────────┐
│  critique scores (out of 40) → audit grades P0–P3 → │
│  polish / harden / clarify do one last pre-release   │
│  pass; /impeccable doctor checks for stale context   │
│  and broken hooks                                    │
└──────────────────────────────────────────────────────┘
```

The key idea is "**vocabulary first, then checks**": an agent keeps producing the same page because it has no words to describe "what I want" — all it can say is "make it pop", so it has to guess. Impeccable first gives it 24 verbs as vocabulary, then PRODUCT.md/DESIGN.md as context, then 62 deterministic rules as a QA gate: verbs set the direction, rules set the floor, and the hook makes sure every change passes through the gate.

## Case study: same model, same brief, before and after (from the README)

The README opens with a before/after comparison (verified direct image links below):

- Without Impeccable: https://github.com/pbakaus/impeccable/raw/main/docs/images/readme-without.webp
- With Impeccable: https://github.com/pbakaus/impeccable/raw/main/docs/images/readme-with.webp

Same model (Fable 5.1), same brief — Villa Castagneto, a 14-room family hotel on the Ligurian coast. Without it, the model hands in "a respectable default": a cream page, thin serif headlines with italic accents, pill buttons, and flat vector illustrations in rounded cards; with it, the whole page is built around one image: a full-width etched night view of the villa seen from the sea at night, cream condensed type with vermilion headlines, and a month strip along the bottom. The README also points to a full project case: the Neo Mirai conference site, from mockup to live page (see the case page on impeccable.style).

## Install & usage

```bash
# 1. Install from the project root (detects your coding tools, installs the skill + design hook)
npx impeccable install

# 2. Reload your coding tool, then initialize once inside the agent
/impeccable init          # In Codex: $impeccable init

# 3. Name a command + a target
/impeccable critique the pricing cards
/impeccable bolder the landing page
/impeccable audit blog
/impeccable polish settings

# 4. Detection also works without an agent (terminal / CI)
npx impeccable detect src/                    # scan a directory
npx impeccable detect https://example.com     # scan a rendered page
npx impeccable detect --json .                # machine-readable
npx impeccable detect --github src/           # GitHub Actions annotations
npx impeccable detect --list-rules            # list all 62 rules

# Frequently used commands can be pinned as shortcuts
/impeccable pin audit    # then just use /audit
```

---

*Data verified on 2026-11-06: stars (103,936), forks (6,158), creation date (2025-11-16), commit count (2,667), release count (93), and license (Apache-2.0) were all measured live on the GitHub repo page that day; the weekly growth of +10,921 stars comes from dedupedai, about +12,000 stars from scanradar (2026-11-03), and the 101k stars (Nov 4) from a Medium article (updated 2026-11-05); the 160,000 skills.sh installs come from the author's paulbakaus.com article (written when the repo had about 40,000 stars); the 24 command groups, 62 deterministic rules, critique scored out of 40, audit grades P0–P3, Live mode's supported frameworks, 20-tool coverage, install commands, detection commands, and the Villa Castagneto before/after comparison are all from the repo README as of that day; the before/after image links were verified in the page's Images footnotes; the README has no traditional architecture diagram, so this episode has no architecture diagram and the architecture is explained in words.*

---

## Douyin copy

标题：AI 做的页面总撞衫？这个技能一周涨 1 万星

正文：Impeccable 给 AI 一套设计词汇：24 个动词命令指哪改哪、62 条规则不用大模型就能抓 AI 味、改完自动审稿。11 月 6 日实测 103,936 星，源码在 pbakaus/impeccable，Apache 2.0 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AI设计 #ClaudeCode

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: AI Pages All Look the Same? This Skill Gained 10K Stars in a Week

Description: Impeccable gives your coding agent a design vocabulary: 24 verb commands, 62 deterministic rules that catch AI slop with no LLM, and a hook that reviews every UI edit. Verified Nov 6, 2026: 103,936 stars. Source: pbakaus/impeccable, Apache 2.0, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #UIDesign #ClaudeCode

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-06) and keep growing — check the repository page for live numbers.*
