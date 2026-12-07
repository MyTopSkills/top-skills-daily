# Ep. 42 · instagram-agent-skill (2026-12-04)

**Repository:** https://github.com/Jakeschincariol/instagram-agent-skill
**Category:** Other
**Date:** 2026-12-04

**Summary:** Thirteen Claude skills that run an Instagram account: score Reel hooks against 26 formulas, preview the 125 characters the feed actually shows, and humanize every draft before you post — all running locally, free and open source, no signup.

## Why this pick

- **+20.2% in the last 7 days, up to #6 in Research:** hotskills.dev's Research category (updated 2026-12-03, ranked by measured star velocity) lists it at #6, up 23 places: ★ 11.5k (+20.2% / 7 days).
- **11,765 stars, 1,829 forks:** measured on the GitHub repo page (2026-12-04 00:56 UTC): **11,765 stars, 1,829 forks, 104 watchers**; created 2026-09-13, only 2 commits — the whole thing shipped in one go.
- **6,655 stars gained in December:** the GitHub December trending list (git-trending-rank, updated 2026-12-02) shows +6,655 stars this month, one of the fastest-growing skill repos of the month.
- **Not "post for you" — "check before you post":** it deliberately stays away from auto-posting (that violates Instagram's Terms and gets accounts blocked) and puts the work before publishing instead: score the hook, preview the caption window, de-slop the draft — each backed by a runnable local tool and measured data.
- **A README honest enough to be rare:** the author tested his own hook scorer on 74 real hooks and admits it "catches bad hooks but can't pick winners" (AUC 0.56 — about a coin flip), and writes up the detection logic that failed and the bug he fixed. A repo that doesn't oversell itself is worth recommending.

## What it does

instagram-agent-skill solves this problem: content an AI writes for Instagram reads like AI at a glance — it opens with "Hey guys", it's full of em dashes, and the caption gives itself away in the first 125 characters, so shooting it is a waste. It splits the whole daily work of an Instagram account into 13 skills, one command each, plus 5 Python tools that actually run on your machine.

- **The core idea in one sentence:** "These skills write. You post."
- **`/ig-reel` writes Reels:** one idea becomes one Reel: the 26 hook formulas produce 3 candidates each, `hookscore.py` scores them on five checks, weak hooks get cut before the script, on-screen text and timed beat sheet are written; `beats.py` estimates how long each line takes to say and flags a hook running past three seconds, a beat long enough for the viewer to leave, and an ending with no loop back to the first line.
- **`/ig-viral` finds what's working:** it goes into rival accounts and finds the Reels that are actually working, ranking them by "multiple over each account's own median" (not absolute views), names the hook formula each one uses, and writes the swipe file; read-only, no scraping — you drive your own browser at human speed, no password, never logged in as you.
- **`/ig-caption` writes captions:** it first draws the ~125-character window the feed actually shows before the "... more" tap, then lints: length, whether the first line gets cut mid-thought, whether the hook is concrete, hashtag count, one call to action, search terms covered; it enforces Instagram's hashtag cap since 18 December 2025 — five per post, not thirty.
- **`/ig-human` removes the AI smell:** the core skill, and the reason the rest are usable. `humanize.py` makes three cleaning passes: it strips 18 classes of invisible characters (zero-width spaces, joiners and the like — an AI fingerprint that survives copy-paste), turns em dashes into commas and curly quotes into straight ones, and swaps 154 stock phrases for plain English; `detect.py` scores the result on five checks (BURSTINESS / SPECIFICITY / SLOP DENSITY / FINGERPRINT / VOICE) and gives a HUMAN SCORE.
- **`/ig-profile` scores your profile:** a 12-part rubric, 100 points max, scores your profile and rewrites it in fix-first order.
- **`/ig-carousel` / `/ig-story` / `/ig-plan`:** the cover that earns the swipe and 1080×1350 slide copy for carousels; the daily story sequence, which sticker does which job, and the DM funnel that starts with them moving first; the week's plan — what to post, which format, when, and the 10 accounts to engage with.
- **`/ig-comment` / `/ig-reply` / `/ig-dm`:** comments on other people's posts in nine types, picked by what the post actually is — never "🔥🔥🔥"; replies under your own post sorted into keyword / lead / substance / question / support / noise, then written in that order; keyword delivery in DMs, the first message, the collab pitch, and two follow-ups. Two.
- **`/ig-repurpose` / `/ig-audit`:** one video, podcast or newsletter becomes a week of reels and carousels that each stand alone; a post-mortem on what you already posted, ranked by outlier multiple and judged per reach, not views.
- **The voice file is the foundation:** after installing, spend ten minutes on `templates/voice.md` (or send Claude three of your own reels and say "write my voice.md from these") — all thirteen skills read it, because Reels have to be said out loud, and if the voice is wrong nothing else matters.
- **Agent access surface:** one-click install from the Claude Code plugin marketplace (`/plugin marketplace add Jakeschincariol/instagram-agent-skill`, then `/plugin install instagram-agent`); or copy `skills/ig-*` into `~/.claude/skills/`; with no Claude Code at all, paste any single `SKILL.md` at the top of a chat and it runs as a mode (you lose the five Python tools, which is most of the point of `/ig-reel` and `/ig-human`).
- **The red lines, stated up front:** no auto-posting, no automated commenting, following or DMing (browser automation and third-party tools violate Instagram's Terms of Use and get accounts action-blocked); nothing fabricated — if a draft needs a number you haven't given, it comes back with `{{your number}}` in it and a flag, every time.

## Typical use cases

1. **Score the Reel script before you shoot:** one idea, three hooks, hookscore cuts the weak ones (a greeting opener scores weak on the spot), beats.py lays out a timed beat sheet, then you shoot.
2. **Steal the method, not the content, from viral rivals:** `/ig-viral` finds the real outliers by multiple over the account median, names the hook formula, and writes it into your swipe file.
3. **Check the 125-character window first:** before posting, see the first 125 characters the feed actually shows — a cut-off first line, a vague hook, more than 5 hashtags, and the linter catches it all in one pass.
4. **Humanize the draft before you post:** run `humanize.py` + `detect.py` first — invisible characters and stock phrases out, HUMAN SCORE passing, then post.
5. **Plan the whole week in one go:** `/ig-plan` sets what to post, in which format, at what time, plus 10 accounts to engage with; `/ig-audit` reviews the week by multiple, finding what actually worked.

## Architecture

The README contains no standalone architecture diagram file; the architecture below is transcribed from the README's own "13 skills + 5 local tools + 1 voice file" three-layer structure, with no fabricated image links. The case cards use the real measured data from the README's "What I actually measured" section.

```
You (the poster — the only one who can press "publish")
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 13 skills (one command each: a SKILL.md + instructions)      │
│ /ig-reel /ig-viral /ig-caption /ig-carousel /ig-story        │
│ /ig-profile /ig-plan /ig-human /ig-comment /ig-reply         │
│ /ig-dm /ig-repurpose /ig-audit                               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 5 local Python tools (no dependencies, no network, nothing   │
│ uploaded — they run on your text, on your machine)           │
│ hookscore.py five-check hook panel │ beats.py script → timed  │
│ beat sheet │ caption.py visible window + caption linter      │
│ humanize.py three cleaning passes │ detect.py five-check panel│
│ swipe.py outlier ranking and formula classification          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Data files (the knowledge base the skills read)              │
│ hooks.json 26 hook formulas │ slop.json 154 stock terms +    │
│ 18 invisible-character classes │ rubric.json 12-part 100-pt   │
│ profile rubric │ templates/voice.md your voice profile       │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  Every step ends in a copy-ready block; you review it
        └──────────────────────────────────────────────────────
```

- **Three layers:** the first is the "skills layer" (13 commands covering idea, writing and review end to end); the second is the "tools layer" (5 local Python scripts that turn scoring, timing, cleaning and detection into runnable deterministic computation instead of leaving it to the model's gut feeling); the third is the "data layer" (the hook formula library, the slop lexicon, the scoring rubric and the voice file — all editable Markdown/JSON, and edits take effect immediately).
- **Tech stack (per the README):** plain Markdown skills + zero-dependency Python 3 scripts (hookscore.py, beats.py, caption.py, humanize.py, detect.py, swipe.py); distributed through the Claude Code plugin marketplace; no API key, no signup, no server.
- **Key invariants:** skills write, they never post — publishing is always done by a person; tools only run your text locally, nothing is uploaded or sent over the network; a draft missing a number gets a `{{your number}}` placeholder, never an invented one.
- **Trust boundary:** `/ig-viral` reads, it does not scrape — you drive your own browser at human speed; the five detection checks are local heuristics, not GPTZero or other commercial detector APIs, and cannot promise those services' verdicts; platform numbers go stale (the hashtag cap moving from 30 to 5 is the example) — when anything here contradicts what Instagram is doing, Instagram is right.
- **Popularity chart:** star-history growth curve (verified direct image link): https://api.star-history.com/svg?repos=Jakeschincariol/instagram-agent-skill&type=Date

## Install & usage

```bash
# Fastest start: paste these two lines into Claude:
#   https://github.com/Jakeschincariol/instagram-agent-skill
#   Install this skill, then confirm /ig-reel works.

# Or install it as a plugin in Claude Code:
/plugin marketplace add Jakeschincariol/instagram-agent-skill
/plugin install instagram-agent

# Or install it manually:
git clone https://github.com/Jakeschincariol/instagram-agent-skill.git
cp -r instagram-agent-skill/skills/ig-* ~/.claude/skills/

# Spend ten minutes on the voice file first (all thirteen skills read it):
#   Copy templates/voice.md to ~/.claude/instagram/voice.md and fill it in,
#   or send Claude three of your own reels and say "write my voice.md from these".

# Common commands (all inside Claude):
/ig-reel       # one idea into a Reel: hook scoring → script → timed beat sheet
/ig-viral      # find real outliers in your niche, ranked by multiple over median, writes the swipe file
/ig-caption    # write the caption: preview the 125-char visible window first, then lint it
/ig-human      # humanize: strip invisible characters + stock phrases, five-check score
/ig-profile    # profile scored on 12 checks (100 max), rewritten in fix-first order
/ig-plan       # plan the week: what to post, which format, when, which 10 accounts to engage
/ig-audit      # review what you posted, ranked by multiple, not views

# Local tools (zero dependencies, just run them):
python3 hookscore.py hooks.txt              # rank your hook candidates
python3 beats.py script.txt --target 30     # turn a script into a timed beat sheet
python3 caption.py caption.txt --keywords "client contracts,freelance pricing"
python3 humanize.py draft.txt --report      # clean it, show every change
python3 detect.py draft.txt                 # five checks, gives a HUMAN SCORE
python3 swipe.py captured.tsv --out ~/.claude/instagram/swipe.md
```

- **Prerequisites:** Claude Code (plugin or manual install) or any agent that supports Agent Skills; Python 3 (only needed for the 5 local tools, zero dependencies).
- **How to use:** install → fill in the `voice.md` voice file → `/ig-reel` to write your first Reel (score before you shoot) → `/ig-human` to de-slop it → post it yourself.
- **Note:** these skills don't post for you and don't automate comments, follows or DMs — that's Instagram's red line; every piece of copy ends as a copy-ready block that you review and post yourself.

## Source & links

- Source repository: https://github.com/Jakeschincariol/instagram-agent-skill
- Author's site: https://opusjake.ai (author Jake Schincariol; sibling repo with the same idea for another platform: linkedin-agent-skill)
- Publisher: Jake Schincariol (solo maintained)
- License: MIT (Free, MIT, no signup, no API key, nothing to connect)
- Measured references: GitHub repo page https://github.com/Jakeschincariol/instagram-agent-skill (2026-12-04 00:56 UTC: 11,765 stars, 1,829 forks, 104 watchers; created 2026-09-13T14:09:50Z; 2 commits; current commit d03c56bb598be770c60b201f94237e5d1a4268a6); last-7-day popularity: hotskills.dev Research category (updated 2026-12-03): #6 (up 23 places), +20.2% / 7 days; GitHub December trend (updated 2026-12-02): +6,655 stars this month; status: actively maintained

## Douyin copy

- 标题：13 个技能替你运营 Instagram 账号
- 正文：instagram-agent-skill 是 13 个 Claude 技能的合集：写 Reels 先按 26 条钩子公式打分，文案先看 125 字可见窗口，发之前先过一遍去 AI 味检测，全部本地运行、免费开源。一周涨了 20%，已经 11,765 星，源码在 Jakeschincariol/instagram-agent-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Instagram
- 发布由用户手动操作。

## YouTube copy

- Title: 13 Claude Skills That Run an Instagram Account
- Description: instagram-agent-skill packs 13 Claude skills for running an Instagram account: score Reel hooks against 26 formulas, preview the 125 characters the feed actually shows, and humanize every draft before you post. Free, MIT, no signup, nothing uploaded. 11,765 stars and +20.2% in the last 7 days. Source: Jakeschincariol/instagram-agent-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Instagram
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2128660984638181883) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-04; star counts and other popularity data are measured on the recommendation date (2026-12-04) and keep growing — check the repository page for live numbers.*
