# Ep. 47 · awesome-design-md (2026-12-09)

**Repository:** https://github.com/VoltAgent/awesome-design-md
**Category:** Design & UI
**Date:** 2026-12-09

**Summary:** Copy big-brand design and let AI draw it — one DESIGN.md file carries a whole design language into your project.

## Why this pick

- **No. 1 on GitHub Trending, Dec 6:** the Medium column "Trending Is Back" (2026-12-06) records about **+1,600 stars in a single day**, leading that day's trending board, calling it "the design equivalent of a style guide written for agents".
- **137,536 stars, 15,024 forks:** measured on the GitHub repo page (2026-12-09 00:56 UTC): **137,536 stars, 15,024 forks, 500 watchers**; created 2026-03-31, 72 commits, current commit 7bbe41f, 0 releases.
- **Another ~2,400 stars in three days:** 135,102 stars on Dec 6 (Medium) → 137,536 measured on Dec 9, and the growth is still going; the README says it ranks No. 150 globally on GitHub.
- **A new angle for this series:** the earlier design episodes (Ep. 7 baoyu-design, Ep. 8 ai-design-skills, Ep. 42 apple-design-skill) teach an agent how to design. This one skips the teaching and hands the agent ready-made big-brand design languages — 134 DESIGN.md files distilled from real websites, copy and use. It is the "design-system document" route.
- **MIT-licensed, zero tooling:** it is just a Markdown file — no Figma exports, no JSON schemas, no tool to install. Any AI coding agent that reads Markdown, or Google Stitch, can use it directly.

## What it does

awesome-design-md solves this problem: the interfaces an AI agent generates are usually "fine but flavourless" — colours picked at random, fonts picked at random, spacing with no system. It flips the approach: **distil a big brand's website design language into a plain-text file first, then hand it to the agent**. Each DESIGN.md spells out that brand's visual atmosphere, colour palette with semantic roles, typography hierarchy, component styling (buttons, cards, inputs, navigation, with states), layout principles, shadow system, design do's and don'ts, responsive behaviour, and a ready-made agent prompt guide; the agent reads it and knows how the page should look, so the UI it generates stays visually consistent with the target brand.

- **The core idea in one sentence:** "Copy a DESIGN.md into your project, tell your AI agent 'build me a page that looks like this,' and generate high-quality UI that stays visually consistent with the design language."
- **134 DESIGN.md files:** the README badge counts 134, across 11 categories: AI & LLM Platforms (Anthropic, Claude, OpenAI, DeepSeek, Gemini, Midjourney and more), Developer Tools & IDEs (Cursor, GitHub, Vercel, Tailwind CSS and more), Backend, Database & DevOps (Docker, Supabase and more), Productivity & SaaS (Linear, Notion and more), Design & Creative Tools (Figma, Framer, Webflow), Fintech & Crypto (Stripe, Coinbase, PayPal, Revolut), E-commerce & Retail (Airbnb, Nike, Shopify, Starbucks), Media & Consumer Tech (Apple, Spotify, SpaceX, NVIDIA), Enterprise & Consulting (Deloitte, McKinsey, Palantir), Automotive (BMW, Ferrari, Lamborghini, Tesla) — plus a Retro Web series (Dell from 1996, Nintendo.com from 2001, for period-accurate vintage UIs).
- **The 9 sections of each DESIGN.md:** ① Visual Theme & Atmosphere (mood, density, design philosophy); ② Color Palette & Roles (semantic name + hex + functional role); ③ Typography Rules (font families + full hierarchy table); ④ Component Stylings (buttons, cards, inputs, navigation, with states); ⑤ Layout Principles (spacing scale, grid, whitespace philosophy); ⑥ Depth & Elevation (shadow system, surface hierarchy); ⑦ Do's and Don'ts (design guardrails and anti-patterns); ⑧ Responsive Behavior (breakpoints, touch targets, collapsing strategy); ⑨ Agent Prompt Guide (quick colour reference + ready-to-use prompts).
- **A preview page ships with every site:** besides `DESIGN.md`, each site has a `preview.html` (a visual catalogue of swatches, type scale, buttons and cards) and a `preview-dark.html` (the same catalogue on dark surfaces), so you can see the design before you use it.
- **Format source:** every file follows Google Stitch's DESIGN.md format with extended sections; the extracted design tokens are publicly visible CSS values, and the repo states it claims no ownership of any site's visual identity — the files are provided "as is".
- **What it won't do:** it generates no code, connects to no Figma, runs no build — it is a design-language specification only, and the page itself is still built by your agent (Claude Code, Cursor, Codex, Google Stitch and others). To change a brand's colours or tokens, open an issue or follow CONTRIBUTING.md (open an issue first, then a PR).
- **Supported agents:** any AI coding agent that reads Markdown, plus Google Stitch; the README says "Drop it into your project root and any AI coding agent or Google Stitch instantly understands how your UI should look".

## Typical use cases

1. **Give a landing page a big-brand skin:** want a payment page like Stripe's, or a minimal dashboard like Linear's? Copy the matching DESIGN.md into your project root, tell your agent "build me a page that looks like this", and the colours, type and spacing land in one pass.
2. **Keep one visual language across a product:** when several people write pages with agents, the results drift apart. Put one DESIGN.md at the repo root as the design constitution, and every person and every agent ships from the same tokens.
3. **Ship a design draft or prototype fast:** no designer on hand? Pick a brand file you like (Claude's warm-terracotta editorial style, Vercel's black-and-white precision), let the agent produce a presentable first version, then refine.
4. **Study how big brands build design systems:** reading one DESIGN.md is reading the anatomy of a real website's design — why this weight, what the button radius is, how many layers the shadows have — more direct than reading a design article.
5. **Play with retro web:** the Retro Web series — Dell (1996), Nintendo (2001) — tells your agent to build a period-accurate vintage interface, good for nostalgia pages, easter eggs and event pages.

