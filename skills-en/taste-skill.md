# Ep. 57 · Taste Skill (2026-12-19)

**Repository:** https://github.com/Leonxlnx/taste-skill
**Category:** Design & UI
**Date:** 2026-12-19

**Summary:** Why do AI-built sites all look alike? Give Taste Skill a brief and your assets — it picks a layout, writes the copy, and checks the result in a browser. Websites, portfolios and dashboards.

## Why this pick

- **New:** **v2.6.0 shipped on 2026-12-17** (two days ago): a design-direction workflow using the project's own assets with browser-report comparison, page-structure rules, a standalone Taste Copywriting skill, local preview tools (typography, motion, color, responsive widths, interaction), and two offline demos (Ink Club for print alignment, Orbit desk calendar).
- **Hot:** whatstrending.ai snapshot (2026-12-18): **130,376 stars**, **+2,389 stars in one week** (2026-12-11 → 12-18, about 341/day), +12,659 in 30 days — the #4 gainer that week.
- **A universal pain point:** AI landing pages all look the same — same hero, same three columns, same purple gradient. Taste Skill doesn't add more templates; it looks at your assets first, picks one of 56 website directions, writes the copy, then verifies in a real browser.

## What it does

Coding agents can write pages but have no taste — template layouts, placeholder copy, no verification. Version 2.6 fixes the order: job and material first, first sentence next, layout last.

- **Brief + assets in, site out:** the README's own words — "Give it a brief and your assets. It picks a layout, writes the copy and checks the result in a browser." Websites, portfolios, dashboards; it first decides what the job actually needs (a studio booking board is a working dashboard, a sales site is something else).
- **Style selector:** samples up to 12 compatible ideas from **56 website directions + 20 dashboard directions**, keeps about five, weighing desktop layout, phone reading order, navigation and motion; later draws favor less-recent layouts so projects don't all look alike.
- **Taste Copywriting (standalone):** headings, navigation, buttons, forms, error messages; the design skill already includes the same writing guide. Write the first sentence before the layout: heading and explanation together, prices with their terms, controls with the result they change.
- **Local design tools (scripts):** inspect assets (image/font/clip previews, subject crop frames, eight title placements on a photo), pull colors from a picture, build gradients from subject colors, test a button on its own, draw a wordmark, preview typography/motion/responsive widths. Scripts need **Node 22+ and Chrome/Edge/Chromium**; only check trusted local projects and keep screenshots of private pages private (README security note).
- **v2.6 launch examples:** Tracewell (slow-request Q&A with folded-glass graphic), Rimshot (drum machine, orange waveform), Late Rally (table-tennis night poster), Haus August (Alpine guesthouse), each with phone layouts.

## Use cases

1. **Event booking page:** the README example prompt — "Use Taste Skill to build a site for our Friday table tennis night in Manchester. Show first-timers when to come and what to bring. Make it easy to book from a phone. Use the poster I attached."
2. **Company website:** no generic landing-page template; direction and copy come from your own assets and business.
3. **Portfolio:** the style selector draws directions by work type; mark the photo subject before cropping.
4. **Operations dashboard:** 20 dashboard directions; task surface and evidence together, not decorative cards.
5. **Copy only:** install Taste Copywriting alone for headings, navigation, buttons, forms and errors.

## Architecture

The README has no standalone architecture image (the top shows four v2.6 example sites); here it is from the repo text.

```
Brief + your assets (images / fonts / clips / poster)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Judgment layer (SKILL.md + writing guide)                    │
│ What the job needs → first sentence → style selector (56+20) │
│ Inspect assets: subject crop / colors / type specimens       │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Build & verify layer (local scripts, Node 22+ + Chrome)      │
│ Layout + copy → check in browser (desktop/phone/contrast)    │
│ Local tools: color / gradient / button / wordmark / preview  │
└──────────────────────────────────────────────────────────────┘
```

- **Core mechanism:** not a template library but a loop — judge, pick a direction, write copy, verify in browser; directions are drawn per task and repeats are avoided, so different projects look different.
- **Two skills:** `design-taste-frontend` (design, writing guide included) and `taste-copywriting` (copy only); older specialist skills moved to their own repos, install names unchanged.

## Install

```bash
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
```

- Copy only: `--skill taste-copywriting`.
- Claude Code plugin: `/plugin marketplace add Leonxlnx/taste-skill`, then `/plugin install taste-skill@taste-skill`.
- Codex plugin: `codex plugin marketplace add Leonxlnx/taste-skill`, then `codex plugin add taste-skill@taste-skill`; start a new session.
- No install: the v2.6.0 release has design-skill, copywriting and demo ZIPs; unpack and point your agent at the SKILL.md — no account or API key needed.

## Source and links

- whatstrending.ai (2026-12-18 snapshot): Leonxlnx/taste-skill 130,376 stars, 2026-12-11 → 12-18 +2,389 stars (341/day), +12,659 in 30 days.
- GitHub README read directly (2026-12-19): v2.6 features, install commands, example prompt, 56+20 directions, Node 22+/Chrome requirement, MIT license; v2.6.0 released 2026-12-17.

## Douyin copy
- 标题：AI做的站，为啥都一个样？
- 正文：Taste Skill 2.6 治 AI 落地页的模板脸：给简报和素材，它从 56 种网站方向里选版式、写文案、再到浏览器里验一遍。12 月 17 日刚发新版，130,376 星，一周涨 2,389 星。源码在 Leonxlnx/taste-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #网页设计
- 发布由用户手动操作。

## YouTube copy
- Title: Why Do AI Sites All Look Alike?
- Description: Taste Skill 2.6 by Leonxlnx cures the template look of AI-built sites: give it a brief and your assets, it picks a layout from 56 website directions, writes the copy, and checks the result in a real browser — websites, portfolios and dashboards. v2.6 shipped Dec 17, 130,376 stars, +2,389 in a week. Source: Leonxlnx/taste-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #WebDesign

## Video and posts

- X: https://x.com/ITopSkills/status/2134458601771253869
- Douyin: published manually by the author (video files are not distributed with this repo)
- YouTube: https://www.youtube.com/watch?v=NF9bl74dzOM

*This page is from the 2026-12-19 daily report; star counts were measured on the recommendation date (2026-12-19) and keep growing — see the repository for live numbers.*
