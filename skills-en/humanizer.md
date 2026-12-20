# Ep. 56 · Humanizer (2026-12-18)

**Repository:** https://github.com/blader/humanizer
**Category:** Other
**Date:** 2026-12-18

**Summary:** AI voice, washed off — Humanizer rewrites AI-sounding English drafts so they sound like you wrote them: it checks 26 AI writing patterns and can match your voice from two or three of your own texts.

## Why this pick

- **Hot:** measured on GitHub (2026-12-18): **81,852 stars, 6,508 forks**. whatstrending.ai snapshots show **+2,667 stars in one week** (2026-12-10 → 12-17, about 381/day, 81,492 stars at the time) — the #3 gainer that week, behind only mattpocock/skills and archify.
- **New:** **v5.0.0 shipped on 2026-12-13** (a new default rewrite format); the repo was created 2026-01-18 and is still updating fast.
- **A universal pain point:** AI drafts are recognizable on sight — "not X, but Y", "game-changer", "Great question!" Humanizer turns Wikipedia's Signs of AI writing into an executable editing checklist for Claude Code, Codex and Cursor.

## What it does

The problem: AI-written English is correct but doesn't sound human — formulaic sentence shapes, sales voice, filler connectors. Humanizer first asks who is reading, edits against 26 patterns, then reads the result back against the original before returning it.

- **26 AI writing patterns (six groups):** staging instead of stating (Not X but Y, dramatic fragments, sayings that sound deep), rhythm by rule (forced triads, dashes as the universal connector, passive voice hiding the subject), inflation and borrowed authority (delve / pivotal and other AI-favorite words, "Experts say"), formatting by rule (bold as decoration, 🚀 headings), chatbot residue ("Great question!", "I hope this helps"), and writing for the wrong reader (re-explaining what the reader knows). Drawn from Wikipedia's Signs of AI writing and real edits.
- **Match your voice:** give it two or three paragraphs of your own writing (same genre works best) and it follows your rhythm, punctuation and word choice; the draft supplies the story, the sample sets the voice. In the README wedding-notice example, three different samples produce three completely different tones for the same message.
- **Four ways to ask:** just the rewrite (`Humanize this:`), rewrite plus a short explanation, feedback only (`Review this for AI writing patterns. Don't rewrite it.`), or a file edit (`Humanize the prose in docs/launch-post.md.` — preserving code, data, metadata and link targets, and reporting how much it covered). Clients with skill shortcuts can call `/humanizer`.
- **Boundaries (important):** it edits **English prose only**, for human readers, and **does not aim to bypass AI detectors** — the README notes detectors still flagged most output in a community blind comparison (AI judges preferred the Humanizer rewrite 16 of 16, but all judges came from one model family). It can add a specific fact absent from your draft, so check new details before publishing; for a strict copyedit, ask it to use only the facts you supplied.

## Use cases

1. **Product launch copy:** the README's real example — "🚀 We're thrilled to unveil Undo Send! It's not just a 10-second safety net. It's a game-changer…" becomes "I kept sending emails that said "see attached" with nothing attached, so I built Undo Send. It gives you 10 seconds to take an email back."
2. **Support and refund emails:** "An erroneous duplicate charge was refunded today…" becomes "I'm sorry we charged you twice. We refunded the extra charge today, but it may take three business days to show up."
3. **Delayed-order notices:** the README's full example — three paragraphs of support boilerplate become two plain sentences, keeping the apology, cause, new date and refund path.
4. **Docs and release notes:** "Exporting a 2 GB file now takes 11 minutes, down from 14." — numbers only for release notes, life details only where the reader wants them.
5. **Personal notices:** the wedding-moved-indoors text, rewritten in your voice from your own samples instead of venue-speak.

## Architecture

The README has no standalone architecture image; here it is from the repo text.

```
Your English draft + one line of context (who reads it / voice sample)
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Editing layer (SKILL.md: 26 patterns + exceptions)           │
│ Decide the reader → check six pattern groups → read back     │
│ Sample sets rhythm/punctuation/words; draft supplies facts   │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Delivery layer                                               │
│ Rewrite / rewrite + notes / feedback only / file edit        │
│ File edits preserve code, data, metadata, link targets       │
└──────────────────────────────────────────────────────────────┘
```

- **Core mechanism:** not synonym-swapping — "signs of AI writing" are split into 26 checkable editing rules, each with Before/After examples and exceptions; it decides what the reader needs before deciding what to cut.
- **Sources:** Wikipedia's Signs of AI writing (WikiProject AI Cleanup) plus two empirical studies (El Attar et al.; Rallapalli et al., eight genres, eleven models).

## Install

```bash
npx skills add blader/humanizer
```

- Claude Code: `/plugin marketplace add blader/humanizer`, then `/plugin install humanizer@humanizer` (needs Claude Code 2.1.142+).
- Codex / Cursor: `npx skills add blader/humanizer --global --agent codex` (or `cursor`); `--agent '*'` installs for every supported agent (Gemini CLI, Copilot, Windsurf included).
- No install: copy the SKILL.md prompt into your chat and paste your draft underneath; Claude.ai / Claude Desktop can upload the repo ZIP as a skill in Settings.

## Source and links

- Repository: https://github.com/blader/humanizer
- Author: blader (Siqi Chen)
- License: MIT
- Measured: GitHub repo (2026-12-18: 81,852 stars, 6,508 forks, created 2026-01-18; v5.0.0 commit 2026-12-13); whatstrending.ai (updated 2026-12-17: +2,667 stars from 2026-12-10 to 12-17, #3 weekly gainer).

## Douyin copy
- 标题：AI腔，一键洗掉？
- 正文：Humanizer 专改英文稿的 AI 腔：26 种套路全查，还能喂你的旧文匹配语气，改完像你自己写的。一周涨 2,667 星，现 81,852 星，12 月 13 日刚发 v5.0。源码在 blader/humanizer。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #英文写作
- 发布由用户手动操作。

## YouTube copy
- Title: AI Voice? Wash It Off
- Description: Humanizer by blader rewrites AI-sounding English into prose that sounds like you: it checks 26 AI writing patterns from Wikipedia's Signs of AI writing, matches your voice from 2-3 of your own texts, and edits for the reader on the other end. +2,667 stars in a week, 81,852 stars, v5.0 shipped Dec 13. Source: blader/humanizer.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #WritingTools

## Video and posts

- X: see the Chinese page for this episode's post
- Douyin: posted manually by the author (video files are not distributed with this repo)
- YouTube: https://www.youtube.com/watch?v=kJoVGXlJqaM

*From the daily recommendation report of 2026-12-18; star counts were measured on the recommendation date (2026-12-18) and keep growing — check the repository for live numbers.*
