# Ep. 63 · Paywall Expert (2026-12-25)

**Repository:** https://github.com/adaptyteam/paywall-expert
**Category:** Other
**Date:** 2026-12-25

**Summary:** Will a paywall price rise actually pay? Don't guess — Paywall Expert is a Claude Code skill from the Adapty team that decides paywall and pricing questions for subscription apps: ship, hold, roll back or fix first, with the money behind the verdict.

**Publisher:** adaptyteam (the Adapty team; the README notes the project is independent and not endorsed by Adapty)
**License:** MIT (Adapty benchmark data carries its own MIT notice in NOTICE.md)

## Why this pick

- **Created yesterday, 1,000+ stars today:** GitHub API measured 2026-12-25: the repo was created 2026-12-24 and reached **1,087 stars** and 67 forks in about a day — one of the fastest-rising new skill repos of the week.
- **Real data behind it:** benchmarks come from Adapty's State of Paywalls 2026 report, not a model's invented "industry average"; App Review rules were checked on 23 December 2026.
- **Hard-nosed method:** in the README's words, "Net revenue per user wins, not conversion." All the math is scripted, never done in the model's head.

## What it does

Paywall Expert gives four verdicts on a subscription app's paywall, price or offer: **SHIP / HOLD / ROLL BACK / FIX FIRST**, each with the money at stake. Eight commands:

- **audit:** score a paywall screenshot, list its problems, write replacement copy.
- **test:** read an A/B test, or say how many more users you need to decide.
- **price:** how many buyers a price rise can lose before it costs you.
- **compare:** your conversion or price against the market.
- **next:** your weakest funnel step and the one thing to do about it.
- **apple:** App Review rejection risks.
- **build:** a new paywall — offer, copy and layout.
- **log:** past decisions, so you don't test the same idea twice.

Three core rules: net revenue per user decides, not conversion; break-even, sample size and significance all come from `scripts/pw.py`, and SKILL.md requires every number to have a source or be deleted; evidence is graded, keeping A/B-tested advice apart from what is merely common, and small samples always get a HOLD. Plain questions work too ("My CPI is $0.40 and 8% buy. Can I afford more ads?"), answered in your language.

## Use cases

1. **Indie devs raising prices:** weekly price up from $6.99 to $8.99, conversion down but revenue per user up — ship or not? Let `test` decide.
2. **Subscription A/B tests:** drop in both groups' numbers and get significance plus the sample still needed, instead of shipping a mirage.
3. **Ad spend math:** with CPI and conversion known, check unit economics before scaling ads.
4. **Pre-launch review check:** `apple` flags paywall rejection risks before you submit.
5. **Cold-start apps:** `build` designs a first paywall's offer, copy and layout from benchmark data.

## Architecture

```
SKILL.md            verdict rules, command table, numbers-must-have-sources rule
scripts/pw.py       calculator (Python 3.8+, zero dependencies): benchmarks/funnel/compare/sample size/pricing/unit economics/money impact/decision log
data/benchmarks.json  Adapty State of Paywalls 2026 benchmark data
references/         audit, decisions, numbers, app-review
.claude-plugin/     Claude Code plugin marketplace manifest
~/.paywall-expert/  your rules.md (overrides general advice) and decision log, kept locally
```

Workflow: read your rules and past decisions, take your numbers (or the project's, read-only), sanity-check the data, compute with pw.py, deliver the verdict with the money, and log it only with your agreement. It never changes a live paywall, price or config unasked.

## Install / usage

- Claude Code plugin: `/plugin marketplace add adaptyteam/paywall-expert` then `/plugin install paywall-expert@paywall-expert`
- Or as a plain skill: `git clone https://github.com/adaptyteam/paywall-expert ~/.claude/skills/paywall-expert` (shorter `/paywall-expert` command)
- Codex, Cursor and other agents: `npx skills add adaptyteam/paywall-expert`
- Start a new session afterwards; the calculator needs Python 3.8+ and no packages.
- Note: benchmarks cover the App Store only, conversion by region not country; your standing rules go in `~/.paywall-expert/rules.md` and take top priority.

## Sources

- GitHub API measured 2026-12-25: adaptyteam/paywall-expert, 1,087 stars, 67 forks, MIT, created 2026-12-24, last pushed 2026-12-24.
- README, SKILL.md and scripts/pw.py read 2026-12-25: eight commands, four verdicts, the official example ($6.99 to $8.99, conversion 8.0% to 7.1%, net revenue per user $0.48 to $0.54, verdict HOLD), install steps, data scope and limits.

## 抖音文案
- 标题：涨价赚不赚？先让它算
- 正文：Paywall Expert 是 Adapty 团队出的 Claude Code skill，专给订阅 App 的付费墙和定价下裁决：上线、观望、回滚还是先修，看每用户净收入不看转化，数字全由脚本算。昨天建仓，一天 1,087 星。源码在 adaptyteam/paywall-expert。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #独立开发
- 发布由用户手动操作。

## YouTube 文案
- Title: Will a Price Rise Pay? 1,087 Stars in a Day
- Description: Paywall Expert is a Claude Code skill by the Adapty team that decides paywall and pricing questions for subscription apps: SHIP, HOLD, ROLL BACK or FIX FIRST, judged on net revenue per user with every number scripted. 1,087 stars in its first day. Source: adaptyteam/paywall-expert.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Paywall

## Video & publishing

- Douyin: published manually by the author
- YouTube: the English video file is not distributed with this repo

*From the 2026-12-25 daily report; stars measured on the recommendation date (2026-12-25) and will keep growing — check the repo for live numbers. Ep. 63, 63 straight days since 2026-10-24.*
