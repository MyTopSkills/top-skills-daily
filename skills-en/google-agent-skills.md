# Ep. 18 · Google Agent Skills (2026-11-10)

**Repository:** https://github.com/google/skills
**Category:** Official Collections & Specials
**Date:** 2026-11-10

**Summary:** Google's official collection of 190+ Agent Skills — one command installs them into your AI agent, and Google Cloud work gets done the official way.

> Note: this is not a brand-new repo from this week — it was created in March 2026 and released with Google Cloud Next 2026. But it is one of the hottest skills of the past week: +1,799 stars in 7 days, #3 on GitHub's daily Trending. Per rule 6 of this series, we pick the hottest skill of the last two weeks, and state the reason here.

## Why this pick

- **Stars (measured live on the GitHub repo page, 2026-11-10 00:56 UTC): 23,775 stars and 1,989 forks**; license Apache-2.0; most recent push 2026-11-09.
- **Growing fast:** +1,799 new stars in the last 7 days (reporadar, 2026-11-08 data); +449 stars on 2026-11-08 alone, reaching #3 on GitHub Trending's daily ranking; 30 trending appearances in total.
- **The climb:** 15,000 stars at launch, past 21,000 about two months later (Google Cloud official blog, late October 2026 data), and 23,775 by 2026-11-10.
- **Official enough:** the publisher is Google itself — the 190+ skills in the repo are written by Google's product teams; there are also 7 sister repos (Agent Development Kit, Android, Dart, Firestore, Flutter, Google Maps Platform, and advanced Cloud Storage skills).
- **The community is pushing it too:** a hot dev.to article on 2026-11-08, "Don't Write More Prompts. Install These 10 Trending 'Skills' Instead", ranks it #4 among the week's ten hottest skills; several tracking sites (tolsai, digisoulhub) wrote dedicated intros on Nov 7–8.
- **Why this one instead of the week's other hot picks:** the week's other fast climbers were mostly single-point methodology collections or series already covered (mattpocock/skills in Episode 15, unslop in Episode 9); google/skills is the benchmark of the "official skill library" category — the only mega skill library maintained by a cloud vendor through a productized process, with a public skill-production pipeline worth explaining — which makes it a good episode.

## What it does

google/skills solves a core problem: **when an AI agent does Google Cloud work, it often makes up commands and steps from "memory"** — wrong gcloud flags, outdated API usage, troubleshooting by guessing. Google's fix is to write the official way into skills and have the agent follow them:

- **190+ skills covering the whole family:** getting started (Google Cloud onboarding, IAM auth, Foundation Builder), multi-product solutions (decomposing cloud adoption, deploying AI agents, RAG enterprise search, hybrid search), AI/ML (the full Agent Platform set, Gemini API, Genkit in four languages, BigQuery AI), infrastructure (about 40 GKE skills: building clusters, autoscaling, troubleshooting, cost optimization), databases and analytics (BigQuery, AlloyDB, Spanner, Cloud SQL), developer tools (the gcloud CLI skill, Cloud Build), management tools (monitoring alerts, logging, cost analysis), the Well-Architected Framework's six pillars, security and identity (SecOps, IAM, Security Command Center), web/app hosting (Cloud Run, Firebase), advertising (Google Ads API, mobile ads SDK), and more.
- **The gcloud skill is the archetype (v1.0.3, verified in the repo):** it states a hard rule at the top of its SKILL.md — all prior knowledge of gcloud commands and flags is treated as "outdated and prone to hallucination", and **you must run `gcloud help <leaf_command>` to verify leaf-level syntax before giving a command or writing a plan**; a parent-level help doesn't count, and web search may not be used as a substitute. That is the difference between an "official skill" and an ordinary prompt: it doesn't just tell you how — it first blocks the agent from making things up.
- **Skills are products, not docs:** the Google Cloud official blog states this principle plainly — docs are written for humans, while skills drive an agent's reasoning loop, tool selection, and execution path; one wrong sentence in a skill can make an agent call the wrong flag, loop forever, and waste tokens. So every change is treated like a product release.
- **Six automated gates + human approval (the pipeline published on the official blog):** every change to the internal repo triggers CI/CD: ① structure compliance (directory, file inventory, categories) ② skill linter (frontmatter, naming, Markdown rules) ③ semantic versioning (behavior changes must bump the version; new skills start at 1.0.0) ④ evaluation suite (a fresh evaluation report must be attached, comparing agent performance with and without the skill) ⑤ link checks (relative links checked on PR, full external sweep with lychee every Monday) ⑥ AI reviewer agent (a dedicated review skill reviews the skill) — and only after all of them pass does a human expert (usually the domain expert for that skill) give final approval before it syncs to GitHub.
- **Where determinism ends and judgment begins:** the AI reviewer agent enforces one rule — strict command sequences, JSON parsing, and deployment steps must live in executable `scripts/`, with Markdown instructions kept only for things that need judgment (choosing an architecture, diagnosing logs, synthesizing code); scripts must be non-interactive (parameters via flags/environment variables, with `--help`, destructive operations behind `--dry-run` or a confirmation flag, structured data to stdout, errors to stderr).
- **Install once, use everywhere:** supports three plugin forms — Claude Code, Codex, and Antigravity CLI; or install with one skills-CLI command, pick skills as needed, and install per project or globally; updates use `npx skills update` with no automatic background updates — the developer decides the version, and key skills can be pinned to a known-good version for reproducible behavior.

