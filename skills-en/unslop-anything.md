# Ep. 44 · unslop-anything (2026-12-06)

**Repository:** https://github.com/erkamyaman/unslop-anything
**Category:** Design & UI
**Date:** 2026-12-06

**Summary:** Your app looks AI-generated — even Van Gogh noticed. An AI doctor for your UI: it first read 5,008,684 real app reviews to write its rules, then diagnoses, scores, treats and re-checks your app against 37 of them.

## Why this pick

- **#1 rising this week, new on the chart:** hotskills.dev's weekly rising list (crawled 2026-12-06 00:56 UTC, ranked by 7-day star growth) lists it at #1, NEW: ★ ~3.1k, **+369.2% / 7 days** — the fastest riser of the week.
- **3,063 stars, 275 forks:** measured on the GitHub repo page (2026-12-06 00:57 UTC): **3,063 stars, 275 forks, 2 watchers**; created 2026-11-09, 427 commits, current commit d215579, 9 releases.
- **From 622 stars to 3,063 in a week:** after the author posted on Reddit (r/claudeskills, r/ClaudeCode, r/coolgithubprojects) on Nov 28–29, daily star growth jumped from about 10 a day to +67 / +31 / +69 (Nov 28–30, GitHub daily counts compiled by stringers.io): 622 stars on Nov 29 → 1,427 on Dec 1 (measured by reapi.ai) → 2,300+ on Dec 2 (measured by 3bqriino) → 3,063 measured on Dec 6.
- **Same author was on the chart three days ago:** Erkam Yaman (erkamyaman, Istanbul, Türkiye) also wrote rust-anything (Ep. 41). This is the same author's other line: rust-anything moves code to Rust, unslop-anything rescues UI from AI slop — a different problem. Also: heydamir/unslop (Ep. 8) only covers the web, while unslop-anything covers mobile and the web, and ships its own offline detector with a score out of 24.
- **Independent third-party write-ups:** stringers.io's 2026-12-04 article "Read 5M negative reviews, the purple gradient showed up once" takes apart its rise and checks the daily star counts; reapi.ai's 2026-12-01 comparison of four same-named unslop skills measured SKILL.md sizes and detector rule counts.

## What it does

unslop-anything solves this problem: AI-written UI looks AI-written at a glance — purple gradients, cards inside cards, emoji standing in for icons, invented numbers, AI banners everywhere. It doesn't fix by "feels off" — it first read five million real user reviews to learn what users actually complain about, then gets to work.

