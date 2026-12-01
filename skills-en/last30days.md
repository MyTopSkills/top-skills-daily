# Ep. 27 · last30days (2026-11-19)

**Repository:** https://github.com/mvanhorn/last30days-skill
**Category:** Search, Data & Reverse Engineering
**Date:** 2026-11-19

**Summary:** An AI agent-powered search engine — it doesn't search edited articles, it searches what real people are actually upvoting, discussing, and betting on across Reddit, X, YouTube, HN, and Polymarket, then synthesizes a brief with sources to back it up.

## Why this pick

- **Top of GitHub Trending daily two days running (measured 2026-11-19 00:56 UTC):** #2 on the day's trending list, second only to Cursor's official plugin repo; it was also #2 on Nov 18. The README carries its own "GitHub Trending #1 Repository Of The Day" badge, and the community post confirms it: "5 of the 10 trending repos on GitHub today are Claude tools. #1: mvanhorn/last30days-skill" (@yieldhunter95, quoted in the repo README's "What people are saying" section).
- **Stars (measured on the GitHub repo page, 2026-11-19 00:56 UTC): 70,008 stars, 6,243 forks**; MIT license; created 2026-01-23, 1,565 commits, 83 releases.
- **v4.3.x shipped in the last three days, not an old repo going viral again:** v4.3.0 (2026-11-16), v4.3.1 and v4.3.2 (both 2026-11-17), with the latest commit on 2026-11-17. The v4 generation added "secret signals" from patent and hiring pages, quote lines, Polymarket odds lines, stock price lines, and more — this is its current form.
- **A new track for the series:** The first 26 episodes covered security audits, bug hunting, design, trading, memory, architecture diagrams, research, and more — this one is "research": let the agent read the last 30 days of real discussion across the whole internet before it speaks. Content creation, sales, investment due diligence, and pre-meeting background checks all use the same tool — no overlap.
- **What makes it different, in one sentence:** Google aggregates editors, ChatGPT can't search X and TikTok, Gemini only has YouTube, and Claude natively has none of them. /last30days's answer: you bring your own keys or browser sessions for each platform, the agent opens a dozen walled gardens at once, then scores and ranks everything by real engagement.

## What it does

last30days solves one core problem: **AI training data is always months behind the community, while the information that actually matters — what a person is doing right now, what a company is working on that it hasn't announced, how a topic is fermenting — is scattered across Reddit comments, X posts, YouTube monologues, and prediction markets, where Google can't find it and no single AI can reach it.** This skill turns "cross-platform research" into one command: `/last30days <any topic>`, and the agent finds, reads, scores, and synthesizes it on its own.

