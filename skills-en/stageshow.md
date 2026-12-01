# Ep. 37 · stageshow (2026-11-29)

**Repository:** https://github.com/benjitaylor/skills
**Category:** Design & UI
**Date:** 2026-11-29

**Summary:** X's Head of Design wrote down the hundred small decisions behind his product demo visuals as a skill: it teaches coding agents to make faux UI that looks like a real product — a static image or a looping mini-animation with a cursor — then film their own work to check what looks off.

## Why this pick

- **#1 design skill of the week, top new entry:** Weekly Skill Leaderboard (2026-11-27) design category #1, calling it "the story of the month" — "the person who designs X's actual product wrote down his hundred small decisions so agents can make them too, and the agent *films its own result* to fix what it finds."
- **4,262 stars in a month and still climbing:** measured on the GitHub repo page (2026-11-29 00:57 UTC): **4,262 stars, 267 forks**; created 2026-10-26, 3 commits, 2 releases, current version 1.1.1. Star trajectory: 624 stars on Nov 2 → about 2,237 on Nov 7 → 4.2K on Nov 27; the weekly leaderboard also recorded 19,174 saves in 27 hours.
- **Publisher weight:** author Benji Taylor, Head of Design at X (X / SpaceX); on Oct 31 he wrote a long essay at benji.org/stageshow explaining his approach and trade-offs himself, not under an anonymous account.
- **A new angle:** past design skills (Hallmark, Impeccable, baoyu-design) taught agents to "produce visuals by the rules"; stageshow adds "taste + self-check" — first write down the 5 ways faux UI most often fails, then have the agent film its own output frame by frame and refuse to ship until it passes; this is the first design skill in the series to build "filming to verify" into the skill itself.
- **Independent testing backs it up, not just the README:** reposprites.com's real-machine test on 2026-11-08: installed it fully and ran 10 rounds of film verification, about 1 hour 40 minutes, concluding that the no-skill control group "even the best model overdoes it and details break", while the version with the skill is "closer to what the author would do himself".
- **Install numbers back it up:** skills.sh lists 7.2K combined installs (corpusiq.io, 2026-11-02 stats).

## What it does

