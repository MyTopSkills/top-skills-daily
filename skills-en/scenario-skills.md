# Ep. 13 · Scenario Skills (2026-11-05)

**Repository:** https://github.com/scenario-labs/skills
**Category:** Design & UI
**Date:** 2026-11-05

**Summary:** A skill library that teaches 70+ AI agents to produce "ready to ship" images, video, audio, 3D, and game assets with the Scenario MCP: it picks the right model for you, quotes the price before you spend, and keeps one character and one brand consistent across the whole set.

## Why this pick

- **A fresh face the community just dug up this week**: a dedicated English article on 2026-11-04 (by zendot) introduced the library, titled "Scenario Skills: Let Coding Agents Produce Shippable Game Assets Directly"; the same day it appeared in an agent-skills ranking's new listings.
- **Stars climbing fast**: the 2026-11-04 article recorded 2,091 stars; on 2026-11-05 the repo page already showed **2,438 stars and 247 forks** — about 350 new stars in a day, a slope worth noting for a vertical skill library created in August.
- **A change of lane**: Episode 12 was code slimming, Episode 11 was pixel effects, Episode 10 was memory compression — this one switches to the "generative content production" lane, covering images, video, audio, 3D, and game assets, with no overlap with earlier episodes; and it is not only for programmers — people making short videos, games, or branded content can use it too.
- **Data sources and dates**: star count, fork count, creation date (2026-08-12), commit count (298), release count (27), and license were all measured live on the GitHub repo page on 2026-11-05; the 2,091 stars come from the zendot article on 2026-11-04; the 70+ agent coverage is from the repo README.

## What it does

Scenario Skills is not a model or a new piece of software — it is a skill pack written in the open Agent Skills format: each skill is one `SKILL.md` filled with the process knowledge for a generation task — which model to pick, how to fill in the parameters, what the pitfalls are, how much it costs, and how long it takes. Only once an agent reads it does it know how to turn "one sentence of a request" into "a finished deliverable".

**1. Core generation loop: quote first, then spend**

