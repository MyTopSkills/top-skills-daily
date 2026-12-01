# Ep. 9 · unslop (2026-11-01)

**Repository:** https://github.com/heydamir/unslop
**Category:** Design & UI
**Date:** 2026-11-01

**Summary:** An Agent Skill dedicated to "de-slopping": instead of building a page from scratch, it first audits an interface already vibe-coded, finds every AI tell, then revises it pass by pass along designer redlines until the screen looks human-designed — and belongs only to this product.

## Why this pick

- **Created three days ago and surging**: the repository was created on **2026-10-29**, and live check on 2026-11-01 shows **3,494 stars and 172 forks** (as shown on the GitHub repository page that day).
- **Its single-day growth is among the steepest for skills this month**: the third-party flash report Early Signal (2026-10-30) records about **+3,196 stars in one day**, for a total of 3,212 at the time; Trendar's 2026-11-01 fast-growth chart still ranks it #2, with an estimated daily gain of about **2,225 stars**. From 0 to 3,494 in two days — matching the "new + hot" priority rule.
- **The difference from the previous three design skills, stated plainly**: Ep. 6 Hallmark is "check for the AI look before building a page" (50 themes + three-tier gates); Ep. 7 baoyu-design is "move a whole design system into the agent, able to produce any UI"; Ep. 8 ai-design-skills is "landing pages only, a full construction spec from offer to conversion". This issue works the other way around: **the page already exists and already looks AI-made — that's when it steps in** — audit first, set a direction, then nine passes of redline revisions; and it has a hard rule: when the page is already good, it says so directly, offering just two or three small suggestions, and never changes things for the sake of changing them.
- **The author's background is checkable**: author Damir Sokolovsky is a designer who previously serialized an "Unslopping" series on X (the README links to the original post x.com/heydamir/status/2115063463063998736); this skill turns that hand-drawn redline process into rules an agent can execute.

## What it does

This skill is essentially one file: `skills/unslop/SKILL.md` (measured at 31,327 bytes), plus 5 reference documents, 2 scripts, and 2 example screens. It is not a component library and not a runtime — it is a "redline workflow" for the agent, run in four steps:

**Step 1 — Look at the screen before touching anything (all three inputs accepted)**

- If there is code: find the file that renders the screen, run it if possible, and take a screenshot first — judge it by "what a person actually sees", not just by the code.
- If there is only a live link and no code: use the repo's bundled `scripts/snapshot.mjs <url> unslop/original.html` to save the page as a local copy before editing (add `--dark` / `--light` to match the theme), and save a screenshot of the live original for comparison.
- If there is only a screenshot: rebuild a static HTML page from the screenshot first, then treat it as the original draft.
- At most 3 render checks per round; after editing, you must re-render and re-check against the audit checklist.

**Step 2 — Audit: name every item on the "slop signs" checklist**

The reference document `references/signs.md` splits AI tells into 6 groups, each written as "sign → fix", e.g.: purple-to-blue gradient backgrounds / buttons / nav → switch to neutral surfaces + one accent color used only where it means something; headings at 800/900 extra-bold → drop to 400–500 and separate levels by size; emoji as icons (🏠 📥 🚀 💰) → replace with a single set of line icons or remove them outright; arbitrary values like `mt-[13px]` → snap to the 4px grid; greeting headlines like `Welcome back, Damir! 👋`, exclamation marks, hype words like `supercharge / seamless / unlock`, and unverifiable claims like "Loved by 10,000+ teams" → make them specific if verifiable, delete them if not.

**Step 3 — Set the direction, and stop to get a human's confirmation first**

Before changing anything, write a 5-line direction, all derived from the product itself, never copied from trends: Product (one sentence saying who it serves and what it does), Character (2–3 specific words, e.g. calm, exact, a little warm; "clean / modern / sleek / minimal / premium" are banned — they fit anywhere), World (the place or material the product naturally belongs to, e.g. a notes app belongs near paper and ink, a monitoring tool near instruments and the night shift), Highlight moment (1–2 places worth a strong color, e.g. a well-rendered physical card, a chart whose colors each mean something), Signature detail (one small thing that belongs only to this product, e.g. a live status dot for a monitoring tool, keyboard keycaps for a developer tool). Show the audit + direction to the user and wait for a nod before editing — a wrong direction means redoing everything afterward; only skip the wait when the user has already said "just do it".

**Step 4 — Nine passes of revisions, in a fixed order, no skipping**