## Architecture

The README contains no standalone architecture diagram file (the architecture is presented as a "9-section DESIGN.md + preview pages + two-step usage" written structure); the architecture below is transcribed from the README's own "9 sections per file + 3 files per site + copy and use" structure, with no fabricated image links. The case cards use verified real material from the README (the Stripe entry description + the two How to Use steps).

```
The page you want ("build me a page that looks like this")
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Pick a DESIGN.md (134 files, 11 categories + Retro Web)      │
│ e.g. Stripe (purple gradients, weight-300 elegance) / Claude  │
│ (warm terracotta editorial) / Vercel (black-and-white        │
│ precision) / Dell 1996 (retro easter egg)                     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ The 9 sections of a DESIGN.md (Stitch format + extensions)    │
│ Atmosphere → palette (name + hex + role) → type hierarchy     │
│ → components → layout → shadows → do's and don'ts →           │
│ responsive → prompt guide                                     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 3 files per site: DESIGN.md (what the agent reads) +          │
│ preview.html (visual catalogue) + preview-dark.html (dark)    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Two steps: ① copy the DESIGN.md into your project root        │
│ ② tell your agent to build from it                            │
│ Any AI coding agent / Google Stitch reads plain Markdown —     │
│ no toolchain needed                                           │
└──────────────────────────────────────────────────────────────┘
```

- **Three layers:** first the "selection layer" (pick from 134 files in 11 categories); second the "content layer" (9 sections of design language per file); third the "usage layer" (copy + one sentence, and the agent generates).
- **Tech stack (as the README states):** plain Markdown files + HTML preview pages; no build, no dependencies, no Figma, no JSON schema; design tokens taken from publicly visible CSS values.
- **Trust boundary:** the extracted tokens are a compilation of publicly visible CSS values, and the repo states it claims no ownership of any site's visual identity — files are provided "as is". It supplies design language only and generates no code, so the page quality still depends on your agent; changes to existing files require opening an issue first, then a PR (see CONTRIBUTING.md).

## Install / usage

```bash
# 1. Pick a DESIGN.md (in the repo's design-md/ folder, grouped by brand)
#    e.g. Stripe / Claude / Vercel / Linear / Nike / Dell 1996
# 2. Copy it into your project root
cp design-md/stripe/DESIGN.md ./DESIGN.md

# 3. Tell your AI agent:
#    "build me a page that looks like this"
#    (or: build me a landing page from this DESIGN.md)

# Preview first (optional): open preview.html in the same folder
# to see swatches, type scale, buttons and cards
# Dark version: preview-dark.html
# Want a DESIGN.md for a specific site: request it at getdesign.md
# (includes paid custom requests)
```

- **Requirements:** any AI coding agent (Claude Code, Cursor, Codex and others) or Google Stitch; no Figma, no tool to install.
- **Steps:** pick a brand in the README's Collection → copy that site's DESIGN.md into your project root → tell your agent one sentence, "build me a page that looks like this" → the agent generates the UI from the file's 9 sections.
- **Note:** a DESIGN.md is a design-language specification, not code; to change tokens or fix mistakes, open an issue first, then a PR (see CONTRIBUTING.md).

## Source & related links

- Repository: https://github.com/VoltAgent/awesome-design-md
- Author: VoltAgent
- Maintainer: VoltAgent (an AI agent framework team)
- License: MIT
- Measured reference: GitHub repo page https://github.com/VoltAgent/awesome-design-md (2026-12-09 00:56 UTC: 137,536 stars, 15,024 forks, 500 watchers; created 2026-03-31T16:37:01Z; 72 commits; current commit 7bbe41f; 0 releases; DESIGN.md count badge: 134); recent heat: Medium column "Trending Is Back" (2026-12-06): about +1,600 stars in a day, No. 1 on the trending board; star trajectory: ~135,102 on 2026-12-06 (Medium) → 137,536 measured on 2026-12-09; status: actively maintained (README says ranked No. 150 globally on GitHub)

## 抖音文案 (Douyin copy, in Chinese)

- 标题：大厂设计，一个文件就搬走了
- 正文：awesome-design-md 收了 134 个大厂的 DESIGN.md：颜色、字体、组件全写成纯文本，复制到项目根目录，告诉 AI agent 照着建页面就行。12 月 6 日 GitHub 趋势榜第一，137,536 星，源码在 VoltAgent/awesome-design-md。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #设计系统
- 发布由用户手动操作。

## YouTube 文案 (YouTube copy, in English)

- Title: Steal Big-Brand Design With One File
- Description: awesome-design-md collects 134 DESIGN.md files from real brands — colors, type, components and rules written as plain text. Copy one into your project root and your AI agent builds pages that match. No. 1 on GitHub Trending Dec 6, 137,536 stars. Source: VoltAgent/awesome-design-md.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #DesignSystem
- 发布由用户手动操作。

## 视频与发布 (Video & publishing)

- X：[查看帖子](https://x.com/ITopSkills/status/2130470630017687697) (@ITopSkills, with the 54-second English video)
- 抖音 / YouTube：由作者手动发布 (video files are not distributed with the repo)

*This page is translated from the 2026-12-09 daily report; star counts and other heat figures are measured on the recommendation date (2026-12-09) and keep growing — check the repo page for live numbers.*
