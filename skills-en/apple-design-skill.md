# Ep. 43 · apple-design-skill (2026-12-05)

**Repository:** https://github.com/dickwu/apple-design-skill
**Category:** Design & UI
**Date:** 2026-12-05

**Summary:** Apple's 123-page Human Interface Guidelines, loaded verbatim into Claude, Cursor and Codex: every review cites the exact HIG page before offering a fix, and it even checks whether your Apple Pay flow would fail App Store review or your Liquid Glass is used wrong.

## Why this pick

- **+46.5% in the last 7 days, up 70 places on the Cursor chart:** hotskills.dev's Cursor category (updated 2026-12-04, ranked by measured star velocity) lists it at #19, up 70 places: ★ ~5.7k (+46.5% / 7 days) — one of the fastest risers on that chart this week.
- **6,101 stars, 465 forks:** measured on the GitHub repo page (2026-12-05 00:56 UTC): **6,101 stars, 465 forks, 25 watchers**; created 2026-02-27, 34 commits, current commit f3379aca.
- **6x in two months:** ~988 stars on 2026-10-06 (recorded in a SCALR article) → ~2,880 on 2026-11-06 (corpusiq listing) → 6,101 measured on 2026-12-05; 13,047 installs on skills.sh (third-party listing, 2026-11-06).
- **An independent review landed on December 2:** Sulat's 2026-12-02 article "Apple's design guidelines as an agent skill" had five models redo a deliberately bad phone screen with and without the skill, and honestly reported that it made 4 of 5 runs slower and all 5 more expensive — a repo that gets this kind of serious third-party testing is worth recommending.
- **Design is this series' most reliable topic:** baoyu-design (Ep. 7), ai-design-skills (Ep. 8), Hallmark (Ep. 6), Impeccable (Ep. 13) and diagram-design (Ep. 20) were all design skills; this is the first one that brings Apple's own official guidelines in as a reviewer, so it doesn't repeat any earlier pick.

## What it does

apple-design-skill solves this problem: AI-made UI looks AI-made at a glance — the colors, type sizes and spacing all feel poured from the same template, because the model has no real ruler in its hand. This skill brings Apple's whole Human Interface Guidelines (HIG) in, so the agent measures against Apple's standard before it offers a design opinion.

- **The core idea in one sentence:** "An AI design reviewer grounded in Apple's Human Interface Guidelines."
- **123 pages of HIG, verbatim, not paraphrased:** `references/hig/` holds 123 pages pulled straight from developer.apple.com, keeping Apple's wording, headings, tables, notes and change logs, with a source link at the top of every page; plus one curated guide on Liquid Glass. The 35 pages that only apply to tvOS / visionOS / watchOS or Apple-only services are left out, with the reasons listed at the end of `references/hig-lookup.md`.
- **Every opinion cites its source:** the reviewer reads the relevant guideline files before it writes a word, and every finding comes as a three-part set — What (the problem), Why (the guideline file and heading it breaks), and Fix (a fix written in your framework) — not "it feels off" hand-waving.
- **Accessibility is a hard gate:** text scaling, contrast ratios, control sizes, screen readers, keyboard access, motion and transparency settings, all checked first with the actual numbers; if it fails this gate, looks don't get discussed.
- **Eight design principles underneath:** the eight principles Apple reintroduced in June 2026 — purpose, agency, responsibility, familiarity, flexibility, simplicity, craft, delight — set the tone for every review.
- **Cross-platform translation:** Apple's vocabulary gets translated into the framework you actually use — Flutter, React Native, Tauri, Electron, SwiftUI, UIKit, AppKit — so the fix can be used directly without you converting it yourself.
- **Specialized modes cover a lot:** app icons, accessibility audits, dark mode, Liquid Glass, navigation structure, iPhone Duo, Apple Pay, code audits, onboarding and permissions, forms, generative AI, widgets and Live Activities, and single components — each with its own review path.
- **iPhone Duo mode:** walks the outer display, the inner display, a partial fold and Split View against Apple's two-display iPhone Duo guidance: layouts built from size classes instead of fixed widths, the same functions on both displays, toolbars and tab bars left in the system's default placement, content kept clear of the cameras and the fold; it also flags bars and dialogs drawn by Flutter or in JavaScript, which miss the system's automatic adaptations unless the framework or your code provides them.
- **Code audit mode:** reads source instead of screenshots: it searches for Apple Pay buttons and marks that Apple didn't draw — the cause of App Store Review Guideline 4.9 rejections, including on web checkouts the app opens; Liquid Glass applied to content, stacked, or over-tinted; and code that keeps an app from adapting to iPhone Duo, such as fixed widths, custom bars, and overlays that ignore the fold. Each match is cited with `path:line` and the guideline it breaks.
- **Design heritage:** `references/heritage.md` summarizes Apple's archived guidelines from the 1987 Apple Desktop Interface to the 2014 iOS 7 and OS X editions: it traces each of today's principles back to its older statement and test (the four consistency questions, the list of acceptable modes, "frequent alerts mean a design problem"), lists the advice Apple has since replaced so a review never cites it as current, and keeps retro designs (classic Mac OS, Platinum, Aqua, early iOS) on today's accessibility floor.
- **Improvement mode:** goes further than finding fault: it grounds the design in the product, plans a token system (palette, type roles, layout wireframe, one signature element, motion), critiques that plan against generic defaults before proposing it, and sequences the fixes from accessibility to polish.
- **Guidelines never go stale:** Apple revises the HIG several times a year, and `node scripts/pull-hig.mjs` (Node 18+, no dependencies, about 170 requests) re-pulls all the pages from the same JSON Apple's site uses and writes them back into `references/hig/*.md` and the index; running it twice produces identical output, so a clean `git status` after a second run is the test.
- **Agent access surface:** one line with the skills CLI (Claude Code, Codex, Cursor, Antigravity, OpenCode, Windsurf all supported); the Codex / Claude Code plugin marketplace; manual clone into `~/.claude/skills/`; Cursor via `.cursorrules`; Codex also as a submodule referenced from `AGENTS.md`; it triggers on design-review requests, or directly as the `/apple-design` command.

