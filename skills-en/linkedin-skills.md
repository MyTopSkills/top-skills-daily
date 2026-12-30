# Ep. 67 · LinkedIn Skills (2026-12-29)

**Repository:** https://github.com/sergebulaev/linkedin-skills
**Category:** Other
**Date:** 2026-12-29

**Summary:** 12 AI skills run your LinkedIn — posts, comments, AI-tell removal and a weekly plan, grounded in an interview-built story bank and gated by your approval; about 2,150 stars gained in a week, now at 8,937.

**Publisher:** Serge Bulaev / Creative Content Crafts
**License:** MIT

## Why this pick

- **Rising fast:** measured on the GitHub repo page 2026-12-29: **8,937 stars**, 1,201 forks, created 2026-04-14; upstar records about **+2,150 stars in the last week** (+891 on Dec 27, +520 on Dec 28), #3 on the Agent skills chart on Dec 27 (upstar, 2026-12-28).
- **An older repo surging:** built in April with 80 releases, latest v1.1.33 in late December; it hit GitHub Trending over the Christmas lull and roughly doubled its pace within a week (stringers.io, 2026-12-27: #10 on the all-languages daily chart on Dec 26).
- **Real machinery:** not one page of prompts — an interview-built Story Bank, 20 hook formulas, pre-publish audit, AI-tell removal, and rules learned from your edits (rubric), with draft-first approval before anything posts.
- **No hot X discussion:** mentions on X topped out around 30 likes with no big post pushing it (stringers.io); this episode uses the README's official examples, honestly recorded.

## What it does

Install into Claude Code or Codex and just ask in plain words; the right skill activates. The 12 skills:

- **Post Writer:** 20 proven 2026 hook formulas, 2–3 openings on different angles to pick from; marks `[MY TAKE]` where your opinion is missing instead of inventing one, keeps quotes word for word; voice-memo-to-post and pair-writing modes.
- **Comment Drafter / Reply Handler:** draft a comment from a post URL; sweep a whole thread, filter low-value comments, batch-draft replies, handling LinkedIn's 2-level thread flattening.
- **Post Audit + Humanizer:** check drafts against 2026 algorithm rules and AI-detection patterns; strip AI tells with a multi-detector spread tester — the README states plainly it does not promise to beat detectors.
- **Hook Extractor:** reverse-engineer a viral post's hook formula into a fill-in template.
- **Content Planner:** a 7-day plan with daily topics, formats, hooks, posting times and comment targets; a founders edition (Conviction / Building in public / The math / Proof).
- **Profile Optimizer:** rewrite headline, About, Featured and Experience for conversion.
- **Engagement Monitor:** track comment threads for author replies in the 6–24h window; group likers/commenters by ICP fit.
- **Employee Advocacy:** a 14-day team launch plan, cadence, brand governance and ROI tracking.
- **Repurposer:** turn a tweet, video or blog post into a native LinkedIn post — re-hooked, expanded to the 900–1,300 char sweet spot, links moved to the first comment.
- **Interviewer:** interviews you into a Story Bank (roles, receipts with real numbers, turning points, positions you would defend) that every other skill reads.

Core loop: interview → Story Bank → draft in your voice (gaps flagged, never invented) → humanize + audit → **you approve, then it posts** (draft-only copy-paste by default) → learn rules from your edits (rubric entries only on your explicit yes). Optional layers: Apify for reading LinkedIn data, Publora for auto-posting, Pixfaro for illustrations — each needs its own account/key; draft mode works without them.

**Honest limits:** nothing auto-posts by default; humanizing does not guarantee beating detectors; the Claude plugin route needs a paid Claude plan with code execution; optional read/publish/image layers involve third-party services (each with a free tier).

## Use cases

1. **Founder-led pipeline:** founder angles plus a 7-day plan aimed at the next investor, hire or design partner.
2. **Job seekers:** optimize the profile and post steadily so recruiters find you.
3. **B2B sales:** comment on prospects' posts and group engagers into a lead pool.
4. **Creators:** repurpose tweets, videos and blogs into native LinkedIn posts.
5. **Teams:** employee advocacy with one cadence and brand governance.

## Architecture

No standalone architecture diagram in the README; the text flow (read from the repo):

```
Interview → Story Bank (real stories/numbers/takes, local linkedin-memory/)
→ 12 skills draft in your voice (gaps marked [MY TAKE], never invented)
→ Humanizer + Post Audit
→ You approve → copy-paste draft (default) or Publora publish (optional)
→ Learn rubric rules from your edits (only on your yes)
```

Repo layout (read on GitHub):

```
skills/          the 12 skills (one SKILL.md each)
.claude/skills/  Claude Code mirror (symlinks)
references/      voice rules, hook formulas, founder angles
lib/ scripts/    Python tools (URL parsing, Apify/Publora/Pixfaro clients, selftest)
evals/ tests/    evals and tests
```

## Install / usage

- Any agent (Claude Code / Codex / Cursor): `npx skills add sergebulaev/linkedin-skills`
- Claude Code: `/plugin marketplace add sergebulaev/linkedin-skills` → `/plugin install linkedin-skills@linkedin-skills`
- Codex CLI: `codex plugin marketplace add sergebulaev/linkedin-skills` → `codex plugin add linkedin-skills@linkedin-skills`
- Then just ask: "Write me a LinkedIn post about why AI agencies are replacing traditional ones" or "Create a 7-day LinkedIn content plan. I'm a B2B SaaS founder."

## Heat data sources

- GitHub repo page measured 2026-12-29: sergebulaev/linkedin-skills, 8,937 stars, 1,201 forks, MIT, created 2026-04-14, README read in full.
- Growth: upstar 2026-12-28, about +2,150 stars in a week, +891 on Dec 27, +520 on Dec 28, #3 Agent skills; stringers.io 2026-12-27, #10 GitHub all-languages daily chart on Dec 26.
- X: no hot original post (mentions topped ~30 likes, stringers.io); official examples used, honestly recorded.

## Douyin copy
- 标题：12个技能替你运营领英
- 正文：LinkedIn Skills 是个运营领英的 AI Skill 包：12 个技能写帖、写评论、去 AI 味、排一周计划，先访谈存你的真实故事，发布前必须你点头。一周涨约 2,150 星，总星数 8,937。源码在 sergebulaev/linkedin-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #领英运营

## YouTube copy
- Title: 12 AI Skills Run Your LinkedIn — 2,150 Stars in a Week
- Description: LinkedIn Skills packs 12 Claude Code and Codex skills that draft posts, comments and replies in your voice, strip AI tells, and wait for your approval before publishing. It gained about 2,150 stars in a week to reach 8,937. Source: sergebulaev/linkedin-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #LinkedIn

## Video & publishing

- Douyin: posted manually by the author
- YouTube: https://www.youtube.com/watch?v=UGnb9gG2p6s (video file not distributed with this repo)

*From the 2026-12-29 daily report; star counts measured on the recommendation date (2026-12-29) and will keep growing — see the repo page for live numbers. Ep. 67, 67 consecutive days since 2026-10-24.*
