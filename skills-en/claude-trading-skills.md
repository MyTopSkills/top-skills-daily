# Ep. 25 · Claude Trading Skills (2026-11-17)

**Repository:** https://github.com/tradermonty/claude-trading-skills
**Category:** Official Collections & Specials
**Date:** 2026-11-17

**Summary:** 74 trading skills packed into Claude Code — from reading the market, screening tickers, and sizing positions to writing a trade journal, turning every step retail traders most often do by gut feel into a disciplined process.

## Why this pick

- **#3 on GitHub Trending daily today (measured 2026-11-17):** Ranked 3rd on the day's trending list, behind the AG-UI protocol and an agent workbench, ahead of Univer, Google Stitch Skills, and others.
- **Stars (measured on the GitHub repo page, 2026-11-17 01:12 UTC): 6,318 stars, 1,331 forks**; MIT license; created 2025-10-19, less than a month old; 1,078 commits — extremely actively updated.
- **The series' first finance track:** The first 24 episodes covered code audits, design, video reverse engineering, tutoring, architecture diagrams, and more — none of them was about investing and trading. Today also happens to be NVIDIA's Q3 earnings day, and the repo has an earnings-momentum analysis skill, so the timing lines up.
- **Why this one over other hot repos this week:** The Karpathy rules collection (multica-ai/andrej-karpathy-skills, 233,746 stars) is bigger, but it was created 2026-01-27 so it isn't new anymore, and the install command in the repo still points at an old repo under another author's name (forrestchang/…), so the guidance lags; Google Stitch Skills (google-labs-code/stitch-skills, 9,739 stars, #6 on the daily list today) is a design-to-code direction that repeats the angle of Eps. 6–8 (Hallmark, baoyu-design, ai-design-skills). Trading Skills is the one that hits all three — "new + hot + new track".

## What it does

Claude Trading Skills solves one core problem: **a retail trader's biggest enemy isn't a lack of information, it's a lack of process.** Reading the market by feel, sizing positions by nerve, losing money by memory — this skill set turns "market state → screen tickers → size positions → discipline gate → review and journal" into a process Claude can execute step by step, with a checklist and a deliverable at every step.

- **74 skills in 9 categories (counted from the README index):** market state 16, core portfolio 2, dividend income 5, swing opportunities 7, trade planning 7, trading memory 6, strategy research 15, advanced satellite strategies 7, meta tools 9.
- **Look at the market before talking about individual stocks:** `market-breadth-analyzer` (market breadth), `uptrend-analyzer` (uptrend participation), `exposure-coach` (a one-page Market Posture summary: position limits, growth/value tilt, whether new positions can be opened), `us-market-bubble-detector` (bubble risk assessed with the Minsky/Kindleberger framework v2.1), `ftd-detector` (O'Neil follow-through day to confirm a bottom).
- **Screeners with named methodologies:** `canslim-screener` (O'Neil CANSLIM growth stocks), `vcp-screener` (Minervini volatility contraction pattern VCP), `breakout-trade-planner` (Minervini-style breakout plan, including worst-case risk and portfolio heat management), and on the dividend side a Kanchi-style five-step method (`kanchi-dividend-sop` + mandatory re-check triggers).
- **Built for earnings season:** `earnings-trade-analyzer` (5-factor score: gap size, pre-earnings trend, volume trend, MA200 position, MA50 position), `pead-screener` (post-earnings announcement drift, PEAD), `earnings-calendar` (look up earnings dates). NVIDIA reports earnings today, so this combination is right on time.
- **The discipline gate is the core, not decoration:** `pre-trade-discipline-gate` (blocks you outright when there's no plan, the position is too big, it's a revenge trade, or a market-state or circuit-breaker rule stops you), `drawdown-circuit-breaker` (decides whether new positions can be opened today, based on the daily loss limit, consecutive-loss cooldown, and weekly/monthly drawdown circuit breakers). The README repeats: this is not a signal service, doesn't promise profits, and doesn't place orders automatically — the human decision gate sits at the center.
- **Trading memory that gets sharper over time:** `trader-memory-core` (tracks each investment thesis from screening to close in local YAML, through its full lifecycle), `signal-postmortem` (post-trade review, trade by trade), `weekly-performance-digest` (weekly win rate, expectancy, and pattern analysis).
- **From strategy research to backtesting:** `backtest-expert`, `edge-pipeline-orchestrator` (the full flow from candidate discovery to strategy design, review, revision, and export), `stanley-druckenmiller-investment` (combines the output of 8 upstream skills into a 0–100 confidence score), `scenario-analyzer` (18-month scenario analysis).
- **Built-in quality self-checks:** `skills-index.yaml` is the single authoritative index (the directory is generated from it), `dual-axis-skill-reviewer` (deterministic checks + LLM deep review, scored on two axes), `skill-integration-tester` (validates handoff completeness across multi-skill flows), and the repo ships its own Quality Dashboard.
- **Costs stay under control:** The 5-skill starter path needs no paid data APIs at all (`market-breadth-analyzer`, `uptrend-analyzer`, `position-sizer`, `trader-memory-core`, `signal-postmortem`, using public CSVs, chart screenshots, and local files); advanced screening uses FMP / Finviz / Alpaca, optional. Requires Python 3.11–3.13.
- **Note:** The README states clearly that this is for education, research, and process improvement only — not investment advice, not a signal service, and it doesn't trade on your behalf; trading involves risk, and past performance and backtests don't guarantee future returns. All decisions, positions, and compliance responsibility stay with you.

## Typical use cases

1. **A 15-minute pre-market check every day:** Economic calendar → earnings calendar → overnight news → breadth chart — four steps to the day's market posture, deciding whether new positions can be opened today.
2. **Weekly portfolio review:** Pull holdings from Alpaca, check allocation, beta, volatility, and concentration, score each position as a HOLD/ADD/TRIM/SELL candidate, then set a rebalancing plan.
3. **Catching momentum in earnings season:** Use `earnings-trade-analyzer` to give a 5-factor score to a stock that just reported, then use `pead-screener` to find post-earnings drift opportunities, with the stop set at the red candle's low.
4. **Building an income portfolio:** `value-dividend-screener` (P/E <20, P/B <2, dividend yield 3%+) screens high-dividend value stocks, then the Kanchi five-step method builds the position, sets invalidation conditions, and forces periodic re-checks.
5. **Turning every trade into experience:** After closing a position, `signal-postmortem` reviews it and logs it into `trader-memory-core`; on the weekend, `weekly-performance-digest` computes win rate and expectancy, and next week's operating rules come from there.

## Architecture

The repo README has no architecture or flow diagram (measured 2026-11-17), so the following is transcribed from the README's text structure — no image links invented:

- **Navigation layer (Navigator):** `trading-skills-navigator` — describe your goal in one sentence and it recommends the matching workflow, skillset, API setup, and install path.
- **Workflow layer (Workflows):** `workflows/*.yaml` are machine-readable workflow checklists that name skills, decision gates, and deliverables in order (e.g. `market-regime-daily`, the 15-minute pre-market check, and `core-portfolio-weekly`, the weekly portfolio review), enforced by a validator.
- **Skill layer (Skills):** `skills/<skill-name>/` — each skill contains a SKILL.md, reference material, and helper scripts, and is registered in `skills-index.yaml` with its id, category, required data interfaces, and the workflows it belongs to; 6 skillsets (market state, core portfolio, dividend income, swing opportunities, trading memory, strategy research) ship as bundled install packs.
- **Data layer:** FMP / Finviz / Alpaca MCP (optional, paid), public CSVs, chart screenshots, local files; trading memory lives in local YAML and is never uploaded.
- **Human decision gates:** `pre-trade-discipline-gate` and `drawdown-circuit-breaker` are hard gates — the process can suggest, but orders are always placed by a person; `exposure-coach` only gives position limits and posture advice.
- **Quality loop:** `dual-axis-skill-reviewer` and `skill-integration-tester` regularly self-check skill quality and flow handoffs, and review results flow back into `trader-memory-core`.

```
Your goal ──▶ Navigator recommends a workflow
                     │
                     ▼
        Workflow checklist (YAML) ──▶ market state → screen → size positions → discipline gate → review & journal
                     │                              ▲                              │
                     ▼                              │                              ▼
        Skills execute (74)                Data: FMP / public CSV / charts / local files
                     │                              │
                     ▼                              ▼
        Output: posture summary / plan / review ──▶ you decide whether to place an order (never automatic)
```

## Install & usage

```bash
# Claude Web App:
# Open the repo's Releases page and download the .skill package you want (verify SHA256SUMS),
# turn on Code execution and file creation in Claude settings,
# then go to Customize > Skills and upload the ZIP to enable it.

# Claude Code (desktop/CLI):
git clone https://github.com/tradermonty/claude-trading-skills.git
# Copy the skill folders you want into ~/.claude/skills/ (personal) or .claude/skills/ (in-project)
cp -R claude-trading-skills/skills/market-breadth-analyzer ~/.claude/skills/
cp -R claude-trading-skills/skills/position-sizer ~/.claude/skills/
cp -R claude-trading-skills/skills/trader-memory-core ~/.claude/skills/
# Claude Code discovers new skills automatically; a restart is only needed
# if you just created the skills directory

# Zero-paid-API starter path (5 skills):
# market-breadth-analyzer, uptrend-analyzer, position-sizer,
# trader-memory-core, signal-postmortem
# Advanced: add FMP (for screening), Finviz Elite, Alpaca (for portfolio pulls) as needed
```

- **Note:** Not a signal service, doesn't place orders automatically, doesn't promise profits; the README's disclaimer comes first — read it before installing.

---

## Source & links

- Source repo: https://github.com/tradermonty/claude-trading-skills
- Docs site: https://tradermonty.github.io/claude-trading-skills/
- Quality Dashboard: linked inside the repo README (under the tradermonty.github.io domain)
- License: MIT (measured on the repo page, 2026-11-17)
- Language: Python 3.11–3.13; skills are mostly SKILL.md + scripts

## Douyin copy

- 标题：让 AI 帮你炒股？先学会别冲动
- 正文：Claude Trading Skills 把 74 个交易技能装进 Claude：每天 15 分钟看大盘、筛标的、算仓位、写交易日记，冲动下单前先过一道纪律关。不是荐股、也不自动下单，决策还是你说了算。源码：github.com/tradermonty/claude-trading-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #投资理财 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Stop Guessing. 74 Claude Skills for Disciplined Trading | Top Skills Daily Ep. 25
- Description: Claude Trading Skills packs 74 trading skills into Claude Code: a 15-minute daily market check, screeners, position sizing, trade journaling — with discipline gates before any order. It never places orders or sells signals; you decide. It even has an earnings analyzer — handy on NVIDIA earnings day. Source code: github.com/tradermonty/claude-trading-skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Investing #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2122507145430086002) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-17) and keep growing — check the repository page for live numbers.*