## Typical use cases

1. **Review a new screen before you ship:** don't rush the home screen or settings page out — let it review against the HIG first: every issue with its source and a fix written for your framework, then ship.
2. **Clear Apple Pay before App Store review:** run code audit mode over the checkout flow; non-Apple-drawn Apple Pay buttons and web-checkout mark issues get fixed before submission, avoiding a Guideline 4.9 rejection.
3. **Check your Liquid Glass is used right:** the new iOS material is easy to get wrong — applied to content, stacked, over-tinted — it checks each case against the curated guide and tells you where you crossed the line.
4. **Adapt for the two-display phone:** when laying out for iPhone Duo, the Duo mode checks the outer display, inner display, partial fold and Split View, flagging fixed widths and self-drawn bars in advance.
5. **Restyle an old UI without losing the floor:** want a classic Mac OS retro look for a utility app? It gives style advice from the heritage guide while nailing the accessibility floor down — no readability sacrificed for nostalgia.

## Architecture

The README contains no standalone architecture diagram file; the architecture below is transcribed from the README's own "1 skill + 123-page guideline library + 3 kinds of supporting files + 1 pull script" structure, with no fabricated image links. The case cards use verified README data and third-party listing data.

```
You (the UI to review: a screenshot, or a source repo)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Skill layer: SKILL.md (~425 lines)                          │
│ Stance + page index + eight principles + review lenses +     │
│ report format + improvement mode                             │
│ Trigger: a design-review request, or the /apple-design cmd   │
└──────────────────────┬───────────────────────────────────────┘
                       ▼  Only the guideline pages the task
┌──────────────────────────────────────────────────────────────┐
│ Guideline library: references/hig/ (123 HIG pages verbatim   │
│ + 1 curated Liquid Glass guide)                              │
│ Getting started 6 │ Foundations 16 │ Patterns 24 │           │
│ Components 57 │ Inputs 7 │ Technologies 13                      │
│ Each page keeps Apple's wording, headings, tables, notes,    │
│ change log, with a source link at the top                    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Supporting files (in the same repo, loaded as needed)        │
│ hig-lookup.md generated index (Apple summaries, change dates,│
│ omitted pages)                                               │
│ cross-platform.md Apple vocabulary → Flutter / React Native /│
│ Tauri / Electron                                             │
│ code-audit.md code-audit mode (Apple Pay, Liquid Glass,       │
│ iPhone Duo)                                                  │
│ heritage.md design heritage (1987–2014 archived guidelines) │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Review output: every finding = What + Why (guideline file +  │
│ heading) + Fix (in your framework)                           │
│ Specialized modes: icons / accessibility / dark mode / Liquid │
│ Glass / navigation / iPhone Duo / Apple Pay / code audit /   │
│ onboarding & permissions / forms / generative AI / widgets & │
│ Live Activities                                              │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  Guideline refresh: node scripts/pull-hig.mjs
        │  re-pulls from developer.apple.com
        └──────────────────────────────────────────────────────
```

