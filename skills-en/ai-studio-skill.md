# Ep. 52 · ai-studio-skill (2026-12-14)

**Repository:** https://github.com/scrolltide/ai-studio-skill
**Category:** Design & UI
**Date:** 2026-12-14

**Summary:** Scroll once and the page starts performing — a free Claude skill that builds scroll-driven, film-like pages from the complete source of 9 real shipped sites, with five-point screenshot checks down the whole scroll.

## Why this pick

- **No. 3 on this week's rising list:** hotskills.dev's "Rising agent skills this week" (to 2026-12-13) ranks it third, up **+87.4% in 7 days**; measured on GitHub (2026-12-14): **1,332 stars, 164 forks**, repo created 2026-11-23, just three weeks old.
- **A different playbook:** most design skills hand you rules and prompts; this one hands you the **complete source of 9 real shipped sites** (byte-identical to the Scrolltide library) — get it running first, then make it yours. Starting from a finished build, not a description of one.
- **Serious about verification:** the bundled scrollshot script screenshots desktop and phone at 0/25/50/75/100% scroll, built to catch pages that look great at the top and fall apart further down.

## What it does

Ask AI for a landing page and you usually get a document: sections stacked, things fading in. The pages people share have one **moment the scroll performs** — a camera that moves as you scroll, a scene that parts, a route that draws itself. This skill builds those pages.

The six steps Claude follows with it (per the README):

1. **Settles the brief** and names the page's scroll moment in one sentence.
2. **Picks a starting build** from the free shelf, closest in scroll moment and shape.
3. **Gets that build running first**: the real source, its assets downloaded into your project.
4. **Makes it yours**: your words, your palette and type in Scrolltide's house style, your media.
5. **Checks it down the whole scroll**: screenshots at 0, 25, 50, 75 and 100% on desktop and phone, plus a report on errors, sideways scroll, fonts, video and hotlinked assets, then fixes what it finds.
6. **Hands over** the project, the shots, and what to replace before you ship.

What's inside:

- **Nine free builds** (`library/`): complete source, byte-identical to the Scrolltide library — a 481-frame scroll-film storefront (NAÏADE), a six-layer parallax expedition site (SELENE), a stretchable WebGL face (Otis), five cinematic heroes and a WebGL contact footer.
- **The house style** (`house-style.md`): grounds, accent, type, shape, motion and scroll lengths, **measured from 317 published Scrolltide builds**, not made up.
- **Scroll patterns** (`patterns/`): working vanilla code for the single scroll loop, frame-sequence films with speed ramps, layered stages, self-drawing paths, sideways reels, type moves, reveals and video heroes.
- **Checkpoint screenshots** (`scripts/scrollshot.mjs`): Node + Playwright; it flags a pinned stage that stops moving between checkpoints, so a broken scroll scene can't pass on a good first screen.
- **Hand-off notes** (`handoff.md`): instead of code, it can pack a build's full source with your brand into a prompt for Lovable, Bolt, v0, Cursor or Windsurf.
- **Read the licence:** the skill's instructions, house style, patterns and scripts are MIT; the library builds and the assets they download are © Scrolltide — use them for your own and your clients' websites, but don't redistribute them as templates.

## Typical use cases

