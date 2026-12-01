# Ep. 26 · Claude-BugHunter (2026-11-18)

**Repository:** https://github.com/elementalsouls/Claude-BugHunter
**Category:** Security & Auditing
**Date:** 2026-11-18

**Summary:** 83 skills packed into Claude Code — from recon, finding bugs, and validating them to writing the disclosure report, turning one authorized bug hunt into a disciplined six-step process.

## Why this pick

- **#1 on GitHub Trending daily today (measured 2026-11-18):** Ranked 1st on the day's trending list, with nothing ahead of it, followed by last30days-skill, Alibaba's open-code-review, Tencent's LoopForge, and others.
- **Stars (measured on the GitHub repo page, 2026-11-18 00:56 UTC): 9,296 stars, 1,357 forks**; code under the MIT license, content under CC BY 4.0; created 2026-05-05, 339 commits.
- **One of the fastest star gainers on the whole site today:** ghtrends.dev, using GitHub's official star history, counted +1,252 stars in a single UTC day on 2026-11-17; +3.7k stars this week (gitofanton, as of Nov 17 23:32 UTC); the GitHub trending page showed "1,072 stars today" the same day.
- **A major recent update, not an old repo going viral again:** The v3 community expansion added 20+ framework/scenario skills (of the 83 skills, 55 are original, 20 are community v3, 8 come from upstream), and the enterprise perimeter attack layer, Burp MCP integration, and the `cbh` CLI only reached their complete form in this generation.
- **A new track for the series:** Ep. 1's Cloudflare security-audit was "audit your own code"; this one is the reverse — "find bugs in other people's systems, earn bounties, do red teaming". Same security theme, but completely different methods and outputs — no overlap.
- **The red line first:** This is an offensive security tool, only for targets you own or have written authorization for (assets in scope in a bounty program, a penetration-test authorization letter, CTFs, your own infrastructure). The repo README devotes a whole section to authorization and the 7-question validation gate, and explicitly excludes 0-day weaponization, post-exploitation tooling, and malware development. This report states that line first, then the features.

## What it does

Claude-BugHunter solves one core problem: **most people doing security with Claude either have one vague "security" prompt, or a collection of 30 disclosed reports they re-read before every engagement — neither survives a second target.** This skill set codifies the working experience of front-line hunters and red teamers into skill packs Claude loads automatically by topic: you describe what you're testing in plain language, and the matching skill loads itself — no need to call skills by name.

- **83 skills, auto-loaded by topic (counted from the README):** 58 `hunt-*` hunting skills, 10 enterprise platform attack skills, 6 reporting and validation skills, 5 recon and OSINT skills, 4 methodology and mindset skills; plus 15 slash commands (`/hunt`, `/recon`, `/triage`, `/validate`, `/report`, and more).
- **58 `hunt-*` skills, drawn from 681 disclosed reports:** Detection patterns, payloads, bypass tables, and chaining templates distilled from disclosed HackerOne reports, covering 24 core vulnerability classes: XSS (174 reports), RCE (67), LFI (31), IDOR (26), SSRF (15), SQLi (12), OAuth (19), GraphQL (12), JWT crypto, RAG vector stores, CAPTCHA bypass, and more; 433 reports are cited one by one and auditable. This isn't an abstract OWASP Top 10 — these are chaining templates triagers actually paid for.
- **Enterprise perimeter attack layer (10 skills, 2024–2026 CVE chains):** M365/Entra ID full chain (user enumeration, smart lockout math, conditional access bypass, ROPC, SAML SSO), Okta (push fatigue, FastPass abuse), vCenter (CVE-2021-21972 → CVE-2024-37085), enterprise SSL VPN (Cisco / Fortinet / Citrix / Palo Alto / Pulse / SonicWall / F5), cloud IAM depth (AWS/Azure/GCP STS chains, IMDS, cross-account confused deputy), Android APK and iOS red-team pipelines, supply-chain recon.
- **6-phase workflow (docs/architecture.md):** SCOPE → RECON → HUNT → VALIDATE → CAPTURE → REPORT; you can join mid-flow from any phase. Each phase has a defined skill table, tools, and deliverables.
- **7-question validation gate (`triage-validation`):** A hard bar before submitting — can an attacker exploit it right now with a real HTTP request? Is the impact on the planned acceptance list? Is the asset in scope? Does it need privileges the attacker can't get? Is it known behavior? Can the impact be proven, not just "theoretically possible"? Is it on the never-submit list? One NO kills it — move on to the next. That one discipline is the difference between a high-output hunter and noise.
- **Evidence hygiene (`evidence-hygiene`):** Sanitize before screenshotting — mask Cookie fields, black-bar victim PII, scrub HAR files, order screenshots, rotate credentials after submitting. The README's "why this exists" section is candid: these are the mistakes made in early real engagements (a screenshot that leaked a Cookie, a victim's PII exposed).
- **Reports routed per platform:** Four templates for HackerOne / Bugcrowd (VRT-aware severity, out-of-scope rebuttals) / Intigriti / Immunefi, with CVSS 3.1 + 4.0; red teams get a separate client-delivery format (50KB+ MD + DOCX, screenshots embedded).
- **One install, five agent hosts:** Skills are plain standard SKILL.md files, loadable by Claude Code, OpenCode, OpenAI Codex CLI, Hermes Agent, and Google AntiGravity; `install.sh --all --burp-mcp` installs to every host directory at once and wires up Burp MCP. Burp MCP lets Claude read and replay HTTP traffic from Burp's proxy history directly, instead of you pasting curl commands into chat by hand.
- **`/hunt` scaffolding + `cbh` CLI:** `hunt <target>` generates a `~/Targets/<target>/` task folder in one command (scope.md, findings/, evidence/, submissions.txt, notes.md); `cbh` is a native terminal runner that orchestrates recon, triage, validation, and reporting.
- **Proven in real engagements:** Polished by the author in authorized bounty and red-team work, and also validated on public training platforms like DVWA, OWASP Juice Shop, Hacker101, and testphp.vulnweb.com.
- **Note on Anthropic's runtime limits:** The README warns that Anthropic models by default block requests for "exploit development or offensive security tooling" — for authorized offensive work, apply for the free Cyber Verification Program (CVP) to adjust the guardrails; on Opus 5 some high-risk requests also silently fall back to Opus 4.8. Don't reword offensive tasks as defensive ones to dodge the classification — apply for CVP instead.

