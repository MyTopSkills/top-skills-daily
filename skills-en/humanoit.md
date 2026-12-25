# Ep. 62 · Humanoit (2026-12-24)

**Repository:** https://github.com/azakhary/humanoit
**Category:** Design & UI
**Date:** 2026-12-24

**Summary:** No Unreal install needed — one browser tab sculpts a whole person. Humanoit is an open-source 3D character editor for body and face sculpting, strand-based hair grooming, garment design and animation, with 12 agent skills and a local MCP bridge so an AI assistant can fit characters inside the editor.

**Publisher:** Avetis Zakharyan (azakhary, solo developer)
**License:** MIT (code and docs; character models, textures and other third-party assets carry their own terms — check LICENSES.md before sharing or exporting)

## Why this pick

- **Brand new and red hot:** GitHub API measured 2026-12-24: the repo was created 2026-12-15 and reached **7,234 stars** and 1,064 forks in 9 days. It ranks **No. 1 on HotSkills.dev's rising-this-week chart** (updated 2026-12-23, read 2026-12-24) at **+579.5% in 7 days**, ahead of Ep. 61 Cinetic (+391.7%) and Ep. 55 Popost (+236.1%).
- **It blew up on X first:** the author's Dec 16 open-source demo post (76-second real footage) and Dec 18 v1.1 post reached **875,680 views, 7,148 likes and 5,711 bookmarks** by Dec 20 (EPTA stats); v1.2 shipped Dec 20 with a wizard workflow built for AI agents.
- **Not a gimmick:** in the README's framing, three pro workflows in one tab — MetaHuman Creator's body/face controls, Ornatrix's strand grooming, Marvelous Designer's pattern-based clothing. "One character. One project. One editor."

## What it does

Humanoit is an open-source 3D character editor (Three.js) running in desktop Chrome / Edge, online at humanoit.dev or locally:

- **Sculpt body and face:** Body → Params for proportions, Face → Sculpt markers for nose/chin, Expression → Smile to check the result; the eyes follow your cursor (README hero animation).
- **Groom hair:** strand-level tools — pick a hairstyle, tint a lock with the Strands Tint brush, trim individual bundles.
- **Make clothes:** add pieces from the Clothing library, edit 2D pattern panels, sew them together and simulate drape; change proportions and re-check the fit without moving files between apps.
- **Animate:** play Idle and other clips from Animation → Library, pause and "Keep this frame" to keep posing; hand poses and measurement tools included.
- **12 agent skills:** `skills/` holds humanoit-wizard (coordinator), body, face, hair, clothing, anime, fitting, feet, hands, smoothing, stylization and tripo SKILL.md files teaching agents to fit editable bodies, faces, hairstyles and garments from references, photos or measurements.
- **MCP into the editor:** the local Companion bundles an MCP server; once paired, an AI assistant can inspect outfits, dye garments and run the wizard fitting flow within permissions you approve — every garment, shoe and accessory waits for your own Approve / Reject, and control can be revoked any time.
- **Full export:** editable `.humanoit` project, rigged GLB, animation-rig GLB, OBJ surface model, measurements CSV, viewport PNG.

## Use cases

1. **Indie game characters:** export a rigged GLB / animation rig straight into your engine, without installing Unreal to learn MetaHuman.
2. **3D short-video leads:** one editable recurring character — swap outfits, hairstyles and poses by editing the project, not regenerating every episode.
3. **Fit from a photo or character sheet:** give the wizard references and a brief; the agent fits body, head, hair and clothes in parallel while you approve piece by piece.
4. **Anime-style characters:** Explore Templates → Anime, apply body and face separately, fit a drawing set, switch renderers.
5. **Garment prototyping:** draw patterns, sew panels, watch the drape, re-check fit after proportion changes before committing to samples.

## Architecture

The repo's `docs/browser-and-mcp.md` carries an official mermaid diagram; the essentials:

```
Static HTTPS site -> browser editor (Three.js)
Editor <-> project folder (.humanoit projects, your chosen location)
Editor <-> Companion (local native tools: cloth sim, solvers, voice models)
Editor <-> MCP server (paired loopback WebSocket)
MCP server <-> local AI client (MCP over stdio)
Companion -> external services (Google / Tripo, explicit AI requests only)
```

- **Authority stays in the editor:** after pairing, the MCP bridge asks the authenticated tab for its tool catalog and JSON schemas; the tab validates inputs/outputs and enforces control, capture and project permissions. No feature code runs from the catalog.
- **Local-first:** project files and character data stay on your machine; first use downloads about 83 MB of character data; native tools such as cloth simulation run through Companion.
- **Skill pack:** the 12 SKILL.md files under `skills/` are decoupled from the editor; the wizard guide also ships as a `humanoit://wizard` MCP resource, available offline.

## Install / usage

- Try online: open https://humanoit.dev/ in desktop Chrome / Edge and choose New Project (Petite template).
- Run locally (Node.js 22.12+): `npm ci` → `npm run setup:local` (choose where character files live, confirm publisher terms) → `npm run dev`, then open localhost:5848 and choose New Project.
- Connect an AI assistant: with Companion running, go to Settings → Integrations → AI assistant (MCP), check Allow editor control, click Enable MCP, and paste the Copy instructions pairing line into a trusted local MCP assistant; or Open wizard, drop reference images, write a brief, and hand Copy LLM instructions to the assistant.
- Note: code is MIT, but character models, skeletons and textures have their own terms (LICENSES.md) — check before commercial use or sharing exports; optional Nano Banana / Tripo high-fidelity steps cost external API credits and the editor says so before enabling.

## Heat sources

- GitHub API measured 2026-12-24: azakhary/humanoit 7,234 stars, 1,064 forks, MIT, created 2026-12-15, last pushed 2026-12-23, homepage humanoit.dev.
- HotSkills.dev rising chart (hotskillsdev/awesome-agent-skills, updated 2026-12-23, read 2026-12-24): No. 1 rising this week, +579.5% in 7 days, ~7k stars at chart time.
- EPTA stats for @azakhary's Dec 18 Humanoit 1.1 post (as of 2026-12-20): 875,680 views, 7,148 likes, 355 reposts, 5,711 bookmarks.
- GitHub README, docs/browser-and-mcp.md and skills/*/SKILL.md read 2026-12-24: three workflows, export table, local run commands, the 12 skills, MCP pairing/approval flow, license notes.

## Douyin copy
- 标题：不用装 Unreal，也能捏 3D 人
- 正文：Humanoit 是开源 3D 角色编辑器：一个浏览器标签页里雕身体脸型、梳头发、做衣服、摆动画，还带 12 个 agent skills 和 MCP，AI 助手能进编辑器帮你拟合。12 月 15 日建仓，9 天 7,234 星、本周上升榜第 1。源码在 azakhary/humanoit。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #3D建模
- 发布由用户手动操作。

## YouTube copy
- Title: Sculpt 3D People in a Browser Tab: 7,234 Stars in 9 Days
- Description: Humanoit is an open-source 3D character editor in your browser: sculpt body and face, groom hair strands, pattern and sew clothes, animate — plus 12 agent skills and a local MCP bridge so your AI assistant can fit characters with your approval. 7,234 stars in 9 days, No.1 on the HotSkills rising chart. Source: azakhary/humanoit.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #3D

## Video & publishing

- X: https://x.com/ITopSkills/status/2135905131099258890
- Douyin: published manually by the author
- YouTube: https://www.youtube.com/watch?v=g4ob2MGmIf0 (video files are not distributed with this repo)

*From the 2026-12-24 daily report; star counts measured on the recommendation day (2026-12-24) and keep growing — see the repo for live numbers. Ep. 62, 62 straight days since Ep. 1 on 2026-10-24.*