- **Four layers:** the first is the "skill layer" (SKILL.md sets the stance, the review flow and the report format); the second is the "guideline library" (123 verbatim pages, organized into Getting started / Foundations / Patterns / Components / Inputs / Technologies — a review reads only the relevant pages, not the whole library dumped into context); the third is the "supporting files" (the index, the cross-platform translation, the code audit guide and the design heritage — answering "how do Apple words map to my framework", "where in the code is the problem" and "does an old guideline still count"); the fourth is the "output format" (every finding in the fixed three-part form, each specialized mode with its own checklist).
- **Tech stack (per the README):** plain Markdown skill + a zero-dependency Node pull script (pull-hig.mjs, Node 18+, about 170 requests); distributed through the skills CLI / plugin marketplaces; supports Claude Code, Codex, Cursor, Antigravity, OpenCode, Windsurf; no API key, no signup, no server.
- **Key invariants:** the guideline text keeps Apple's wording, only a source link is added at the top of each page; a review reads the guidelines before giving opinions, and every opinion must cite a file and a heading; accessibility is a blocking item; retro designs still meet today's accessibility floor; no affiliation with or endorsement by Apple — the HIG text belongs to Apple, and MIT covers only the skill, the curated guides and the pull script.
- **Trust boundary:** the bundled guideline snapshot is dated 2026-10-28 (recorded in the Sulat review) — run pull-hig.mjs after Apple revises the HIG; the skill is written for apps, and website use needs the README's scope conversion (the SCALR guide has a comparison table); the independent review warns that installing it makes reviews slower and more expensive in tokens (Sulat: 4 of 5 models slower, all 5 dearer) in exchange for opinions with sources.
- **Popularity chart:** star-history growth curve (verified direct image link): https://api.star-history.com/svg?repos=dickwu/apple-design-skill&type=Date

## Install & usage

```bash
# Fastest start: one line (skills CLI, supports Claude Code / Codex / Cursor / Antigravity / OpenCode / Windsurf):
npx skills add dickwu/apple-design-skill

# One agent only / user-wide / preview what installs / update later:
npx skills add dickwu/apple-design-skill -a claude-code
npx skills add dickwu/apple-design-skill -g
npx skills add dickwu/apple-design-skill --list
npx skills update apple-design

# Or install as a plugin (Codex / Claude Code):
codex plugin marketplace add dickwu/apple-design-skill
codex plugin add apple-design@apple-design-skill
# claude plugin marketplace add dickwu/apple-design-skill
# claude plugin install apple-design@apple-design-skill

# Or install manually (Claude Code):
git clone https://github.com/dickwu/apple-design-skill.git ~/.claude/skills/apple-design

# Common prompts (all inside your agent):
# "Review my Flutter app's home screen against Apple's guidelines"
# "Audit this Tauri app for accessibility"
# "Is my Flutter app ready for iPhone Duo's two displays?"
# "How do I do Liquid Glass in React Native?"
# "Audit this repo for anything App Review would reject in our Apple Pay checkout"
# Or use the command directly: /apple-design

# Refresh the local guideline library after Apple revises the HIG (Node 18+, no dependencies, ~170 requests):
node scripts/pull-hig.mjs
```

- **Prerequisites:** Claude Code, Codex, Cursor, Antigravity, OpenCode, Windsurf, or any agent that supports Agent Skills; Node 18+ only for refreshing the guideline library.
- **How to use:** install → ask a review question directly (or `/apple-design`) → read the findings with their sources, fix accessibility items first → when a redesign is needed, ask it for a plan in improvement mode.
- **Note:** it reviews design, it doesn't write code for you; reviews get slower and cost more tokens (Sulat's test: 4 of 5 models slower, all 5 dearer) in exchange for every opinion having a source; the HIG text belongs to Apple, and the project has no affiliation with or endorsement by Apple.

## Source & links

- Source repository: https://github.com/dickwu/apple-design-skill
- Author: Peilin Wu (dickwu, solo maintained; author name confirmed by the Sulat article of 2026-12-02)
- Publisher: solo maintained (not Apple official; the README states no affiliation with or endorsement by Apple)
- License: MIT (the skill, curated guides and pull script); the HIG text in `references/hig/` belongs to Apple Inc. and is not covered by MIT
- Measured references: GitHub repo page https://github.com/dickwu/apple-design-skill (2026-12-05 00:56 UTC: 6,101 stars, 465 forks, 25 watchers; created 2026-02-27T21:02:01Z; 34 commits; current commit f3379aca); last-7-day popularity: hotskills.dev Cursor category (updated 2026-12-04): #19 (up 70 places), +46.5% / 7 days; star trajectory: ~988 on 2026-10-06 → ~2,880 on 2026-11-06 → 6,101 measured on 2026-12-05; 13,047 installs on skills.sh (third-party listing, 2026-11-06); status: actively maintained

## Douyin copy

- 标题：让 AI 按苹果的标准审你的界面
- 正文：apple-design-skill 把苹果 123 页人机界面指南原样装进 Claude、Cursor、Codex：审界面先引规范再给修复，连 Apple Pay 会不会被拒审、Liquid Glass 用得对不对都查得到。一周涨了 46%，已经 6,101 星，源码在 dickwu/apple-design-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Apple设计
- 发布由用户手动操作。

## YouTube copy

- Title: Your AI Reviews UI the Way Apple Would
- Description: apple-design-skill loads Apple's 123-page Human Interface Guidelines into Claude Code, Cursor and Codex: every review cites the exact HIG page, checks accessibility first, and even flags Apple Pay buttons that would fail App Store review. Up 46.5% in a week, 6,101 stars. Source: dickwu/apple-design-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #AppleDesign
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2129022679638221215) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-05; star counts and other popularity data are measured on the recommendation date (2026-12-05) and keep growing — check the repository page for live numbers.*