All Scenario skills share one main flow, spelled out in the base `scenario` skill in six steps: discover (find available models) → schema (assemble parameters to the model's requirements) → run (submit the generation) → wait (wait for the result) → display (show it) → download (download it). The key step comes before run: a dry-run quote — you are told what this job costs before you run it, so if it's too expensive you switch to a cheaper plan first, instead of regretting it when the bill arrives.

**2. Picking a model is done for you by the skill**

The repo lists deep skills per model family: images — GPT Image, Gemini (Nano Banana), Seedream, Reve, Ideogram, Grok Imagine, Luma; video — Veo, Seedance, Kling, Vidu, Wan, Runway, MiniMax, Gemini Omni; audio — ElevenLabs, MiniMax Music, ACE-Step; 3D — Meshy, Rodin, Sparc3D. Each family skill spells out that model's "member selection, parameter dialect, price tiers, and exclusive traps" — for example, one model changes resolution when you switch tiers, another model only lets you pick one of two audio options. If you don't know how to choose a model, just follow the skill.

**3. Consistency: one character, one brand, the whole set stays in shape**

This is the biggest difference from "generate a picture on a whim": `scenario-consistency` locks the character, product, and style with "baseline + incremental prompts", reference images, and control images; `scenario-identity-library` turns characters and props into a reusable "identity library" — first an interview settles the brief, then a Grid Maker comparison table is produced, and the whole set is reused batch after batch; `scenario-model-training` can even train a dedicated model on your own art style, character, or product. For series content and brand visuals, the worst fear is that every image looks different — this skill set is the cure.

**4. Quality gate and iteration: the job isn't done when generation finishes**

`scenario-quality-gate` gives each image a pass / warn / fail verdict, re-reads saved results for free, prices the job with a dry-run first, and feeds feedback into the next round; `scenario-refine-loop` first sets a scoring standard, then batches review comments, makes only the cheapest targeted fix each time, and caps the number of rounds so "one more revision" can't burn money forever; `scenario-model-comparison` puts several candidate models on the same brief to compete: same input, a cost matrix first, then a comparison of real cost and latency, and finally a comparison table.

**5. Expert teams: they drive the professional software already on your machine**

At the bottom of the repo is another kind of skill — "expert tools": ZBrush, Blender, Maya, Unreal, Unity, Godot, and Roblox Studio, seven families, each one "1 lead + a team of specialists". For example, the Blender family has 15 specialists (sculpting, topology, UV baking, hair, rigging, animation, lighting and rendering, export…), driving your locally installed Blender 5.2 through a local MCP bridge or Python; the Unity family's flows were all tested on Unity 6.3, and the Godot family's on Godot 4.7. In other words, the agent doesn't just "generate an image" — it can work inside your real production tools.

**6. Social and finished pieces: from assets to postable content**

`scenario-ugc` makes UGC-style creator videos (talking-head, demo, faceless narration), `scenario-fan-cam` drops the person from a photo into a sports broadcast frame to make a fan-cam, `scenario-reel-recast` has your character re-perform a trending reel (same moves, same camera, same music — only the outfit and the room change), and `scenario-kinetic-music-video` makes 9:16 lyric motion videos; `scenario-formats` takes one finished master and derives the full set of versions for each platform's specs (aspect ratio, safe zones).

**Honest limitations**: generation runs through Scenario's hosted MCP service, not a purely local deployment — you need a Scenario account (OAuth or API key), and generation is billed in Scenario Creative Units, with free quota and prices as listed on the official site; the expert-tool families require the matching DCC software or engine installed on your machine; the ZBrush family's README notes that "the bridge has been tested end to end, but full testing of each skill is still in progress"; the README has no traditional architecture diagram (only badges at the top), so this episode has no image and the architecture is explained in words below.

## Typical use cases

1. **Indie games / small teams making assets**: ask the agent in one sentence for 4 style-matched, transparent-background RPG potion icons (the README's official example), then have it produce a sprite walk cycle, props, textures, and a skybox — the whole set in one style.
2. **Short video and branded content, produced in bulk**: one product ad goes from brief, storyboard, shot grammar, fidelity gate, and budget in a single pass; one master automatically derives every platform size; a trending reel gets re-performed by your own character.
3. **Series visuals, without every image warping**: build a character identity library first, and every image and video after that reuses the same face, the same outfit, the same art style.
4. **Music videos / podcasts / audio content**: turn a song into a beat-synced MV or lyric motion video; video music, sound effects, voiceover, and subtitles (burned-in or SRT) are done in one line.
5. **3D and engine pipelines**: turn a concept sketch into a 3D prop, preview it, then export a GLB; or let the agent build scenes, tune lighting, and export FBX directly in Blender / Unity / Godot, without writing engine scripts by hand.

## Architecture

The repo README has **no architecture diagram in the traditional sense** (the top has only skills.sh, release, CI, and license badges; since no verifiable direct image link was available, this episode has no image — the architecture is explained in words below):

```
Your one-sentence request (plain words)
        │
        ▼
┌─ Skill layer: hundreds of SKILL.md files ───────────┐
│  Grouped by task: getting started / finding         │
│  direction / images / game art & 3D / video & audio │
│  / social / consistency & model training / QA &     │
│  organization / format derivation / workflows /     │
│  troubleshooting / team management                  │
│  Plus deep skills per model family (GPT Image, Veo, │
│  Seedance, Kling, ElevenLabs, Meshy…)               │
└──────────────┬──────────────────────────────────────┘
               ▼
┌─ Agent layer: 70+ kinds of agents ─────────────────┐
│  Claude Code, Cursor, Codex, Copilot, and more,     │
│  installing skills via the skills CLI               │
│  (npx skills add), loading SKILL.md on demand in    │
│  the open Agent Skills format                       │
└──────────────┬──────────────────────────────────────┘
               ▼
┌─ Connection layer: Scenario MCP server ────────────┐
│  https://mcp.scenario.com/mcp (OAuth or API key     │
│  login); core generation loop: discover → schema →  │
│  run → wait → display → download; dry-run quote     │
│  before run                                         │
└──────────────┬──────────────────────────────────────┘
               ▼
┌─ Generation layer: Scenario-hosted model fleet ─────┐
│  Image / video / audio / 3D model families + custom │
│  trained models; consistency locked by baseline +   │
│  incremental prompts, reference images, control     │
│  images, and identity libraries                     │
└──────────────┬──────────────────────────────────────┘
               ▼
┌─ QA & iteration layer ─────────────────────────────┐
│  Quality Gate (pass/warn/fail) → Refine Loop (set   │
│  the standard → batch reviews → cheapest fix →      │
│  round cap) → Model Comparison (same brief, compete)│
└──────────────┬──────────────────────────────────────┘
               ▼
┌─ Delivery layer: two paths ────────────────────────┐
│  A. Deliver the finished piece: formats derives the │
│     full platform-specific set from one master      │
│  B. Expert tools: local MCP bridge / Python drives  │
│     Blender, Maya, ZBrush, Unreal, Unity, Godot,   │
│     Roblox Studio on your machine and exports       │
└─────────────────────────────────────────────────────┘
```

The key idea is "**the skill is the know-how**": anyone can call a model — the hard part is knowing each model's parameter dialect, price traps, and QA standards. This skill set writes the Scenario team's production experience into processes an agent can execute directly, and the expensive step (generation) only happens after the cheap decisions (which model, what it costs, what the QA standard is) are already made.

## Install & usage

```bash
# 1. Connect Scenario MCP first (OAuth login, or an API key)
claude mcp add --transport http scenario https://mcp.scenario.com/mcp

# 2. Install the skills (pick by topic from the menu, or install all Scenario skills at once)
npx skills add scenario-labs/skills

# 3. Install just one skill
npx skills add scenario-labs/skills --skill scenario-image

# 4. Pin to a reviewed release: pin a release commit
npx skills@1.7.4 add scenario-labs/skills#<commit> --skill <name>

# Update: npx skills update
```

Once installed and connected to the MCP, just ask the agent in plain words (README's official example prompts):

```
Generate four style-matched potion icons with transparent backgrounds for my RPG inventory
Make a seamless brick texture, then upscale it to 2048 without breaking the tiling
Turn this concept sketch into a 3D prop and let me preview it before I export the GLB
```

---

*Data verified on 2026-11-05: stars (2,438), forks (247), creation date (2026-08-12), commit count (298), release count (27), and license (MIT) were all measured live on the GitHub repo page that day; the 2,091 stars on 2026-11-04 come from the zendot article; the 70+ agent coverage, core generation loop (discover, schema, run, wait, display, download), expert-tool families (ZBrush, Blender, Maya, Unreal, Unity, Godot, Roblox Studio), and example prompts are all from the repo README as of that day; the README has no traditional architecture diagram, so this episode has no image and the architecture is explained in words.*

---

## Douyin copy

标题：AI 出图总翻车？这个技能先报价、再出图

正文：Scenario Skills 教 70 多种 AI agent 用 Scenario 出图、视频、音频和 3D：先报价再花钱、角色品牌锁得住、生成完先验货。11 月 5 日实测 2,438 星，源码在 scenario-labs/skills，MIT 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AI生图 #游戏美术

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube copy

Title: AI Art Keeps Missing the Brief? This Skill Prices First, Then Delivers

Description: Scenario Skills teaches 70+ AI agents to produce images, video, audio, and 3D through Scenario's MCP: priced before you spend, characters locked on-brand, and quality-gated before delivery. Verified Nov 5, 2026: 2,438 stars. Source: scenario-labs/skills, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #AIGeneration #GameArt

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-05) and keep growing — check the repository page for live numbers.*