- **The core idea in one sentence:** "Your app looks AI-generated. Vincent Van Gogh noticed." — a doctor for your UI: diagnose, score, treat, re-check.
- **The doctor first read 5 million bad reviews:** Dr. Unslopovich read 5,008,684 reviews of 7,786 apps on the App Store and Google Play. "Gradient" came up 163 times, mostly from people asking for one. "Purple gradient" came up once, in a 2-star review asking Copilot to bring its blue and purple gradients back — the purple gradient is not what users hate most.
- **What users actually complain about:** among the 2,072,794 reviews rated 3 stars or lower, the top buckets are "It's broken, it just doesn't work" (App Store 35% / Google Play 35%), "Nobody helps — support, refunds, scams" (22% / 20%), "The business behind it" (18% / 21%), "It costs too much" (20% / 18%), "Can't get in" (11% / 11%), "You interrupted them with ads and popups" (9% / 12%), "You hid everything" (9% / 7%), "You moved the button" (7% / 5%). About a quarter of bad reviews (26% App Store, 24% Google Play) can be fixed by one design and front-end pass; crashes, lag and bugs together are 41% — that's the test suite's job, not design's. Method and code are public in the repo's `research/` folder: a random sample of 1,200 low-rated reviews, each labelled once by Claude against written definitions, with 95% intervals of about ±3–4 points.
- **37 detector rules, offline, zero dependencies:** the detector reads SwiftUI, UIKit, Jetpack Compose, Android XML, React Native, Flutter, Ionic, React, Vue, Svelte, Astro, HTML, server-rendered templates (Blade, ERB, Twig, Nunjucks, Liquid, Handlebars, EJS), CSS and Tailwind classes. No model, no network, no dependencies. It catches purple gradients and leftover template purple, nested cards, decorative status dots, gradient text, glow shadows, emoji icons, unvirtualized lists, text that ignores the user's font size, disabled back gestures, hamburger menus, hover in a touch app, keyboards covering inputs, invented stats, and "Oops! Something went wrong"; on the web it adds clickable divs, removed focus rings, disabled zoom, images without alt text, tracked-caps eyebrows, icons in tinted squares, `transition-all`, cards that grow on hover, things that pulse forever, and "Trusted by 10,000+ teams".
- **Six clinics (commands):** `review` diagnoses only and scores out of 24, no edits; `treat` diagnoses, fixes, verifies, and shows before and after; `style` treats in a ready-made style (Material 3, Apple's HIG, black and white, serif reading — 4 styles, brand color kept); `scan` runs the detector alone for a quick code-only pass; `chart` writes your top tasks and brand rules once into `.unslop-anything/chart.md` (e.g. "the gradient is the brand, stop bringing it up"); `follow-up` re-checks and compares with the last visit.
- **It tells you how sick the patient is first:** before a big change it reports the condition (heavy, light, or healthy) and writes a five-line direction for you to approve; healthy screens are told they're healthy and left alone; if you only want the bad news, ask for a review and it stops at the diagnosis. Some findings are Critical on sight: a control with no name or no focus ring, a failed load shown as an empty list, content clipped at 200% zoom. Every finding cites a file and line; anything it couldn't verify from code is marked as not verified rather than reported as a defect.
- **Delete first, swap second, add last:** when a fix needs code, it tries deleting first, then the platform's own element, then a token you already have; it fixes shared components before single screens; it never moves your users' favorite button without asking; and it won't trade your purple gradient for the other default — the calm white one every model reaches for. One test for a treated screen: cover the logo, and it should still look like your app.
- **The detector works alone and gates CI:** `npx unslop-anything detect src/` runs it directly; `--json` is for agents and CI; `--sarif` writes SARIF 2.1.0 so findings show inline on pull requests through GitHub code scanning (critical → error, noticeable → warning, minor → note); exit code 2 means findings, so it can gate a pull request; `--fail-on noticeable` is a good starting gate — findings below the threshold are still printed but only findings at or above it fail the scan; `--list-rules` lists every rule and its fix; silence one line with `// unslop-anything-ignore <rule-id>` (each language's comment form is supported) or a whole rule in `.unslop-anything/config.json`.
- **It learned from four predecessors:** Impeccable (Paul Bakaus, Ep. 13) — a deterministic detector and a design vocabulary beat a longer prompt; Hallmark (Nutlope / Together AI, Ep. 6) — a floor that never bends, waivers on the record, a fresh-eyed reviewer at the end; Unslop (Damir Sokolovsky, Ep. 8) — decide how much to change before changing anything, and richness belongs in the content, not the chrome; idnd (agnogad) — the fix-cost ladder and the Critical-on-sight list. The README states the ideas are adapted, with no text or code copied.
- **One install, six agents:** `npx unslop-anything` finds the coding agents on your machine and installs for each (Node 18+): Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot; also available through the Claude Code / Codex plugin marketplaces, the Hermes Agent plugin, `npx skills add erkamyaman/unslop-anything`, or by copying `skills/unslop-anything` by hand.
- **What it won't do (stated in the README):** it can't see your app run — the detector reads code, and the skill looks at screens when your agent can open them, saying so when it couldn't; it can't profile — lag and battery need a real device and a profiler, and reports say **Not profiled**; it won't fix your bugs — the biggest complaint bucket, "it's broken", is your test suite's job; taste is still taste — the rules come from reviews and platform guidelines, but the final call on how your app looks is yours, written in the chart.

## Typical use cases

1. **Review a new screen before you ship:** don't rush the home screen or settings page out — let it review first: a score out of 24 plus every finding with its file and line, then ship.
2. **Clear dead buttons from checkout:** treat the checkout flow: a failed load showing an empty dropdown and a dead button gets fixed into a clear error plus Try again, before release.
3. **Restyle without losing the brand:** already unslopped and want a direction? `/unslop-anything style material-you` or `monochrome` — the brand color stays, and the treated app still looks like yours.
4. **Gate CI against new slop:** run `detect --sarif` in pull requests — a newly committed purple gradient, emoji icon or nested card shows up inline in the PR, fixed before merge.
5. **One standard across platforms:** the same product on iOS, Android and the web? It checks each platform separately: on a phone it checks you didn't build a website, on the web it checks you didn't break one — one rulebook, different reflexes.

## Architecture

The README contains no standalone architecture diagram file; the architecture below is transcribed from the README's own "1 skill + 37-rule offline detector + patient chart (chart/visits/config) + CI output" structure, with no fabricated image links. The case cards use verified real-run data from the README.

```
You (the app to treat: running screens, or a source repo)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Skill layer: skills/unslop-anything/SKILL.md + reference/    │
│ (read on demand)                                             │
│ Persona Dr. Unslopovich + six clinics (review / treat /      │
│ style / scan / chart / follow-up) + score out of 24 +        │
│ treatment-direction approval                                 │
└──────────────────────┬───────────────────────────────────────┘
                       ▼  Run the detector first (offline, no
┌──────────────────────────────────────────────────────────────┐
│ Detector: scripts/detect.js (37 rules, Node 18+, 0 deps)     │
│ Reads SwiftUI / UIKit / Compose / React Native / Flutter /    │
│ Ionic / React / Vue / Svelte / Astro / HTML / server          │
│ templates / CSS / Tailwind                                   │
│ Output: --json (agents & CI) / --sarif (GitHub code scanning) │
│ Exit code 2 = findings, can gate a PR; --fail-on sets the bar │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Evidence library: research/ (the 5M-review study: method,    │
│ code and confidence intervals all public)                    │
│ Symptom list (moved buttons, AI in the way, lying numbers,   │
│ cards inside cards…) + platform guidelines                   │
│ Style library: material-you / ios-native / monochrome /      │
│ editorial (4 styles)                                         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Patient chart: .unslop-anything/ (inside the project)         │
│ chart.md (top tasks + brand rules, written once) /            │
│ config.json (ignored rules and paths) /                       │
│ visits/<date>-<scope>.md (a report per visit, for re-checks)  │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Treatment output: diagnosis + score out of 24 + every        │
│ finding (file:line) + fixes (delete first, then the platform's│
│ own element, then an existing token) + before/after +         │
│ re-check (follow-up)                                         │
│ Critical on sight: unnamed controls, no focus ring, empty    │
│ lists, clipping at 200% zoom                                 │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  Install: npx unslop-anything (6 agents: Claude Code /
        │  Codex / Cursor / OpenCode / Gemini CLI / GitHub Copilot)
        └──────────────────────────────────────────────────────
```

- **Four layers:** the first is the "skill layer" (SKILL.md sets the persona, the six clinics, the score out of 24 and the approval flow); the second is the "detector" (a zero-dependency Node script with 37 rules that scans code first without a model, outputting JSON / SARIF for agents and CI); the third is the "evidence library" (the 5-million-review study, the symptom list and the 4 styles — answering "why is this a disease" and "what should it look like after treatment"); the fourth is the "patient chart" (chart pins the brand rules, visits store each visit's report so a follow-up can compare with the last one).
- **Tech stack (per the README):** plain Markdown skill + a zero-dependency Node detector (scripts/detect.js, Node 18+); the `npx unslop-anything` installer; supports Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot; no API key, no signup, no server, no model calls in the detector (it runs offline).
- **Key invariants:** the detector only reads code — no model, no network; fixes go delete first, then the platform's own element, then an existing token; it never moves a favorite button or makes a big change without approval; a treated screen still looks like your app with the logo covered; what can't be verified is marked "not verified", never reported as a defect; reports say Not profiled when performance wasn't actually measured.
- **Trust boundary:** the detector can't see the running app — a moved button, a popup in the way or a slow list can only be diagnosed by looking at the running screens; the rules come from a review sample (1,200 low-rated reviews labelled to a written protocol, 95% intervals ±3–4 points) and platform guidelines, not a universal aesthetic standard; the "purple gradient showed up once" finding comes from the author's own study, whose method and code are public in `research/`.
- **Popularity chart:** star-history growth curve (verified direct image link, HTTP 200): https://api.star-history.com/svg?repos=erkamyaman/unslop-anything&type=Date

## Install & usage

```bash
# Fastest start: one line (finds the agents on your machine and installs for each, Node 18+):
npx unslop-anything

# Only some agents / one project for the whole team / any agent that reads SKILL.md:
npx unslop-anything --agent codex,cursor
npx unslop-anything --project
npx unslop-anything --dir path/to/its/skills

# Or with the open skills installer:
npx skills add erkamyaman/unslop-anything

# Or as a plugin (Claude Code / Codex / Hermes):
# /plugin marketplace add erkamyaman/unslop-anything
# /plugin install unslop-anything@unslop-anything
# codex plugin marketplace add erkamyaman/unslop-anything
# codex plugin add unslop-anything@unslop-anything

# Common prompts (all inside your agent):
/unslop-anything review my app          # diagnosis + score out of 24, no edits
/unslop-anything treat checkout         # diagnose, fix, verify, before and after
/unslop-anything style material-you     # treat in a ready-made style, brand kept
/unslop-anything scan src/              # detector only, quick code-only pass
/unslop-anything chart                  # write top tasks and brand rules once
/unslop-anything follow-up home         # re-check and compare with the last visit

# Use the detector on its own (works without an agent):
npx unslop-anything detect src/
npx unslop-anything detect --json ios/ android/   # for agents and CI
npx unslop-anything detect --sarif out.sarif src/ # into GitHub code scanning
npx unslop-anything detect --list-rules           # every rule and its fix

# Gate a PR in CI (GitHub Actions example, verbatim from the README):
# - run: npx unslop-anything detect --sarif unslop.sarif .
# - uses: github/codeql-action/upload-sarif@v4
```

- **Prerequisites:** Claude Code, Codex, Cursor, OpenCode, Gemini CLI or GitHub Copilot; Node 18+ for the installer and the detector.
- **How to use:** install → `review` first to hear the diagnosis and the score out of 24 → approve the treatment direction, then `treat` to fix → `follow-up` to re-check and compare.
- **Note:** it reviews UI and UX, it doesn't fix bugs; performance issues only ever get a Not profiled; a big change starts with a condition report and a five-line treatment direction for you to approve; if the purple gradient is your brand, write it in the chart so it stops being flagged.

## Source & links

- Source repository: https://github.com/erkamyaman/unslop-anything
- Author: Erkam Yaman (erkamyaman, Istanbul, Türkiye; also made rust-anything and safe-anything; contributed to Angular docs and tooling)
- Publisher: solo maintained (the README is clear: nothing to do with Van Gogh beyond the tribute joke; there is no coin or token, and anyone selling one under this name is unaffiliated)
- License: MIT
- Measured references: GitHub repo page https://github.com/erkamyaman/unslop-anything (2026-12-06 00:57 UTC: 3,063 stars, 275 forks, 2 watchers; created 2026-11-09T19:42:33Z; 427 commits; current commit d215579; 9 releases); last-7-day popularity: hotskills.dev weekly rising list (updated 2026-12-06): #1 (NEW), +369.2% / 7 days; star trajectory: ~622 on 2026-11-29 → ~1,427 on 2026-12-01 → 2,300+ on 2026-12-02 → 3,063 measured on 2026-12-06; status: actively maintained (6 major releases in 3 weeks, v1.0 on 11-09 to v3.3 on 11-29, per stringers.io)

## Douyin copy

- 标题：你的 App 一眼像 AI 做的？梵高都看出来了
- 正文：unslop-anything 是个给界面看病的 AI 医生：37 条规则先扫紫渐变、卡片套卡片这些 AI 味，再打分、开方、复查，连 500 万条用户差评都读过才定的规矩。一周涨了 369%，已经 3,063 星，源码在 erkamyaman/unslop-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AI味
- 发布由用户手动操作。

## YouTube copy

- Title: Your App Looks AI-Made — Even Van Gogh Noticed
- Description: unslop-anything is an AI doctor for your UI: 37 rules scan for purple gradients, cards inside cards and emoji icons, then it scores your screens out of 24, fixes them and re-checks. Its rules come from reading 5,008,684 real app reviews. Up 369% this week, 3,063 stars. Source: erkamyaman/unslop-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Design
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2129387219517681969) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-06; star counts and other popularity data are measured on the recommendation date (2026-12-06) and keep growing — check the repository page for live numbers.*
