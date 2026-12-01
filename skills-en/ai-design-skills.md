# Ep. 8 · ai-design-skills (2026-10-31)

**Repository:** https://github.com/elayadesign/ai-design-skills
**Category:** Design & UI
**Date:** 2026-10-31

**Summary:** An Agent Skill dedicated to landing pages: it first pins down the offer, the audience, and the single conversion action, then builds the page under a fixed set of visual rules — so AI-generated landing pages stop being generic "template look + vague copy".

## Why this pick

- **Single-day surge on October 27, onto GitHub Trending**: third-party trending records (Jeacson's daily brief, 2026-10-28) show +**1,395 stars in one day** on October 27, for a total of 9,288 stars at the time; on October 28 it was still on GitHub Trending's daily chart (+681 stars that day, per Medium's 2026-10-28 live record).
- **Still climbing — 12,872 stars and 942 forks as of October 31**: from about 9.1k on October 27 to 12,872 on October 31, a net gain of about 3,700 stars in four days — one of the fastest-rising skills of the past week, matching the "new + hot" priority rule.
- **To be clear**: the repository was created on 2026-07-29 — it was not newly created on October 31. It was picked because of the trending surge on October 27–28, after the author open-sourced it on X on October 24 — not because it was "just released yesterday". By this column's rules, that counts as "rapid heat growth in the last week", not a forced obscure pick.
- **The difference from the previous two design skills, stated plainly**: Ep. 6 Hallmark is "50 theme materials + three-tier gates, checking whether a page has the AI look"; Ep. 7 baoyu-design is "moving the whole Claude Design system into a local agent, able to produce any UI". This issue is narrower and more specialized: landing pages only, and half the work is conversion (first fix one offer, one audience, one action, then write the copy), while the other half pins down type, spacing, radius, and motion as rules — for anyone who "just needs a landing page that can sell, and doesn't want to tune styles one more time".
- **The author's background is checkable**: per thakicloud's 2026-10-24 coverage, author Elaya (@elayadesigns) is a product designer with 8 years of experience who, over the past two months, built all of her own landing pages with Higgsfield, Claude, Cursor, and this self-built skill before open-sourcing it; the repo README also notes that some content is adapted from Leon Lin's taste-skill (MIT).

## What it does

This skill is a single file: `skills/landing-page-design/SKILL.md` (measured at 22,115 bytes, roughly 16–22KB depending on line-ending counting). It is not code and not a component library — it is a "construction spec" for the agent, in two halves: Part A first, then Part B:

**Part A — Strategy & structure: figure out what you're selling before you start drawing**

1. **A1 Requirements intake**: before starting, ask everything at once — what is the single primary action (free trial / book a demo / purchase / waitlist / download), what exactly is the offer, how is conversion measured, who is the target user, what problem is the user solving right now, the top three reasons they would not convert, where the traffic comes from (ads / search / social / email), and what proof material already exists (logos, testimonials, numbers, cases, screenshots, refund terms). If something can't be answered, it doesn't block the work: make a reasonable assumption, state it in one sentence, and keep going.
2. **A2 Page structure (12 sections in fixed order)**: the hero must have — a headline (result + audience), a subheadline, a primary CTA (verb + what you get), one proof signal, and a main visual; the middle — problem-to-solution, 3–5 result-oriented benefits, a 3-step process, social proof; the bottom — 6–12 FAQs, risk reversal (trial / cancel anytime / money-back guarantee), and a closing CTA identical to the one at the top.
3. **A3 Four layout choices, with the reason for picking one**: A classic hero + sections (most common, use when the product is obvious at a glance), B long-form story (use when the market needs educating and doubts need clearing), C minimal conversion page (use for high-intent traffic, downloads / waitlists), D comparison page (use when search terms contain "X vs Y / best", often paired with an SEO page).
4. **A4 Conversion rules**: ad traffic must have the hero headline copy the ad headline, with the promise and visuals consistent; the first screen gets exactly one primary CTA, never a competing CTA; benefits before features; numbers must be specific — the bad example is "Save time and streamline", the good example is "Cut your weekly reporting from 4 hours to 15 minutes"; pick at least one form of risk reversal; objections get treated as a proper section, not a footnote.
5. **A5 Copy formulas**: three headline formulas — "{result} without {pain}", "The {category} for {audience}", "Ship {result} in {time}"; a CTA must be a verb + what you get — "Learn more" and "Submit" are banned, replaced by "Start free trial" and "Book a demo"; each benefit item is "bold benefit + proof or detail".
6. **A6 Build order**: build section by section in the order hero → benefits → process → proof → FAQ → closing CTA, never rebuilding the whole page each round, so diffs are reviewable and changes stay controlled.
7. **A7 SEO / AEO**: campaign pages that only take ads and time-sensitive offers use `noindex`; evergreen offers and pages matching search intent should be indexed, with a title, meta description, internal links, and Q&A-style FAQs (FAQ schema can be added, for AI search to cite).
8. **A8 Common pitfalls**: multiple CTAs on the first screen, a vague value proposition, only a feature list with no results, proof buried at the bottom, mobile layout breaking, no clear next step.

**Part B — Visual system: every value pinned down, the agent is not allowed to invent**

9. **B1 Type**: only Geist, Manrope, Geist Mono, and Poppins; Inter, Roboto, Arial, Open Sans, and Helvetica are banned; italics are banned site-wide, and 900 extra-bold is banned (cap at semibold / bold); one site uses one typeface (Geist Mono may be added separately for code / data); copy must not use hyphens or orphaned words (headings use `text-wrap: balance`, body copy uses `text-wrap: pretty`); every font size must fall on Tailwind's default type scale — off-scale sizes round down to the nearest step; all text must use named styles (Heading 1–6, Title 1–5, Body 1–6, Button-lg/md/sm/Xsm, Caption 1–5), never ad-hoc sizes.
10. **B2 Spacing**: only these 13 steps are allowed: 0 / 2 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96px; primary button padding is fixed at 8px (vertical) × 12px (horizontal).
11. **B3 Radius**: only Tailwind radius values; nested shapes follow "inner radius = outer radius − gap" (applies when the difference is greater than 2), e.g. an outer card of `rounded-2xl` (16px) with 8px inner padding takes `rounded-lg` (8px) for the inner element.
12. **B4 Borders & backgrounds**: card borders are either a full ring or none — single-side borders are banned; backgrounds must not use gradients (solid colors only); dark backgrounds allow only these 6 values: `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`. The only exception is B5: the headline text itself may use a gradient (dark `#FFFFFF → #9B9B9B`, light `#000000 → #666666`) — backgrounds still may not.
13. **B5 Hero**: headline and subheadline max width 680px; line breaks must fall at semantically complete points — never cut a phrase in half.
14. **B6 Icons**: only Phosphor, Solar, and Iconamoon; Material Icons / Material Symbols are banned.
15. **B7 Motion**: only `cubic-bezier(0.22,1,0.36,1)` with `duration-500` (layout movement); color / opacity changes on hover may use `duration-300`, never shorter than 200ms; only `transform` and `opacity` may animate — `top` / `left` / `width` / `height` are banned; the browser's default easing is banned; scroll reveals use `IntersectionObserver` or Framer Motion's `whileInView`, unthrottled scroll listeners are banned; the nav bar is a floating centered frosted-glass strip, the mobile menu is a full-height panel, menu links rise 24px one by one + fade in, 60ms apart, total duration capped at 400ms; `prefers-reduced-motion` must be supported.
16. **B8 Content authenticity**: no placeholder Latin, no "Your headline here"; testimonials and team members must have complete, real names that fit the audience and region, and the same face must not be reused for two people; brand logo names must sound like names that industry would have; real products' prices, guarantees, statistics, customer counts, testimonials, and logos must come from the user or a real source — when missing, use explicit placeholders like `{{price}}` or `{{testimonial}}`, never invent them; in fictional demos the numbers must still look real (prices not round numbers, metrics with decimals or odd tails, dates staggered); filler words like "revolutionize", "supercharge", "cutting edge", "effortless", and "world class" are banned; headlines and buttons use sentence case; system messages must be calm and specific ("Invoice sent to Dana"), errors must state the failure reason and next step ("Upload failed. The file is over 20 MB."), no cutesy copy, no exclamation marks.
17. **B9 All states**: every interactive element must have hover (background change / slight scale), active (`scale(0.98)` or 1px down), focus (a visible focus ring, mandatory), loading (a skeleton screen drawn to the real layout, not a spinner), empty (a guided starting view, not a blank panel), and error (a specific inline error, `window.alert()` banned); no dead links — a button pointing at `#` must either get a real link or be visually greyed out; the current nav item must be marked.
18. **B10 Launch checklist**: privacy policy and terms links in the footer, a branded 404, client-side form validation (email format, required fields), a "skip to content" link for keyboard users, cookie consent when needed, a branded favicon, `<title>` / meta / `og:image` / social share tags, alt text for every meaningful image, semantic HTML (`<nav>` / `<main>` / `<article>` / `<aside>` / `<section>`), a way back on every page, no horizontal overflow at 390px width, button text that doesn't overflow, and the primary action visible on the first screen.
19. **B11 Mandatory slogan reveal section**: every landing page must have a standalone large-type slogan zone in the middle (not directly under the hero), at least two lines, stating a core benefit rather than a generic subheading; type size from Heading 3 to Heading 1; the text starts at roughly 25–35% opacity and transitions word by word to full color as you scroll (in reading order, word by word — not the whole block flipping at once), using the B7 baseline curve, and under `prefers-reduced-motion` it shows the final full color directly.
20. **Output format + self-check list**: before generating, the agent must first output, in order, the page outline, hero copy, 3–5 benefits, the 3-step process, 6–12 FAQs, SEO/AEO suggestions, and the layout choice with reasons, and only then build the page section by section; the end of the file carries a checklist that can be ticked off item by item (strategy / visual / content-and-launch groups), covering all the hard rules above.
21. **Compliance & verifiability**: the repo ships `scripts/validate_skills.py` and `tests/test_validate_skills.py`, which validate each `SKILL.md`'s frontmatter against the Agent Skills spec (name must match the folder name, 1–64 characters, lowercase letters, digits, single hyphens; description required and ≤1024 characters), with a GitHub Actions workflow running them automatically; that means this skill file itself is a "compliant skill", not just a random prompt.

**Limitations (as stated)**: it only handles "building a landing page from scratch" — redesigning an old site goes to the author's separate repo `redesign-skill` (README's own words: because it predates this collection, it stands alone); the rules are very hard (no Inter, no gradient backgrounds, no hyphens, no italics) and when they conflict with your own brand guidelines, SKILL.md states explicitly that "explicit user requirements take priority over rules, and rules take priority over framework defaults", but real cases still need human judgment; the repo has no finished example screenshots of generated pages, no A/B conversion measurements, and no architecture or flow diagram in the README (only a skills.sh badge), so the "conversion lift" part is a methodology promise for now, not measured evidence; it has only 1 skill (`landing-page-design`) — the README says "More on the way", so don't expect a skill collection — and the `design-to-motion` mentioned in some secondhand coverage does not exist in the main branch as measured on 2026-10-31 (only `landing-page-design` exists under the root and under `skills/`), so it is not cited or included in this issue.

## Typical use cases

1. **Ship a launch-ready landing page for a new product overnight**: e.g. a launch page for a productivity tool — first answer the intake (who it sells to, whether the single action is a free trial or booking a demo, what the top three objections are), and the agent produces the hero, benefits, process, proof, FAQ, and closing CTA in the 12-section structure, without agonizing over type sizes and spacing again.
2. **Align an ad landing page with the ad copy**: for traffic from paid channels, the hero headline copies the ad headline, the promise and visuals stay consistent, and the first screen keeps only one primary CTA — avoiding the "the ad says A, the page says B, and there are three buttons" leak.
3. **Translate an existing brand guideline into something executable**: when a team already has font, color, and spacing preferences, fork the repo and change only the "design values" section at the bottom of the file — everything else follows automatically. The README's own words: change that section and the whole skill follows.
4. **Review a landing page instead of rebuilding it**: since the skill's trigger description states it should be consulted when "building, editing, laying out, reviewing, or writing copy", you can also have the agent audit an existing page against B1–B11 one by one and output a violations list (e.g. 6 off-scale type sizes, 2 headings in title case) instead of vaguely saying "it feels a bit AI-made".
5. **A safety net for non-designer indie developers**: even without a design background, you can ship a page with "all the numbers right" — type scale, spacing, radius, motion curves, the 390px mobile check, and the easily missed launch items like 404 / favicon / meta / alt text are all in the checklist to tick off.

## Architecture

The repo README contains **no architecture or flow diagram** (only a skills.sh badge), so no image is attached here; the text architecture below is verified against the actual repository structure:

```
User's one-line request ("Build a landing page for my product")
        │
        ▼
┌─ Trigger layer: SKILL.md frontmatter ─────────────────┐
│  name: landing-page-design                            │
│  A long description states the trigger conditions:    │
│  consult it when building, editing, laying out,       │
│  reviewing, or writing copy — even when the user      │
│  doesn't mention design                               │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Part A: Strategy layer (decide what to say first) ───┐
│  A1 intake → A2 12-section structure → A3 pick one of │
│  4 layouts → A4 conversion rules → A5 copy formulas → │
│  A6 build section by section → A7 SEO/AEO → A8 common │
│  pitfalls                                              │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Part B: Visual system layer (then decide how it looks)┐
│  B1 type / type scale / named styles → B2 13 spacing   │
│  steps → B3 nested radius formula → B4 borders /       │
│  backgrounds → B5 hero → B6 icons → B7 motion curves → │
│  B8 content authenticity → B9 all interaction states → │
│  B10 launch checklist → B11 mandatory slogan reveal   │
│  section (word-by-word scroll reveal)                  │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Output layer: outline first, then code ──────────────┐
│  Page outline → hero copy → benefits → process → FAQ →│
│  SEO suggestions → layout choice and reasons, then     │
│  build the page section by section                     │
└──────────────┬────────────────────────────────────────┘
               ▼
┌─ Self-check layer: end-of-file checklist + repo scripts┐
│  Strategy / visual / content-and-launch groups, ticked │
│  off item by item; scripts/validate_skills.py          │
│  validates frontmatter against the Agent Skills spec,  │
│  with GitHub Actions running it automatically          │
└────────────────────────────────────────────────────────┘
```

The key architectural idea is "**strategy first, numbers second, rules above framework defaults**": first get clear on "who you're selling to, what you're selling, and what you want them to click", then take every visual value from a fixed table instead of inventing it on the spot; explicit user requirements can override rules, and rules can override framework defaults — three priority levels written at the top of the file, so the agent never has to guess. Another idea is "**one file is everything**": no runtime, no build step, no component library — pure Markdown plus one validation script, installable by dropping it into `.claude/skills/` or `.cursor/rules/`, and forkable into your own version by changing only the design-values section at the bottom.

## Install & usage

```bash
# Recommended: install with the skills CLI (needs Node.js; it asks which skill and which agent)
npx skills add elayadesign/ai-design-skills

# Install only this one skill / specific agents / all projects / list only
npx skills add elayadesign/ai-design-skills --skill landing-page-design
npx skills add elayadesign/ai-design-skills -a claude-code -a cursor
npx skills add elayadesign/ai-design-skills -g
npx skills add elayadesign/ai-design-skills --list

# Update later
npx skills update
```

Once installed, the skill lands in Claude Code's `.claude/skills/` or Cursor / Codex's `.agents/skills/`; manual installation also works:

```bash
# Manual install for Claude Code
mkdir -p .claude/skills
git clone https://github.com/elayadesign/ai-design-skills.git /tmp/ai-design-skills
cp -r /tmp/ai-design-skills/skills/landing-page-design .claude/skills/

# Manual install for Cursor (take the single SKILL.md into rules)
mkdir -p .cursor/rules
curl -o .cursor/rules/landing-page-design.md \
  https://raw.githubusercontent.com/elayadesign/ai-design-skills/main/skills/landing-page-design/SKILL.md
```

Usage (once installed, just describe what you want in natural language and the skill triggers automatically from its description; in Codex, the SKILL.md goes into `AGENTS.md`; in Windsurf, `.windsurfrules`; in Cline, `.clinerules`; with no terminal, you can also upload SKILL.md to a Claude.ai Project and say "follow this"):

```
Use the landing-page-design skill to build a one-page site for [my product] aimed at [who it is for]. Ask me the intake questions first.
```

---

*Data verified on 2026-10-31; the star count (12,872), fork count (942), license (MIT), creation date (2026-07-29), skill count (1: landing-page-design), SKILL.md size (22,115 bytes), and install commands and example prompts were all measured live on the repository page / local clone that day; the October 27 single-day +1,395 stars and total of 9,288 are from the third-party trending record (Jeacson daily brief, 2026-10-28), and the October 28 single-day +681 stars are from Medium's 2026-10-28 live record, cited only as popularity context. The README contains no architecture or flow diagram, so no image is attached for this issue; the architecture is described in text; the design-to-motion mentioned in secondhand coverage was verified absent from the main branch that day, as explained in the body, and is not cited.*

---

## Douyin copy

标题：落地页总像模板货？这份规则先钉死它

正文：ai-design-skills 只做一件事：落地页。先问清卖点、受众和唯一转化动作，再用一套写死的字体、间距、圆角规则出页面，禁编数据、禁 AI 味填充词。10 月 27 日单日涨了 1395 star，4 天冲到 12872 star，源码在 elayadesign/ai-design-skills，MIT 开源，免费就能装。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #落地页

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: Your Landing Page Looks Like a Template? Pin It Down First

Description: ai-design-skills does one thing: landing pages. It starts with intake questions on offer, audience, and the one conversion action, then builds the page under strict rules for type, spacing, radius, and motion — no invented data, no AI-flavored filler. It gained 1,395 stars in a single day on October 27 and reached 12,872 stars within four days. Source: elayadesign/ai-design-skills, MIT open source and free to install.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #LandingPage

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-10-31) and keep growing — check the repository page for live numbers.*