## Typical use cases

1. **Day one of a bounty hunt:** Take a HackerOne target, let `hunt` scaffold the task folder, parse the program page into scope.md, run external recon to rank the attack surface, then work through the `hunt-*` skills one vulnerability class at a time.
2. **Testing a suspicious parameter:** You see `/api/users/{id}/orders` in JS — say in one sentence "test IDOR with two test accounts" and `hunt-idor` walks you through the detection pattern, payloads, and two-account verification.
3. **Hitting the enterprise perimeter:** For an external red team against M365/Entra, Okta, SSL VPN, or vCenter, follow the platform skills along the 2024–2026 CVE chains, then use `cloud-iam-deep` after getting credentials to judge how far you can escalate.
4. **The pre-submission gate:** Before reporting something you think is a bug, run `/triage` — the 7-question validation gate is a single-vote veto; only report it if it passes, saving the time triagers take to bounce it back and protecting your signal rate.
5. **Auditing your own code and assets:** Defensive scenarios work too: run an OWASP Top 10 review over a repo you own, fix the bugs, and let `evidence-hygiene` make sure screenshots and HAR files don't leak sensitive information.

## Architecture

The repo README has no embedded architecture diagram, but `docs/architecture.md` has three official architecture diagrams (measured 2026-11-18, links working):