1. **Product landing pages:** a product film played by the scrollbar, cards landing on the holds (NAÏADE's 481-frame storefront is the worked example).
2. **Race and route pages:** the course draws itself as you scroll (the README's trail-running example).
3. **Portfolio heroes:** "make my portfolio hero feel less like a template" — giant type split around a film, fanned cards (Visor).
4. **Agency sites:** one italic serif word over an ember hero (Fluxora), or a dark film hero (Aurora).
5. **Event pages:** a sideways reel that slides past, plus a WebGL mesh-gradient contact footer (Drop a Line).

## Architecture

The README has no standalone architecture diagram (it uses the nine-builds collage plus the six-step workflow); here it is in the repo's own terms.

```
Your brief (the scroll moment in one sentence)
        │  pick the closest build from the free shelf
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Build layer (library/, 9 real sites, complete source)        │
│ NAÏADE 481-frame scroll film / SELENE six-layer parallax /   │
│ Otis WebGL face / Visor, Fluxora, Aurora, Monsoon, Glacier   │
│ heroes / Drop a Line WebGL footer; byte-identical to library │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Style layer (house-style.md + patterns/)                     │
│ Grounds/accent/type/motion/scroll lengths measured from 317  │
│ published builds; single scroll loop, frame films, self-     │
│ drawing paths, sideways reels as working pattern code        │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Check layer (scripts/scrollshot.mjs, Node + Playwright)      │
│ 0/25/50/75/100% × desktop + phone screenshots; catches       │
│ stalled pinned stages, sideways scroll, font/video/hotlink   │
│ issues, fixed before hand-over                               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Delivery layer                                               │
│ The remixed project + checkpoint shots + pre-ship checklist; │
│ or handoff.md packs full source into a prompt for Lovable /  │
│ Bolt / v0 / Cursor / Windsurf                                │
└──────────────────────────────────────────────────────────────┘
```

- **Core mechanism:** instead of imagining a scroll effect from scratch, the agent **starts from a build that already works** — verify the baseline, swap in your brand, then check the whole scroll. The places scroll effects usually break (mid-page stalls, phone layout) are exactly what the five-point screenshots watch.
- **Free shelf vs paid library:** these nine are the free layer of the Scrolltide library (370+ templates, sections, components, UI screens and shaders); on Yearly/Lifetime plans the Scrolltide MCP lets Claude search the whole library and pull a build straight into your project, and the skill uses it automatically when connected. Without the MCP, the nine free builds still stand on their own.

## Install / usage

```bash
# Claude Code, as a plugin (recommended)
/plugin marketplace add scrolltide/ai-studio-skill
/plugin install ai-studio@scrolltide

# Or by hand: copy skills/scrolltide-ai-studio into ~/.claude/skills/ (every project)
# or .claude/skills/ (one project)

# Claude.ai / desktop app: download scrolltide-ai-studio.zip,
# then Customize → Skills → Upload a skill (code execution needs to be on)

# For the checkpoint screenshots, once per project
npm i -D playwright && npx playwright install chromium
```

- **Try it:** "Build a landing page for a watchmaker in Geneva. Scrolling should move the camera from the workshop bench into the movement." Or: "Write a Lovable prompt for a scroll storefront for my ceramics studio."
- **Note:** already added another Scrolltide skill? Skip the marketplace line — every Scrolltide skill shares one marketplace.

## Source and related links

- Repository: https://github.com/scrolltide/ai-studio-skill
- By: Scrolltide
- License: skill instructions / house style / patterns / scripts MIT; library builds and assets © Scrolltide (use for your own and clients' websites, don't redistribute as templates)
- Measured: GitHub repo (2026-12-14: 1,332 stars, 164 forks, 4 commits, 1 release; created 2026-11-23T15:23:25Z); hotskills.dev rising list No. 3, +87.4% in 7 days (to 2026-12-13)

## Douyin copy
- 标题：滚动一下，网页开始演戏
- 正文：ai-studio-skill 是 Scrolltide 的免费 Claude skill，拿 9 个真实成品网站的完整源码打底，做出滚动驱动的电影式页面：相机随滚动动、路线自己画，还带桌面+手机五点截图验收。本周上升榜第 3，7 天涨 87%。源码在 scrolltide/ai-studio-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #网页设计
- 发布由用户手动操作。

## YouTube copy
- Title: Scroll Once, the Page Starts Performing
- Description: ai-studio-skill by Scrolltide is a free Claude skill for scroll-driven pages: it starts from the complete source of 9 real shipped sites, restyles them in a house style measured from 317 builds, and screenshot-checks the whole scroll on desktop and phone. No. 3 on this week's rising list, up 87% in 7 days. Source: scrolltide/ai-studio-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #WebDesign
- 发布由用户手动操作。

## Video and publishing

- X: [View post](https://x.com/ITopSkills/status/2132283103536390490) (@ITopSkills, with the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with this repo)

*This page comes from the daily recommendation report; star counts and other heat data were measured on the recommendation date (2026-12-14) and will keep growing — check the repository page for live numbers.*