- **30+ sources, searched in parallel at once (counted from the README):** Reddit, X, YouTube, TikTok, Instagram Reels, Hacker News, Polymarket, GitHub, Bluesky, arXiv, Techmeme, Yahoo Finance, LinkedIn, Digg, Perplexity, DEV community, Truth Social, public Telegram channels, Trustpilot, Amazon reviews, DripStack finance newsletters, company hiring pages, US patent filings, local document libraries, Xiaohongshu (needs a local browser service). Zero-config out of the box: Reddit (including comments), HN, Polymarket, GitHub, patents, and hiring pages — free, no keys needed.
- **Scored by real human engagement, not SEO ranking:** A Reddit post with 1,500 upvotes outweighs a blog nobody reads; a TikTok with 3.6 million plays says more about cultural heat than a press release; odds backed by $66,000 of Polymarket volume are harder to argue with than an expert prediction. Synthesis is ranked by social relevance, not search-engine relevance.
- **Depth, not clickbait:** It reads the full transcript of a 45-minute YouTube video, the original text and upvote counts of hot Reddit comments, TikTok subtitles, and prediction-market odds with their movement — not titles and link lists.
- **One event, told once:** News about the Wireless festival breaks on Reddit, gets discussed on X, and ticket prices circulate on TikTok — merged into one event cluster, not three duplicate items.
- **v4's "secret signals" (just released 2026-11-16/17):** When researching a company, it automatically reads that month's US patent filings and only flags ones that are "unusual or describe an unreleased product"; it reads the company's own hiring page and only flags roles that "leak a new team or a new direction". In Apple's example, the hiring-page signal caught a director role testing "request-triggered partner API transactions", and the patent signal caught a filing for "tap a saved photo of a room to change a device's state".
- **Quote lines and market lines:** The best Reddit, X, YouTube, TikTok, and Instagram comments get their own line, placed under the story they support (things said in videos can be quoted too, translated when needed); Polymarket odds get one line under the relevant story, with the odds' movement attached; a listed company's 30-day stock trend sits next to the S&P 500, with the biggest single-day moves attached.
- **Discovery mode (no topic needed up front):** Ask `/last30days what's exploding in AI agents?` and the engine sweeps Reddit categories, the HN front page, Digg, and X, nominates, filters junk, and scores, handing back 5–10 topics ranked by growth, each with cross-source numbers, momentum labels, and a ready-to-run `/last30days "<topic>"` command.
- **Continuous tracking and a private research library:** `--store` saves results into local SQLite, `watchlist.py` runs on a schedule and pushes new findings via Slack/webhook, `briefing.py` produces daily/weekly briefs; `library feed` turns accumulated briefs into a subscribable Atom feed and a web index, `library search` retrieves everything you researched before, offline — and when you run a new topic it automatically brings in the relevant passages from "what you looked up before".
- **Install once, works on 50+ hosts:** Claude Code (plugin marketplace, recommended, auto-updates), Codex / Cursor / Copilot / Gemini CLI, etc. (`npx skills add`), Grok (xAI Build CLI plugin and Grok Bot), claude.ai web (upload the `.skill` file), Claude Desktop (drag in the `.mcpb`), OpenClaw (`clawhub install last30days-official`). The skill itself is a standard SKILL.md, running on a Python 3.12+ engine + yt-dlp + Node.js at runtime.
- **Privacy, stated in the README:** By default everything runs on your own machine — no tracking, no analytics, research content is never uploaded; only when you actively configure an inference key do topics and retrieved snippets get sent to the corresponding inference service for re-ranking — otherwise a local scoring model is used. X search works with an official API key or with a browser session you're already logged into (free).
- **In the community's own words (README "What people are saying" section, quoted verbatim):** "Before I write a piece of content I have to do research manually on Reddit and X, tab by tab, post by post — that part takes 90 minutes. This skill killed it." (@itsjasonai); "This one skill replaced my entire research workflow." (@itswilsoncharles)

## Typical use cases

1. **Background-check someone before a meeting:** `/last30days Peter Steinberger` — not his 2023 LinkedIn, but what he's doing this month: joining OpenAI to work on Codex, 23 PRs, an 85% merge rate, the LobsterOS he's building, and the 569-upvote debate on r/ClaudeCode.
2. **Due diligence on what a company hasn't shipped yet:** `/last30days Apple` — patent signals + hiring-page signals + Polymarket odds + the 30-day stock line, four lines of evidence piecing together what it's building, instead of reading press releases.
3. **Following a topic that's blowing up:** `/last30days what's exploding in AI agents?` — no need to know the topic name first; let the engine rank 5–10 candidates by growth, then pick one to dig into.
4. **Content topics and writing:** `/last30days Nano Banana Pro prompting` — the JSON structured prompting style the community has already validated, whose format prevents "concept bleed", the edit-first-then-generate workflow — the agent writes you a production-grade prompt straight from community consensus.
5. **Travel and spending decisions:** `/last30days Universal Epic Universe` — the expansion under construction, the fireworks show that's been filed but not announced, Mine-Cart Madness averaging a 148-minute queue, Stardust Racers closed until April 5 — know what's under repair and what's worth queuing for before you go.

## Architecture

The repo README has no embedded architecture diagram (measured 2026-11-19); the architecture below is transcribed from the README's "How it works" seven-step flow and configuration docs — no image links invented:

- **Sources layer:** 30+ platform adapters in three tiers — free, no key (Reddit, HN, Polymarket, GitHub, patents, hiring pages, arXiv, Techmeme, Yahoo Finance); bring-your-own key / free CLI (X official API, YouTube via yt-dlp, Bluesky app password, Brave Search); paid or third-party services (ScrapeCreators covering TikTok/Instagram/Threads/Pinterest/LinkedIn comments, Perplexity, Xiaohongshu local browser service). X also supports reusing a browser session you're already logged into, costing no API credits.
- **Resolve layer:** The topic is entity-resolved first — people map to X accounts, founders, related subreddits, TikTok tags, YouTube channels; company names map to their website, stock ticker, and GitHub org; a word like "OpenClaw" resolves straight to the openclaw/openclaw repo with a live star count.
- **Parallel search layer:** After multi-query expansion, all sources are searched in parallel and scored on three dimensions — engagement, relevance, freshness; deep fetching pulls full YouTube transcripts, original hot Reddit comments, TikTok subtitles, and Polymarket odds with volume.
- **Merge layer:** The same event across platforms is de-duplicated into a cluster (a Reddit leak + X discussion + TikTok ticket prices = one event), then ranked by social relevance.
- **Synthesis layer:** An agent judge writes a brief with sources and numbers attached to every conclusion: quote lines, odds lines, and stock lines each in their place; v4's patent and hiring-page signals are flagged separately here as "secret signals".
- **Memory layer (Library):** Every run drops a Markdown snapshot into `~/Documents/Last30Days/` by default; with `--store` into SQLite it supports watchlist tracking, briefing digests, library feed (Atom subscription), and offline library search; new tasks automatically bring in overlapping passages from past research.
- **Output layer:** Markdown brief (default), structured JSON (`--emit=json`, for agents and workflows to consume), discovery-mode brief (5–10 growth-ranked topics).

```
You type a topic ──▶ entity resolution: X accounts / founders / subreddits / repos / stock tickers
                             │
                             ▼
        Parallel search across 30+ sources: Reddit · X · YouTube · TikTok · HN · Polymarket · GitHub · arXiv…
                             │   scored by engagement / relevance / freshness
                             ▼
        Deep fetch: full YouTube transcripts · original hot Reddit comments · TikTok subtitles · odds & volume
                             │
                             ▼
        Cross-platform merge: one event told once (leak + discussion + ticket prices = one cluster)
                             │
                             ▼
        Synthesized brief: conclusions with sources and numbers + quote lines + odds lines + stock lines + secret signals
                             │
                             ▼
        Memory stored: Markdown snapshots / SQLite tracking / Atom subscription / offline search