- Architecture overview (6 phases × 83 skills mapped): https://github.com/elementalsouls/Claude-BugHunter/raw/main/docs/assets/architecture-overview.svg
- Three-layer capability stack (methodology + recon → hunting arsenal → reporting and delivery): https://github.com/elementalsouls/Claude-BugHunter/raw/main/docs/assets/capability-map.svg
- Engagement pipeline diagram (with the validation gate's 4 branch outcomes PASS / KILL / CHAIN-REQUIRED / DOWNGRADE): https://github.com/elementalsouls/Claude-BugHunter/raw/main/docs/assets/engagement-flow.svg

Transcribed from the text structure of `docs/architecture.md` — no image links invented:

- **Methodology layer (Think):** `bb-methodology` + `redteam-mindset` — a 5-phase non-linear workflow, a critical-thinking framework, and red-team operator discipline; it decides "how to think".
- **Hunting layer (Hunt):** 58 `hunt-*` skills (one per vulnerability class) + 8 enterprise platform attack skills; it decides "what to look for and how to look".
- **Recon layer (Recon):** `offensive-osint` (15 sets of probes / regexes / dork arsenals), `web2-recon` (subdomain enumeration, host discovery, URL crawling), `recon-scope-triage` (confirm authorization and de-duplicate before acting).
- **Delivery layer (Ship it):** `triage-validation` (7-question validation gate) + `report-writing` / `bugcrowd-reporting` / `redteam-report-template` + `evidence-hygiene` (evidence sanitization); it decides "what can be reported, how to write it, and how to handle the evidence".
- **Integration layer:** Burp MCP (read/replay proxy traffic), `hunt` scaffolding (task folders), `cbh` CLI (orchestrator), HackerOne API (refreshing skill content from newly disclosed reports via `public-skills-builder`).
- **Scope boundaries are part of the design:** Internal AD attacks, C2 frameworks like Cobalt Strike, post-exploitation and persistence, AMSI/EDR bypass, iOS/hardware/ICS, and binary exploitation are explicitly excluded — those belong to a different skill pack, and the README would rather say so up front than let you discover it mid-engagement.

```
Your target ──▶ SCOPE: hunt scaffolds the task folder, parses the program page into scope.md
                     │
                     ▼
        RECON: subdomain enumeration → live hosts → tech fingerprinting → prioritize
                     │
                     ▼
        HUNT: auto-load hunt-* skills by topic (XSS / SSRF / IDOR / RCE…)
              │   Enterprise perimeter: M365 / Okta / VPN / vCenter CVE chains
                     ▼
        VALIDATE: 7-question validation gate — one veto kills it (PASS / KILL / needs a chain / downgrade)
                     │
                     ▼
        CAPTURE: sanitize screenshots, mask Cookies, black-bar PII, scrub HAR files
                     │
                     ▼
        REPORT: H1 / Bugcrowd / Intigriti / Immunefi templates + VRT severity
```

## Install & usage

```bash
# Option A — Claude Code plugin (recommended), inside Claude Code:
/plugin marketplace add elementalsouls/Claude-BugHunter
/plugin install claude-bughunter@elementalsouls
# All 83 skills + 15 commands load under the claude-bughunter: namespace, no file copying

# Option B — copy install (macOS / Linux):
git clone https://github.com/elementalsouls/Claude-BugHunter.git
cd Claude-BugHunter
bash scripts/install.sh            # Claude Code only
bash scripts/install.sh --all --burp-mcp   # all five hosts + Burp MCP
# Windows: pwsh ./scripts/install.ps1 (-All -BurpMcp)

# cbh CLI (native terminal runner, installed separately):
pipx install git+https://github.com/elementalsouls/Claude-BugHunter

# Getting started (just say it in plain language after installing, no need to call skills by name):
# > Testing acme.com — an in-scope HackerOne target. Run recon and rank the surface.
# Claude auto-loads web2-recon, offensive-osint, bb-methodology…
```

- **Note:** Only test targets you own or have written authorization for; before doing authorized offensive work, apply for Anthropic's free Cyber Verification Program (CVP) first — don't reword requests to dodge the model's guardrails.

---

## Source & links

- Source repo: https://github.com/elementalsouls/Claude-BugHunter
- Architecture doc: https://github.com/elementalsouls/Claude-BugHunter/blob/main/docs/architecture.md
- Install guide: `INSTALL.md` in the repo; usage guide: `USAGE.md` in the repo
- License: code MIT, content CC BY 4.0 (measured on the repo page, 2026-11-18)
- Author: Sachin Sharma (ElementalSoul), Bug Hunting & GenAI Security Research; sister project Claude-OSINT

## Douyin copy

- 标题：让 Claude 帮你挖漏洞？先过 7 道关
- 正文：Claude-BugHunter 把 83 个漏洞狩猎技能装进 Claude：58 个 hunt 技能覆盖 24 类漏洞，打法来自 681 份真实赏金报告，侦察、验证、上报六步走完。只测有授权的目标，源码：github.com/elementalsouls/Claude-BugHunter。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #网络安全 #ClaudeCode
- 发布由用户手动操作。

## YouTube copy

- Title: Turn Claude into a Bug Hunter? 83 Skills, #1 on GitHub Trending | Top Skills Daily Ep. 26
- Description: Claude-BugHunter packs 83 bug-hunting skills into Claude Code: 58 hunt skills across 24 vulnerability classes, distilled from 681 disclosed HackerOne reports, with a 6-phase workflow and a 7-question validation gate. Only test targets you're authorized to test. Source code: github.com/elementalsouls/Claude-BugHunter
- Tags: #TopSkillsDaily #AIAgent #OpenSource #CyberSecurity #ClaudeCode
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2122862650472407143) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-18) and keep growing — check the repository page for live numbers.*
