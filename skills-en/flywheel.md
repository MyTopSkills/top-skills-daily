# Ep. 71 · Flywheel (2027-01-02)

**Repository:** https://github.com/hindsightai/flywheel
**Category:** Coding & Productivity
**Date:** 2027-01-02

**Summary:** Make AI own the outcome, not just the task — Flywheel by Hindsight is a memory-first operating system for AI teams. Give a team one business outcome to own long-term; the lead sets goals and writes the plan, hires only after your approval, and reviews land in the team's own memory bank so it recalls why past attempts failed before deciding what to try next.
**Publisher:** Hindsight (Hindsight AI)
**License:** MIT

## Why this pick

- **New and hot:** officially released 2026-12-29 (v0.1.1); measured **1,998 stars / 434 forks / MIT / 3,257 commits** on 2027-01-02 08:56 Asia/Shanghai (repo created 2026-10-21, about two months of development before launch); #1 on Upstar's 24-hour agent-skills growth chart (+1,279, Jan 1 21:52 UTC) and #3 for the week of Dec 26–Jan 1 (+1,961).
- **A new idea:** not another single-task agent — remembering why the last attempt failed sits at the center: goal, plan, experiment, review and memory form one flywheel.
- **X, honestly recorded:** an official @hindsightdotai launch video was referenced in coverage, but no hot original post with verifiable engagement was found; this episode uses the official example (ten qualified sales meetings a week).

## What it does

- Give a team a business outcome to own long-term: the lead proposes a north star and measures for your approval, writes a plan listing the roles it needs, and nobody is hired until you accept the plan.
- Experiment discipline: the lead picks what to vary, the measure to watch and a review date; on that day Flywheel brings the decision back, and the test can be extended if evidence is thin.
- Team memory: reviews record what happened, what you corrected and what the next agent should know, stored in each team's own Hindsight memory bank; a later lead can find that account and open the exact review behind it.
- Official example: ten qualified sales meetings a week. One audience replies to almost every email but rarely books; another barely replies yet sends buyers who show up. Remembering who was contacted, why, and which replies became meetings tells the team where next week's effort belongs. Without memory, the same model makes the same reasonable mistake every Monday.
- A catalog of 16 ready-made teams across marketing, sales, support, finance, people and research (e.g. answer support tickets, book sales meetings); inspect roles, skills and routines, adapt them, or package your own setup for others.
- Give agents your own skills and documents, schedule recurring work, define results to track; a dashboard shows progress and an inbox brings drafts, questions or decisions needing you.
- Runs each agent with Claude Code or the Codex CLI (existing subscription or API key); the default install is local, with Postgres for plans, tasks, work products and approval history and a local Hindsight memory service; Docker / Kubernetes for server deployment.
- Honest limits: version 0.1.1, no customer or performance data published at launch; model providers and connected tools receive the data a task needs, and Hindsight Cloud memory goes to that service; the first local start downloads a few gigabytes.

## Use cases

1. Sales: own a weekly qualified-meetings target and learn which audiences actually show up.
2. Support: answer tickets inside a reply window, with reviews capturing your corrections.
3. Marketing/content: run measured experiments and decide on review day whether to keep or extend.
4. Research/competitive tracking: scheduled routines with a memory bank of past judgments and evidence.
5. Finance/people back-office work: start from a catalog team and adapt roles, skills and approval rules.

## Architecture

The README shows product screens (inbox, team catalog, plan view) but no architecture diagram; the flow in text:
```
You set a business outcome → lead proposes north star + measures (you approve)
→ lead writes plan and roles (hiring only after you accept)
→ agents work via Claude Code / Codex; key decisions wait in your inbox
→ experiment: variable / measure / review date → decision returns on the day
→ review written to the team's Hindsight memory bank
→ next decision recalls memory first, then revises the plan
Storage: Postgres (plans/tasks/work products/approvals) + Hindsight memory (one bank per team)
```

## Install / usage

- Needs Node.js 22.19 or newer, plus Claude Code or the Codex CLI.
- One command: `npx @hindsightai/flywheel onboard`; onboarding detects Claude Code / Codex, lets you choose subscription or API key, starts local Postgres and Hindsight, installs a background service and opens the web app (on Windows it runs in the terminal).
- Create a team from scratch in the web app or install one from the catalog; the install preview lists accounts, downloads and optional paid services.
- From source: `pnpm install && pnpm dev` (web on 3200, API on 4800).

## Heat data sources

- GitHub repo page measured 2027-01-02 08:56 CST: 1,998 stars, 434 forks, MIT, 3,257 commits, created 2026-10-21T00:35:31Z.
- Upstar: #1 in 24-hour growth (+1,279, Jan 1 21:52 UTC); #3 for the week Dec 26–Jan 1 (+1,961).
- Released 2026-12-29 by Hindsight, v0.1.1.
- X: no verifiable hot original post found, recorded as such.

## 抖音文案
- 标题：AI别只干活，要对结果负责
- 正文：Flywheel 是 Hindsight 刚发布的开源 AI 团队系统：给团队一个业务结果长期负责，队长定目标写计划、你批准才招人，实验到期带回决定，复盘存进团队自己的记忆库，下次先想起上次为什么失败。发布 4 天涨到 1,998 星，单日涨幅第一。源码在 hindsightai/flywheel。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AIAgent #效率工具

## YouTube 文案
- Title: Make AI Own the Outcome, Not Just the Task — 1,998 Stars in 4 Days
- Description: Flywheel by Hindsight is a memory-first operating system for AI teams. Give a team one business outcome, approve its plan and hires, and let experiment reviews land in the team's own memory bank so it recalls why past attempts failed before deciding next. Source: hindsightai/flywheel.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #Codex

## Video & publishing

- X: https://x.com/ITopSkills/status/2139166635717992711
- YouTube: pending (authorization expired, re-authorization needed)

*From the 2027-01-02 daily report; stars measured on the recommendation day. Ep. 71, 71 straight days since 2026-10-24.*