```

## Install & usage

```bash
# Option A — Claude Code plugin (recommended, auto-updates):
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days

# Option B — 50+ hosts (Codex / Cursor / Copilot / Gemini CLI, etc.):
npx skills add mvanhorn/last30days-skill -g
npx skills update last30days -g   # update later

# Option C — Grok:
grok plugin marketplace add mvanhorn/last30days-skill
grok plugin install last30days

# Option D — OpenClaw:
clawhub install last30days-official

# Getting started (just say one sentence after installing, no need to memorize parameters):
# > /last30days Peter Steinberger
# > /last30days what's exploding in AI agents?
# > /last30days Apple
```

- **Zero-config start:** Reddit, HN, Polymarket, GitHub, patents, and hiring pages run with no keys; a setup wizard on first run unlocks X, YouTube, TikTok, arXiv, Techmeme, and more sources in 30 seconds.
- **Three ways to connect X:** set `X_BEARER_TOKEN` for the official API; reuse a session from any browser where you're logged into x.com (free); or use `XAI_API_KEY` / `XQUIK_API_KEY`.
- **YouTube transcripts:** `brew install yt-dlp` is enough; TikTok / Instagram / Threads / Pinterest / LinkedIn comments go through ScrapeCreators (10,000 free calls per month, then pay-as-you-go).

---

## Source & links

- Source repo: https://github.com/mvanhorn/last30days-skill
- Skill itself: https://github.com/mvanhorn/last30days-skill/blob/main/skills/last30days/SKILL.md
- Configuration docs: https://github.com/mvanhorn/last30days-skill/blob/main/CONFIGURATION.md
- Changelog: https://github.com/mvanhorn/last30days-skill/blob/main/CHANGELOG.md
- License: MIT (measured on the repo page, 2026-11-19)
- Author: mvanhorn; v3 engine architecture: @j-sperling; contributor list in CONTRIBUTORS.md in the repo

## Douyin copy

- 标题：Google 搜不到的，它能搜到？
- 正文：last30days 是个 AI agent 驱动的搜索引擎，不搜编辑写好的文章，搜 Reddit、X、YouTube 上真人正在点赞、讨论和下注的东西，合成一份有依据的简报。70,008 星、连登两天 GitHub Trending 日榜，v4.3.2 刚发布，装上就能用，源码在 mvanhorn/last30days-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #last30days
- 发布由用户手动操作。

## YouTube copy

- Title: What Google Can't Search, It Can
- Description: last30days is an AI agent-powered search engine. Instead of edited articles, it searches what real people are upvoting, discussing and betting on across Reddit, X, YouTube, HN and Polymarket — then synthesizes a grounded brief. 70,008 stars on GitHub and #2 on Trending two days running. Source: mvanhorn/last30days-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #AISearch #last30days
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2123226319152398732) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-19) and keep growing — check the repository page for live numbers.*
