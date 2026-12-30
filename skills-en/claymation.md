# Ep. 68 · claymation (2026-12-30)

**Repository:** https://github.com/fournarin/claymation
**Category:** Other
**Date:** 2026-12-30

**Summary:** One sentence and AI sculpts a clay stop-motion film in code — no 3D models, no video AI, edits move only what you change; 19 days old and roughly 40x in two days to 1,876 stars.

**Publisher:** Started by fournarin, built with the community (README: "built by 36 people")
**License:** MIT

## Why this pick

- **Brand new and exploding:** created 2026-12-11, just 19 days ago. It had only 46 stars on Dec 24; after the official three.js X account shared the demo on Dec 28, the Hacker News post "Claymation with Three.js" hit #1 on the front page (695 points / 116 comments on the morning of Dec 29), and the repo page measured **1,876 stars / 113 forks** on the morning of Dec 30 — roughly 40x in two days. Fastest percentage growth of the week on Skill Leaderboard (46 → 1,611 stars, Dec 22–29).
- **A new category:** none of the previous 67 episodes covered clay stop-motion; it is highly visual, and the homepage lets you doodle a living clay creature in the browser with no install.
- **X discussion, honestly recorded:** the official three.js account shared it on X on Dec 28 (322 likes / 21,000 views, per Stringers); the real breakout was Hacker News. No direct link to the X post was obtained, so this episode uses official examples (frog on a lily pad, HELLO clay letters) with no X screen recording and no invented links.
- **Latest release:** v1.7.0 on Dec 29, still pushing on Dec 30 — iterating fast.

## What it does

Install the skill into Claude Code, Codex or Cursor, describe a scene in one sentence, and the agent sculpts a clay scene in three.js code and renders a stop-motion video:

- **Sculpted in code:** signed-distance shapes fused together, then bumps and thumbprints pressed in, waxy surfaces, paper backdrop, warm light and a macro lens for the handmade clay feel; surfaces crawl slightly every frame to mimic hand-made stop-motion.
- **12 poses a second:** classic stop-motion rhythm, loops with matching first/last poses and no jump frames.
- **Self-review:** the agent looks at its own rendered stills and fixes what looks wrong (official tests: 3–21 minutes per scene, all test runs public, failures included).
- **The output is code, not video:** change one parameter and only that part moves; it runs live and interactive on a web page, embed around 240 KB including three.js.
- **No-install browser play:** doodle a few strokes on the homepage and they inflate into a clay creature that opens its eyes and grows limbs; add 18 stickers (hats, glasses, beards), drop it by a clay pond, island or clay letters, save a clip or share link; works on phones, nothing uploaded.
- **Full export:** MP4 / WebP / GIF / stills (up to 4K) / GLB (into Blender, with stop-motion keyframes) / OBJ.
- **Four bundled scenes plus a game:** clay breakfast, hot-air balloon and floating island cottage, frog leaping onto a lily pad, HELLO clay letters with a bouncing heart, each with its original prompt; plus a complete mini game, Pad Hop. Community work includes Clay Loot, all 101 Loot items remade in clay with candlelit clips.

**Honest limits:** the README says hands and faces are hard; crowds, real faces and city fly-throughs still belong to video models; complex scenes take seconds for the first sculpt. Needs Node 22.20+, ffmpeg for video.

## Use cases

1. **Product launch loops:** one sentence for a clay-style product loop; change copy or color and only that moves.
2. **Web hero sections:** code running live on the page, interactive, lighter than a video file.
3. **Holiday greetings and title letters:** HELLO-style clay letters, any word in clay for an opener.
4. **Social clips:** frog-on-a-lily-pad mini scenes exported as GIF/MP4, ready to post.
5. **3D pipeline handoff:** export GLB into Blender with stop-motion keyframes intact.

## Architecture

The README has no architecture diagram image (it has demo images and a three-stage "clay feel" comparison: smooth shapes → bumps and thumbprints → waxy surface, lighting and lens). Text flow, read from the repo:

```
One sentence → agent writes a three.js scene per SKILL.md
→ renders stills and self-corrects (~0.5s per frame on M1 Max, README figure)
→ 12 poses/sec stop-motion (surfaces crawling slightly)
→ export MP4/GIF/GLB or play live on the web
```

Repo layout (release notes + directory):

```
skills/claymation/SKILL.md  workflow, clay-feel rules, render-and-fix checklist
claykit.js                  SDF sculpting, waxy material, thumbprints, lighting presets
claypost.js                 tilt-shift macro lens, vignette, grain
claystage.js                shared stage for browser and headless rendering
claytext.js                 clay letters / logos
clayexport.js               GLB/OBJ export
scripts/render.mjs          headless rendering (--still/--mp4/--webp/--gif/--glb)
evals/ gallery/ site/       public evals (failures included) / community work / homepage doodle board
```

## Install / usage

- Skill install (Claude Code / Codex / Cursor): `npx skills add fournarin/claymation` (Node 22.20+, ffmpeg for video; upgrade with `npx skills update`)
- Example prompt (official): "A clay cat asleep on a windowsill while rain runs down the glass, as a 6 second loop."
- Without an agent: `npm install claymation three@0.162.0`; a scene is a JS module (meta + build + update, update called 12 times a second); render with `npx claymation bunny.js --mp4`.
- Try it free: the homepage linked from the README, fournarin.github.io — doodle a clay creature in the browser.

## Heat data sources

- GitHub repo page measured on the morning of 2026-12-30: fournarin/claymation 1,876 stars, 113 forks, MIT, created 2026-12-11, README read in full.
- Growth: Skill Leaderboard records 46 → 1,611 stars in the week Dec 22–29, fastest percentage growth; Stringers records 46 stars on Dec 24, the official three.js X share on Dec 28 (322 likes / 21,000 views) and #1 on Hacker News; HN snapshot 695 points / 116 comments (morning of Dec 29, AI Frontier Post).
- X discussion: an official share (moderate heat), breakout on Hacker News; no direct post link obtained, official examples used, honestly recorded.

## Douyin copy
- 标题：一句话捏出黏土动画
- 正文：claymation 是个黏土定格动画 AI Skill：说一句话，AI 用代码捏出黏土场景、每秒摆 12 个姿势拍成片，不用 3D 模型、不用视频 AI，改一处只动一处。建仓 19 天、两天涨约 40 倍到 1,876 星。源码在 fournarin/claymation。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #定格动画 #黏土动画

## YouTube copy
- Title: One Sentence Makes a Clay Stop-Motion Film — 40x in Two Days
- Description: claymation is an agent skill that sculpts clay stop-motion scenes in three.js code — no 3D models, no video AI, twelve poses a second, and edits move only what you change. It grew roughly fortyfold in two days to 1,876 stars. Source: fournarin/claymation.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #StopMotion

## Video & publishing

- Douyin: posted manually by the author
- YouTube: https://www.youtube.com/watch?v=t_5RpmIoGg0 (English video file not distributed with the repo)

*This page comes from the 2026-12-30 daily report; stars and heat data were measured on the recommendation day (2026-12-30) and keep growing — check the repo page for live numbers. Episode 68, 68 straight days since 2026-10-24.*