stageshow solves this problem: good models can already make product demo visuals without a dedicated skill, but the results are often "sloppy and heavy-handed" (the author's own words) — obviously AI-generated at a glance: every line filled with real words, the whole window shrunk into a card like a pasted screenshot, every element the same weight, colors that do not match the product's character. The author himself spends "far longer than they should" hand-making these visuals, because "a hundred small decisions and every one of them shows" — he wrote those hundred decisions down and turned them into a skill agents can execute.

- **The core idea in one sentence:** "It reads as a real product, simplified to what the viewer needs, framed with intent, and every motion has a cause."
- **Five failure modes, written down before work starts:** too much (every line filled with real words, crammed full — the more detail, the more generated it looks), wireframe (two grey blocks plus a button, shrunk too small to tell which product it is), boxed (the whole window scaled down into a card, like a pasted screenshot), flat (everything the same weight, the same outlined card, nowhere for the eye to land), bland (no matter what style the brief asks for, always a grey window plus a cursor). The fix: a complete structure on a quiet grey background, real words only where the story needs them, placeholder lines elsewhere, whitespace and cropping decided first — "Simplify the words, not the context."
- **Seven-step workflow (most of the quality is decided before any code is written):** ① Medium and place (static or animated, where it sits on the page, what size to design at: a hero with copy about 720×340, a full-width hero 900–1100, a card 400×300, demos no narrower than 320); ② Look (four themes: light / dark / blueprint / glass + accent color / monochrome + fidelity minimal / standard / realistic, mappable directly to the product's own design tokens); ③ Story (3–5 beats + one payoff, 10–16 seconds, every cursor move must be explainable); ④ Start from an example (find the closest golden example, film it first, copy the folder and adapt it to your own product — never start from scratch); ⑤ The screen (real words usually only 3–7, a "word budget" not an element budget); ⑥ Choreograph (the Act API: `a.click()` draws the cursor pressing down, `a.set()` switches scenes, elements stay mounted, entries and exits are animated, loops join end to end); ⑦ Rehearse (set the poster frame first, film the full loop, verify at 390px phone width too, read frame by frame, compare against the closest golden example, and do not ship until `--gate` prints `rehearsal passed`).
- **69 golden examples + 13 real product studies:** golden examples cover static cards (static-card), dark bento (dark-bento), hero demos (hero-demo, five beats, with annotations and a terminal satellite), AI chat (ai-chat: question sent → Thinking → answer streams in), form errors, drag-to-reorder, chart scrubbing, in-table editing, loading skeletons, multi-person collaboration, subscription flow, phone touch, Dynamic Island, message bubbles and more; product studies cover Figma, Linear, Slack, Raycast, Finder, Spotify, Notion, Gmail, Google Calendar, PowerPoint/Excel, Wikipedia, Telegram and iMessage — borrowing the interactions, not other products' identities.
- **A copyable React kit (kit/, 42 component files):** Stage (design size, scaling, playback, cursor), Window / Phone (with LockScreen, Notification), Keyboard, Thread / Bubble / Stamp / Receipt; motion pieces Collapse, Roll, Swap, Count, Connector, Fly, Follow, States, Stream, Popover, Scroll, Camera, Expand; widgets Bar, Text, Row, Card, Avatar, Button, Tabs, Badge, Chip, Toast, Chart and more. React 18+, no third-party animation runtime needed; each piece ships its own CSS — change the look by changing tokens, not geometry.
- **Filming self-checks are half the skill:** `film.mjs` films a demo into one contact sheet and reports quantifiable problems; `jumps.mjs` catches single-frame jumps the contact sheet misses; `layout.mjs` checks whether text and controls fit inside their boxes. The author's own words: agents are getting better at "checking their own work", but usually by reading the code or screenshotting one still frame — neither shows the motion in between, and that is where bugs live (a pill jumping 4px as it enters, one frame fading out entirely). Filming + reading frame by frame is the right way.
- **Comes with a playground:** `npm install && npm run dev` (Node 20.19+), open stageshow.localhost:1355 locally to see all examples, 9 visual styles, and good/bad teaching pairs, with pause, replay, slow motion and frame stepping; switch to 358px phone width and reduced motion to see the static frames.
- **The author's own refinement method is worth learning:** the same prompt goes to two fresh agents — one with the skill, one without — compared side by side; whenever something looks wrong, instead of fixing the output by hand, he writes the flaw into the skill and re-runs from scratch: "I did this a lot."

## Typical use cases

1. **A product demo animation for the homepage hero:** "Make a small looping demo for our homepage hero: someone assigns an issue to a teammate" — the agent follows the seven steps: 3–5 beats, cursor clicks, a loop that joins end to end, and the result is an ordinary React component that drops straight into the page.
2. **Feature card grids:** one card per feature — snooze an email, drag to reschedule, scrub a chart to see daily values; plays on hover, and sits still as a clean image.
3. **Phone product demos:** iPhone lock screen receives a message → tap to open → reply; a fitness card opens full-screen and swipes to archive — the phone is always cropped into the frame, never shown as a whole device.
4. **API docs illustrations:** blueprint-style static illustrations explaining a full webhook journey from server to customer — one failure, one retry, one confirmation.
5. **Launch materials for investors / customers:** dark bento four-panel grids, subscription flows (price flies into the bill, MRR rolls upward), dashboards with zoomed-in peak explanations — no designer hand-drawing frame by frame.

## Architecture

The README contains no embedded architecture diagram (measured 2026-11-29), only one collage of examples; the architecture below is transcribed from that structure, with no fabricated image links.

```
One core idea: reads like a real product, keeps only what the viewer needs, framed with intent, every motion has a cause
        │
        ▼
┌─────────────────────────────────────────────────────────────────┐
│ SKILL.md (149 lines) + 15 references                            │
│  Five failure modes (too much / wireframe / boxed / flat / bland)     │
│  Seven-step workflow: size → style → story → copy a golden example → build the screen → choreograph  │
│  → film rehearsal (--gate verdict: rehearsal passed before shipping)         │
└──────┬──────────────────────┬──────────────────┬────────────────┘
       │ 69 golden examples   │ kit/ 42 components │ scripts/ 12 verification scripts
       │ examples/            │ React 18+, own     │  film.mjs films a contact
       │ hero-demo / ai-chat  │ CSS, no third-party│  sheet + quantified report
       │ / bento / phone…     │ animation runtime  │  jumps.mjs catches one-frame jumps
       │                      │                    │  layout.mjs checks text fits its box
       ▼                      ▼                    ▼
  Playground (Vite, stageshow.localhost:1355)
  All examples + 9 styles + good/bad pairs; pause / slow motion / frame stepping
       │
       ▼
  The result = an ordinary React component (Stage + Window/Phone + Act script)
  a.click() draws the cursor pressing, a.set() switches scenes — hand-drawn illustration, not browser automation
```

- **Two layers:** the first is the "taste layer" (SKILL.md + references + golden examples): write the judgments down first, so quality is decided before code is written; the second is the "execution layer" (kit + playground + filming scripts): components only solve the parts hand-drawing gets wrong (true geometry, frame-by-frame motion, rolling numbers), while the look stays with the product's own tokens.
- **Trust boundary:** filming with `--gate` is the only release gate — a contact sheet that looks smooth is not enough; every line the gate prints is "a flaw a viewer will see", so fix the gate's lines first, then the static images; the poster frame (the one frame anyone sees in a thumbnail or screenshot) must tell the story on its own and must never be a half-changed mid-transition frame.
- **Reproducible:** the author's verification method is A/B comparison — the same prompt, two fresh agents (with skill vs without), changing only the skill and never hand-editing output; the independent test by reposprites (2026-11-08) ran 10 filming rounds the same way and reached the same conclusion.
- **One caution (the author's own reservation):** "It's opinionated, though, and a lot of it is just my taste." — it is Benji Taylor's personal taste, not a neutral standard; the first version usually still needs several rounds of feedback, so do not expect a finished piece in one shot.

## Install & usage

```bash
# Install (one command, into any agent)
npx skills add benjitaylor/skills --skill stageshow
# Works with: Claude Code, Codex, Gemini, Grok Build, etc. (--skill is required; the repo is organized by skill folders)

# Then ask for one small thing: one interaction, one product, one size
# Example: "A small looping demo for our homepage hero: someone assigns an issue to a teammate."

# Local playground (see all examples and good/bad pairs)
cd stageshow && npm install && npm run dev
# macOS / Linux: open http://stageshow.localhost:1355; Windows: open the local address Vite prints

# Film self-check (--gate is the release gate)
npm run typecheck
npm run check:css
node scripts/film.mjs '<your URL>' --select '.your-demo' --gate
node scripts/film.mjs '<your URL>' --select '.your-demo' --width 390 --gate   # Verify at phone width too
node scripts/film.mjs '<your URL>' --select '.your-demo' --states --gate

# Use kit in your own project
# Copy kit/ into your project: import { Stage, Window, type Act } from './kit'
```

- **Prerequisites:** playground needs Node 20.19+; kit needs React 18+ and lucide-react (for Icon); filming needs playwright-core and a locally installed Chrome (or `CHROME_PATH`) — these are not runtime dependencies of the finished demo.
- **Note:** the result is a hand-drawn-illustration-style React component — `a.click()` draws the cursor pressing down, `a.set()` switches scenes; it does not drive real app controls; there is no LICENSE file at the repo root — the MIT license lives inside the stageshow folder; the author is upfront that this is his personal taste and the first version usually takes several rounds of feedback, so do not expect it done in one shot.

## Source & links

- Source repository: https://github.com/benjitaylor/skills
- Official skill: https://github.com/benjitaylor/skills/blob/main/stageshow/SKILL.md
- Author's long essay (approach and trade-offs): https://benji.org/stageshow
- Author / Publisher: Benji Taylor (Head of Design at X)
- License: MIT (the skill folder carries its own license; no unified LICENSE file at the repo root — the README notes "Each skill includes its own licence")
- Measured references: GitHub repo page https://github.com/benjitaylor/skills (2026-11-29 00:57 UTC: 4,262 stars, 267 forks; created 2026-10-26T06:08:56Z; 3 commits; 2 releases; version 1.1.1); weekly leaderboard: Weekly Skill Leaderboard 2026-11-27 (design #1, 4.2K stars, 19,174 saves in 27 hours); star trajectory: 624 stars on 2026-11-02, about 2,237 on 2026-11-07; install count: skills.sh 7.2K combined installs (2026-11-02); independent test: reposprites.com (2026-11-08: 10 rounds of film verification, about 1 hour 40 minutes)

## Douyin copy

- 标题：X 设计总监的品味，agent 也能学？
- 正文：stageshow 是 X 设计总监 Benji Taylor 开源的技能：教 coding agent 做出像真产品一样的假 UI——官网 hero 动画、功能卡片、手机演示，还会自己拍片检查哪里穿帮。一个月 4,262 星，源码在 benjitaylor/skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #设计
- 发布由用户手动操作。

## YouTube copy

- Title: X's Head of Design Taught Agents His Taste
- Description: stageshow is the skill X's Head of Design Benji Taylor open-sourced: it teaches coding agents to build faux product UI that looks like the real thing — homepage heroes, feature cards, phone demos — then films the result to catch what looks off. 4,262 stars in a month. Source: benjitaylor/skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Design
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2126849950755557843) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-29) and keep growing — check the repository page for live numbers.*