1. **Spacing**: everything lands on the 4px grid; rows of the same kind share the same height and gaps; gaps inside a group are smaller than gaps between groups; nav rows 32–36 high, row gaps 2–4.
2. **Color**: one neutral scale tinted with the product's world color + three text tones (primary / secondary / weak) + a single accent color used only at key moments; dashboard-type backgrounds must stay neutral, with color carried by content (charts, highlight moments); gradients, glows, colored shadows, and color blocks are all removed (except small light/dark transitions within one neutral color); accent color paired with text must reach a 4.5:1 contrast ratio.
3. **Icons**: all emoji icons are replaced with one set of line icons (use the project's existing set if it has one, otherwise lucide), uniformly 16 or 18px at 1.5 line width, icon boxes the same width, fixed 8 or 10 spacing from the text.
4. **Copy**: headlines must be rewritten in plain language saying "what this product does for whom"; delete exclamation marks, greeting headlines, and hype words; changes must cite a reference (`+12% vs last month`, not `+12%!!`); short labels get no periods; placeholder data must look real (`[X]` and `123,456` are banned).
5. **Type**: one interface typeface + at most one partner (monospace for numbers, a display face for headings); weights only 400 / 500, with 600 only as a rare emphasis; sentence case; small text uses no negative tracking and no italic emphasis; numbers use tabular figures in one consistent format throughout.
6. **Layout**: don't change the section order; dashboards keep realistic application proportions (sidebar 240–280, content max width about 1440–1600); the strongest landing-page hero is "one scene image + the headline pressed into whitespace + the product view rising from the bottom" — without a scene image, use an asymmetric left/right split; the first screen gets exactly one primary action and at most one secondary action.
7. **Details**: nested radius formula (inner radius = outer radius − gap, no less than 4; controls 8–10, cards 12–16, panels 14–20); counts and metadata become quiet monospace small text or keyboard keycaps; charts get one largest main chart, the rest as lists/tables; stat cards hold only "label + big number + change with a reference" — no mini sparklines or count bars.
8. **Visuals**: all decorative filler (light spots, nebulae, floating squares, holographic brains) is removed; a landing-page hero needs one "real thing" (a scene from the product's world, or a product preview built in code + one highlight moment) — never a placeholder image; when an image needs generating, fal / Replicate / OpenAI images / Higgsfield can be used, but the prompt must be shown to the user first and agreed to (paid generation is asked about every time).
9. **Motion**: remove meaningless looping motion (`animate-pulse`, `animate-ping`, breathing glows, parallax); keep only explanatory motion (hover color change, slight press shrink, menu fade-and-rise by a few pixels); animate only a few properties such as `transform` and `opacity`, under one easing curve; at most one entrance animation on the first screen.

**Closing — a checklist + an optional "transformation video"**

The end of the file carries a checklist to tick off item by item (direction, spacing, color, icons, copy, type, radius, motion, template check — the last one is the soul-searching question: "swap the product name for another company's — does this screen still hold up? If it does, the direction wasn't pushed hard enough"). It also ships a "story video" trick: use `scripts/story.mjs` to film the same screen "cleaning itself up" as a square short video under 10 seconds — each step changes only CSS values, letting spacing open up, purple fade away, and corners soften, with redlines marking the problems first and then turning white; the animation at the top of the README is an example of this (repo file `references/refs/story-dashboard-frames.webp`).

**Limitations (as stated)**: it only handles "fixing one existing screen" — it doesn't do naming, branding, or building a whole site from scratch; generating hero scene images needs a separate paid image service (and every generation needs the user's nod); the README has no architecture or flow diagram (only a story animation at the top), so this issue's architecture is text only, with no image attached; it has only 1 skill; CC BY 4.0 means commercial use is fine, but adaptations and redistribution must credit the author and link back to the repo — stricter than MIT, know this before using it.

## Typical use cases

1. **Turn a vibe-coded dashboard into something human**: e.g. a backend homepage with purple gradients, emoji icons, and arbitrary spacing — run `/unslop this dashboard`, get an audit list first (how many gradients, how many emoji, how many off-grid gaps), then revise in the nine-pass order, and re-check against the checklist at the end.
2. **Give a landing-page hero a "real face"**: when the hero is currently a glow blob + "Welcome back 👋" + three identical feature cards, have it restructure to "scene image + headline pressed into whitespace + product view rising from the bottom", with copy rewritten to say what the product actually does for whom.
3. **A pre-launch quality check without changing anything**: when the screen is already good, it says so directly and offers just two or three micro-adjustments with exact numbers (e.g. change one `mt-[13px]` to 12 or 16), instead of redoing the whole thing to look busy.
4. **When all you have is a competitor's link or a client's screenshot**: use `snapshot.mjs` to save the live page, or rebuild static HTML from the screenshot, then hand the revised code to whoever actually owns the site — SKILL.md explicitly requires the report to state that "what is delivered is revised code, not a live deploy".
5. **Produce a "transformation" demo video on the side**: after the fix, use the story trick to film the "purple gradient → clean screen" process as a 10-second square video, with redline annotations and scrolling spacing numbers — good for posting on X / Moments to show the work itself.

## Architecture

The repo README contains **no architecture or flow diagram** (only a story animation at the top), so no image is attached here; the text architecture below is verified against the actual repository structure:

```
User's one-liner (/unslop this dashboard / a link / a screenshot)
        │
        ▼
┌─ Input layer: see the real screen first ────────────┐
│  Have code → read the files directly + browser       │
│  screenshot                                          │
│  Link only → scripts/snapshot.mjs saves a local copy │
│  Screenshot only → rebuild a static HTML as the draft│
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Audit layer: references/signs.md ───────────────────┐
│  The 6-group signs table names each item: surface /  │
│  color, type, icons, spacing, copy, components —     │
│  each with its location and fix                      │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Direction layer: stop first, wait for a human nod ──┐
│  Product → Character → World → Highlight moment →    │
│  Signature detail                                    │
│  (all derived from the product; code may only be     │
│  changed after the user confirms)                    │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Nine-pass revision layer: fixed order ──────────────┐
│  Spacing → Color → Icons → Copy → Type → Layout →    │
│  Details → Visuals → Motion (finish a whole pass     │
│  across the screen before moving to the next)        │
│  Values from references/tokens.md (4px grid, neutral │
│  scale, type scale, radius formula, motion curve)    │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Check layer: end-of-file checklist ─────────────────┐
│  Tick off item by item; at most 3 render re-checks;  │
│  template check: swap in another product name — does │
│  it still hold up? If yes, the direction wasn't      │
│  pushed hard enough                                  │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ Delivery layer: revised code + report ──────────────┐
│  The report states the direction, what each pass     │
│  changed, and the image prompts;                     │
│  optional: scripts/story.mjs produces a 10-second    │
│  square transformation video                         │
│  (CSS value interpolation + redline annotations +    │
│  scrolling spacing numbers)                          │
└──────────────────────────────────────────────────────┘
```

The key architectural idea is "**diagnose first, characterize second, and only then act**": the audit checklist decides what to change, the five-line direction decides what to change it into, and the nine-pass order decides what to change first — spacing goes first because once spacing changes, the whole screen's feel changes; copy comes before type and layout because headline length decides type size and placement; visuals and motion come last because they must sit on "a screen that already holds up". Another idea is "**restraint is design**": color, motion, and highlight moments are each allowed exactly once, and everything else stays quiet — richness goes to the content, not the chrome.

## Install & usage

```bash
# Claude Code: copy the skill into the skills directory (global or single-project)
git clone https://github.com/heydamir/unslop
mkdir -p ~/.claude/skills && cp -r unslop/skills/unslop ~/.claude/skills/
# Single project: cp -r unslop/skills/unslop .claude/skills/

# Codex: have it install directly from the repo, or copy by hand
# $skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop
mkdir -p ~/.agents/skills && cp -r unslop/skills/unslop ~/.agents/skills/

# To snapshot a live site / film a story video, first install Playwright + ffmpeg in the project
npm install -D playwright
npx playwright install chromium
```

Usage (Claude Code uses `/unslop`, Codex uses `$unslop`; describing it directly without a slash also triggers it automatically):

```
/unslop this dashboard
/unslop the hero of https://example.com
/unslop my landing page and make the story video so I can post it
```

The repo ships two vibe-coded example screens you can practice on directly: `examples/dashboard.html` and `examples/hero.html`.

---

*Data verified on 2026-11-01; the star count (3,494), fork count (172), creation date (2026-10-29), license (CC BY 4.0), SKILL.md size (31,327 bytes), and install commands and example prompts were all measured live on the repository page / local clone that day; the single-day +3,196 stars and total of 3,212 are from Early Signal's 2026-10-30 record, and Trendar's 2026-11-01 fast-growth chart #2 ranking and estimated daily gain of ~2,225 are third-party chart estimates, cited only as popularity context. The README contains no architecture or flow diagram, so no image is attached for this issue; the architecture is described in text.*

*Follow-up note (live check completed on the morning of 2026-11-01): the author's original X post x.com/heydamir/status/2115063463063998736 was verified visible in a live browser (not logged in, no interaction): author Damir Sokolovsky (@heydamir, verified account), posted 2026-10-27 20:50, "Unslopping a vibecoded dashboard" with a dashboard design video; at the time it showed 1,836,092 views (1.8M), 368 comments, 652 reposts, 16,159 likes (16K), and 15,349 bookmarks (15K). That post is the original "Unslopping" series post linked from the README and further evidence for this issue's popularity; because the local network could not load x.com pages, the video segment still used only the repository's own recordings, not footage from that post.*

---

## Douyin copy

标题：做好的页面一眼 AI 味？先洗掉它再发

正文：unslop 不从零做页面，专治已经做好的屏：先按征兆表审计，再定五行的方向，最后按顺序改九遍，屏不错时它会直说没问题。3 天涨到 3494 star，源码在 heydamir/unslop，CC BY 4.0，商用要署名。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #去AI味

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: Your Page Screams AI? Unslop It in 9 Passes

Description: unslop doesn't build pages from scratch — it fixes screens that already look AI-made. It audits against a signs checklist, sets a five-line direction from your product, then applies nine passes in order — and says plainly when a screen is already good. 3,494 stars in 3 days. Source: heydamir/unslop, CC BY 4.0 (commercial use OK with credit).

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #UIDesign

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-01) and keep growing — check the repository page for live numbers.*