## Typical use cases

1. **Starting on the cloud:** a new project going to Google Cloud for the first time follows the official flow with the "Onboarding + Foundation Builder + IAM auth" trio to lay the groundwork, instead of assembling an outdated config from memory.
2. **GKE troubleshooting:** a NotReady node, a TPU slice that won't build, a Pod stuck in repair — the repo has 20+ GKE troubleshooting skills, matched by symptom, following the official diagnostic path.
3. **Deploying an AI agent:** the Agent Platform skill series (deployment, evaluation flywheel, RAG Engine, model fine-tuning, alert configuration) turns an agent from a demo into a maintainable production service.
4. **Checking the bill and saving money:** the GKE cost-analysis + cost-optimization skills find what's burning money and how to cut quotas, much faster than reading bills by hand.
5. **Security and compliance audits:** the SecOps skill series (alert triage, threat hunting, incident investigation, detection coverage) + IAM troubleshooting and remediation orchestration — the agent follows official flows to check logs, review permissions, and close gaps.

## Architecture

Google's official skills use a three-layer progressive disclosure architecture (L1/L2/L3), the standard form of the Agent Skills spec (Google Cloud official blog, "Behind the scenes" series):

- **L1 metadata layer:** YAML frontmatter at the top of SKILL.md (`name`, `description`, version, and more) — the agent uses this compact summary for discovery and routing, deciding whether to load the skill after reading only a few dozen words.
- **L2 core instruction layer:** the SKILL.md body, which must stay compact (under 500 lines), with a workflow overview, decision trees, and guardrail rules. The agent loads this layer only after being triggered.
- **L3 reference layer:** detailed API references, schemas, and tables live in a `references/` directory (flat structure required, no chained references: a "two-hop" chain like SKILL.md → reference file → another reference file gets blocked by the reviewer agent, because tests show agents often stop before the second hop).

```
User request
      │  the agent reads the L1 frontmatter (name + description) to route
      ▼
  Matching skill → load the L2 SKILL.md (<500 lines: flow + decision tree + guardrails)
      │  read L3 references/ on demand when details are needed (single hop, flat)
      │  deterministic operations → run the scripts/ (non-interactive, --dry-run)
      ▼
  Execute the official way: gcloud / BigQuery / GKE / Gemini API…
```

The skill production pipeline (published on the official blog): author submits a change → CI/CD triggers → structure compliance → linter → semantic-version check → evaluation suite check → link check → AI reviewer agent → human expert approval → sync to the public GitHub repo; every Monday, lychee sweeps all external links to prevent drift.

The official architecture diagram (L1/L2/L3 progressive-disclosure whiteboard, from the Google Cloud official blog — direct link verified):

![Google Agent Skills' L1/L2/L3 progressive-disclosure architecture (Google Cloud official blog image)](https://storage.googleapis.com/gweb-cloudblog-publish/images/skills_progressive_disclosure_whiteboard.max-800x800.jpg)

The repo README itself has no architecture or flow diagram (the README is a skill catalog); the image above is the official blog's illustration of the same architecture. Also included is the official blog's star-growth chart (same source, direct link verified):

![Google Agent Skills star-growth chart (Google Cloud official blog image)](https://storage.googleapis.com/gweb-cloudblog-publish/images/google_skills_star_history_CVeg34U.max-800x800.png)

## Install & usage

```bash
# Install in one line (prompts you to pick skills, target agent, and install scope)
npx skills add google/skills

# Update installed skills to the latest version (and clean up outdated ones)
npx skills update
```

Plugin forms (from the README):

```bash
# Claude Code
claude plugin marketplace add google/skills
claude plugin install <plugin>@google-plugins

# Codex
codex plugin marketplace add google/skills
# then install from the /plugins browser

# Antigravity CLI
agy plugin install https://github.com/google/skills/<plugin-path>
```

Once installed, just tell the agent what you need — for example: "deploy this service to Cloud Run the official way", "this GKE node is NotReady, help me troubleshoot", "optimize this slow query with BigQuery". gcloud tasks trigger the mandatory `gcloud help` syntax check before anything runs.

---

## Source & links

- Repo: https://github.com/google/skills
- Official intro (Google Cloud blog): https://cloud.google.com/blog/topics/developers-practitioners/behind-the-scenes-two-months-later-how-we-ship-google-agent-skills-like-products
- License: Apache-2.0 (measured on the repo page, 2026-11-10)
- Language: mostly Python (repo language stats); the skills themselves are Markdown + scripts; Node.js needed (for npx install)

## Douyin copy

- 标题：谷歌官方技能库，7 天涨 1800 星？
- 正文：Google 官方出的 190 多个 Agent Skills，一条命令装进你的 AI agent，干谷歌云的活全按官方做法来，gcloud 命令再也不瞎编。源码免费：github.com/google/skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #GoogleSkills #谷歌云

## YouTube copy

- Title: Google's Official Skill Library — +1,800 Stars in 7 Days? | Top Skills Daily Ep. 18
- Description: Google's official Agent Skills: 190+ skills for Google Cloud, Gemini, GKE and BigQuery — one command installs them all, and your agent does Google Cloud work the Google way. The gcloud skill even forces a syntax check before any command. Source code: github.com/google/skills — install with: npx skills add google/skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #GoogleSkills #GoogleCloud

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-10) and keep growing — check the repository page for live numbers.*
