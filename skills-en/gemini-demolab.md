# Ep. 64 · Gemini DemoLab (2026-12-26)

**Repository:** https://github.com/google-gemini/demolab
**Category:** Official Collections & Specials
**Date:** 2026-12-26

**Summary:** Four AI skills built and tested by Google's own Gemini team — deep research, frontend design, parallax story sites and research visuals — installable into Claude Code, Codex or Cursor with one command; #2 on GitHub Trending yesterday.

**Publisher:** google-gemini (the Google Gemini team; the README notes this is not an officially supported Google product)
**License:** Apache-2.0

## Why this pick

- **Trending #2 yesterday, 10k stars today:** measured on the GitHub repo page 2026-12-26: **10,198 stars**, 637 forks; #2 on GitHub's daily trending chart on 2026-12-25 (about +560 stars that day, third-party trending records), after topping the JavaScript daily list on 12-24 (+550).
- **Built by the model team itself:** in the README's words, "skills built and tested by the Gemini team" — the skills, prompts and scripts behind Gemini model demos, open-sourced.
- **Blind-test numbers:** deep-research was preferred in over 90% of hundreds of blind evaluations; gemini-frontend-design was preferred 67% of the time over no skill and 75% against popular third-party frontend skills (the team's own evaluations; sample and judging method not published).
- **It blew up on X first:** Philipp Schmid (@_philschmid) of Google DeepMind posted deep-research on X on 2026-11-27 — 277,042 views, 2,794 likes and 3,209 bookmarks when checked on 11-29; research-visuals followed on X on 12-23, and the repo hit trending the next day. This episode's video uses the official case data, not an X recording.

## What it does

Four skills, installable one by one or as a full plugin:

- **deep-research:** splits a complex question into 3–5 non-overlapping sub-questions, spawns parallel subagents that search and verify primary sources (not search snippets), then synthesizes a cited report with a two-sentence summary and conflicts called out. Simple lookups are answered directly or with at most two subagents.
- **gemini-frontend-design:** designs and builds polished websites and web apps from a brief — opening-screen format, layout, color, typography, custom imagery, copy and motion — aimed squarely at the generic template look of AI-built sites.
- **nano-banana-parallax:** scroll-driven 4K multi-plane 2.5D parallax storytelling sites using Gemini Nano Banana 3's native transparency, a Node.js + sharp RGBA pipeline, and Playwright pixel-contrast QA (layout consistency, unobstructed subjects, WCAG contrast). Needs your own Gemini API key, billed per generated image.
- **research-visuals:** deep-research's companion — turns verified evidence into subtractive charts, diagrams, hardware cutaways, editorial or science illustrations and maps (HTML/SVG + Nano Banana 3), keeping tables native. Paired with deep-research it won 78 of 80 directed comparisons (97.5%) in a 40-topic blind evaluation.

Core idea: skills are a lightweight, open format loaded only when a task needs them, so guidance does not bloat every prompt — and each skill ships with the team's blind-evaluation numbers, not just a claim that it works.

## Use cases

1. **Industry or competitor research:** hand deep-research one question; subagents check primary sources in parallel and return a cited report with conflicts flagged.
2. **A product site or landing page:** gemini-frontend-design works from your brief — hero, palette, type and motion — instead of the usual purple-gradient template.
3. **A brand story page:** nano-banana-parallax builds a scroll-driven parallax narrative, with layers generated and contrast-checked automatically.
4. **An illustrated research report:** deep-research verifies, research-visuals charts it, without image generation corrupting the numbers.
5. **One standard for the team:** install all four into Claude Code, Codex or Cursor so everyone's agent researches and designs the same way.

## Architecture

```
skills/deep-research/           deep research (SKILL.md workflow)
skills/gemini-frontend-design/  frontend design
skills/nano-banana-parallax/    parallax story sites (Node.js + sharp scripts, Playwright QA)
skills/research-visuals/        research visuals
.claude-plugin/ .codex-plugin/ .cursor-plugin/ .agents/plugins/  per-agent plugin manifests
plugin.json                     DemoLab plugin metadata
```

Workflow: the agent matches a skill to the task and loads only that SKILL.md; deep-research splits the question across subagents verifying primary sources; research-visuals routes each piece of evidence to the tool least likely to corrupt it; design skills start from the brief and end with automated QA. The README carries no architecture diagram, so none is attached.

## Install / usage

- One skill (recommended): `npx skills add google-gemini/demolab --skill deep-research` (swap the name for the other three; `--list` to browse)
- Claude Code, full pack: `/plugin marketplace add google-gemini/demolab` then `/plugin install demolab@demolab`
- Codex: `codex plugin marketplace add https://github.com/google-gemini/demolab` then `codex plugin add demolab@demolab`
- Cursor: `/add-plugin google-gemini/demolab`; Antigravity: `agy plugin install https://github.com/google-gemini/demolab`
- Note: nano-banana-parallax needs your own Gemini API key and bills per image; deep-research needs parallel subagents and search tools to work in full; the README states this is not an officially supported Google product.

## Sources

- GitHub repo page measured 2026-12-26: google-gemini/demolab, 10,198 stars, 637 forks, Apache-2.0, created 2026-10-20; full README read (four skills, blind-test numbers, install steps, disclaimer).
- Trending records: #2 on GitHub daily trending 2026-12-25 (about +560 stars that day); #1 on the JavaScript daily list 12-24 (+550, HotRepo snapshot).
- X discussion: @_philschmid posted deep-research on 2026-11-27 (277,042 views / 2,794 likes / 3,209 bookmarks when checked 11-29) and research-visuals on 2026-12-23. This episode's video uses official case data, not an X recording.

## 抖音文案
- 标题：谷歌团队的4个技能开源了
- 正文：Gemini DemoLab 是谷歌 Gemini 团队亲手做、亲手测的 4 个 AI Skill：深度研究盲测九成以上被选中，前端设计 67% 赢裸奔版。昨天 GitHub 热榜第 2，今天 10,198 星。源码在 google-gemini/demolab。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Gemini
- 发布由用户手动操作。

## YouTube 文案
- Title: Google's Own 4 AI Skills, Open-Sourced — 10,198 Stars
- Description: Gemini DemoLab is four agent skills built and tested by Google's Gemini team: deep-research (preferred in over 90% of blind tests), frontend design (67% over no skill), parallax story sites and research visuals. #2 on GitHub Trending yesterday. Source: google-gemini/demolab.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Gemini

## Video & publishing

- Douyin: published manually by the author
- YouTube: https://www.youtube.com/watch?v=5VLgWq1PhVw (video files are not distributed with this repo)

*From the 2026-12-26 daily report; stars measured on the recommendation date (2026-12-26) and will keep growing — check the repo for live numbers. Ep. 64, 64 straight days since 2026-10-24.*
