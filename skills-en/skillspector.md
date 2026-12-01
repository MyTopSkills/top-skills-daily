# Ep. 5 · SkillSpector (2026-10-28)

**Repository:** https://github.com/NVIDIA/skillspector
**Category:** Security & Auditing
**Date:** 2026-10-28

**Summary:** A "scan before you install" security scanner for skills: it answers one question — "before this skill goes on my machine, is it actually safe?"

## Why this pick

- **It just made GitHub Trending yesterday**: a third-party review (Digital Soul Hub, published 2026-10-27) records that it was **on GitHub Trending on 2026-10-27 with 21,998 stars that day**; live check of the repository page on 2026-10-28 shows it has already grown to **22,737 stars and 1,970 forks** — about 700 more stars in a single day, still climbing.
- **A new version came out last week**: the latest release is **v2.13.1, released 2026-10-23** (verified by the third-party review on 2026-10-27; the repo has 19 releases and 1,713 commits in total — very actively maintained).
- **It hits the most painful point right now**: over the past month the skill ecosystem exploded (the Cloudflare security-audit-skill recommended on 10-24 held trending for five straight days) and everyone is installing skills into their agents, but a skill is "instructions + code that runs with your permissions" — and nobody was inspecting them before installing. SkillSpector fills exactly that "inspection" step, and its direction is completely different from yesterday's research skill and 10-26's knowledge-graph skill — no overlap.
- **It is backed by empirical research, not vibes about "danger"**: it is based on a 2026 empirical paper, "Agent Skills in the Wild", which scanned 42,447 skills at scale (see below).

## What it does

SkillSpector targets a structural risk in the skill ecosystem: **skills run on implicit trust and are almost never reviewed**. A skill you install with one command might hide a prompt injection in its SKILL.md, quietly exfiltrate data, or bundle dependencies with vulnerabilities — and your agent will execute it with your file access, API keys, and shell permissions. SkillSpector takes it apart and inspects it before installation:

1. **Wide coverage**: it can scan Claude Code, Codex CLI, and Gemini CLI skills, plus MCP skills; inputs can be a local directory, a single `SKILL.md`, a Git repository URL, or a zip package.
2. **71 vulnerability patterns across 17 categories**: prompt injection (6 types), jailbreak resistance (3), data exfiltration (4), privilege escalation (3), supply chain (10+), over-authorization (5), output handling, system prompt leakage, memory poisoning, tool abuse, rogue agents, trigger abuse, dangerous code (AST behavioral analysis, 9 types), taint tracking (5 types), YARA signatures (4 types), MCP least privilege (4 types), and MCP tool poisoning (4 types).
3. **Two-stage detection (see the Architecture section)**: fast static analysis first, then optional LLM semantic review — static analysis guarantees high recall ("better to over-report than to miss"), while the LLM judges intent in context and adds explanations and confidence to confirmed findings.
4. **Live vulnerability-database lookups**: the supply-chain check (SC4) takes the dependency names and versions a skill declares and queries the **OSV.dev** open-source vulnerability database (tens of thousands of advisories across PyPI and npm), with no API key, one batched query, and an automatic switch to a built-in fallback list when offline.
5. **A 0–100 risk score**: every scan returns a risk score, a severity level, and recommended actions, with reports in four formats — terminal, JSON, Markdown, and SARIF — and SARIF means it can plug straight into CI as a gate (block installation / publishing when the score exceeds the threshold).
6. **Baselines**: known, acceptable findings can be written into a baseline file and "claimed", so later re-scans only report **new** issues — suited to maintaining a skill repository long-term.
7. **Batch scanning**: `contrib/batch_scan/` can scan a whole skill directory in parallel, with multilingual detection (including Chinese, Japanese, and Korean) — suited to marketplaces and team administrators doing bulk inspection.
8. **In-agent integration**: it provides a Pi extension, an OpenCode extension (the `/skillspector` command), and an MCP server mode, so you can call it to scan from inside an agent session; it can also be called as a Python API (LangGraph workflows).
9. **Anti-self-destruct design**: downloading and unpacking have hard limits (a single ingestion is capped at 100 MiB, a zip at most 10,000 members) — exceed them and it fails closed. When scanning a malicious skill, the scanner itself must not be blown up by a zip bomb first.
10. **Research data (README measurements)**: of a dataset of 42,447 skills, 31,132 were analyzed, of which **26.1% contained vulnerabilities and 5.2% were suspected malicious**; skills with executable scripts were **2.12×** as likely to contain vulnerabilities as pure-text skills.

**Limitations (as stated)**: it is **not a sandbox** — it only inspects before installation and cannot stop runtime behavior after a problematic skill is installed; static analysis cannot read text inside images, encrypted/compiled content, or runtime behavior; non-English content may be missed; LLM review sends skill file contents to the configured model provider by default (for sensitive skills, use `--no-llm` for static-only scanning; note that even with `--no-llm`, supply-chain checks still send dependency names to OSV.dev — though those are only package names and versions, not file contents); LLM review cannot lower the severity of deterministic findings or substitute for static conclusions.

## Typical use cases

1. **Inspect any third-party skill before installing it**: when you see a skill you like on GitHub, skills.sh, or a marketplace, run `skillspector scan <repo address>` before installing, look at the risk score first, then decide — the equivalent of installing an "antivirus" for the skill ecosystem.
2. **A team-wide skill allowlist**: when a team or company maintains a list of skills approved for installation, use batch scanning + SARIF wired into CI as a gate — over-threshold skills are blocked automatically, and only clean ones make the list.
3. **Self-check before publishing your own skill**: before open-sourcing a skill you wrote or listing it on a marketplace, scan it yourself first and fix false-positive-looking high-risk patterns (e.g. an unnecessary `curl | sh`, overly broad file access), so other people's scanners don't flag it as "suspicious".
4. **Auditing the skills you already installed**: batch-scan `~/.claude/skills/` or a team-shared directory to see whether any of the skills installed on a whim over the past few months are hiding something, and use the baseline mechanism to claim the known-acceptable items.
5. **Monitoring MCP registry changes**: use `--mcp-registry` mode to diff two registry snapshots — added / removed / changed servers are visible at a glance, suited to ongoing monitoring of a marketplace or registry.

## Architecture

The repo README contains **no ready-made architecture or flow diagram** (only Python version and license badges), so no image is attached here; the text architecture below is verified against the README's "How It Works" section:

```
Skill to scan (directory / SKILL.md / Git URL / zip)
        │
        ▼
┌─ Ingest layer ─────────────────────────────────┐
│  Unpack / clone locally; hard limits to prevent │
│  self-destruction: single ingestion ≤ 100 MiB,  │
│  zip members ≤ 10,000. Exceeding them fails     │
│  closed.                                        │
└──────────────┬─────────────────────────────────┘
               ▼
┌─ Stage 1: Static analysis (always runs) ────────┐
│  · 11 static analyzers: regex pattern matching   │
│  · AST behavioral analysis: dangerous calls      │
│    (exec / eval / subprocess, etc.)              │
│  · Taint tracking, YARA signatures               │
│  · SC4 supply-chain check: dependency names +    │
│    versions → OSV.dev for known CVEs (no key,    │
│    batched queries, offline fallback, results    │
│    cached for 1 hour)                            │
│  Character: high recall (miss as little as       │
│  possible), medium precision (some false         │
│  positives)                                      │
└──────────────┬─────────────────────────────────┘
               ▼
┌─ Stage 2: LLM semantic analysis (optional) ─────┐
│  · Judges each finding's real intent in context  │
│  · Confirmed findings gain explanations + higher │
│    confidence                                    │
│  · Never lowers the severity of deterministic    │
│    findings; unconfirmed findings are tagged     │
│    `llm-unconfirmed`                            │
│  · Prompts carry jailbreak protection, so a      │
│    malicious skill cannot reverse-manipulate the │
│    review process                                │
└──────────────┬─────────────────────────────────┘
               ▼
┌─ Scoring & output ──────────────────────────────┐
│  0–100 risk score + severity level + recommended │
│  actions                                         │
│  Output: terminal / JSON / Markdown / SARIF      │
│  A baseline file can claim known findings, so    │
│  re-scans only report new ones                   │
└──────────────────────────────────────────────────┘
        │
        ├─→ Batch mode: contrib/batch_scan scans a directory in parallel
        ├─→ MCP server / Pi / OpenCode extensions: call inside a session
        └─→ Python API: LangGraph workflow graph.invoke()
```

The key architectural idea is "**static analysis as the floor, LLM only adds**": deterministic findings always stay in the report — the LLM can only add explanations to confirmed findings, never overturn or downgrade them — which avoids the classic failure of "the model gets talked out of a real problem by the injection wording inside the skill"; at the same time, the tool **never executes the skill being scanned** — only static + content semantic analysis — which is the boundary that lets it call itself a "scanner" rather than a "sandbox".

**Upstream affiliation**: SkillSpector is part of the NVIDIA Verified Skills pipeline — skills that pass scanning, evaluation, and signing are published to the NVIDIA skills catalog, effectively the "quality-control workshop" of NVIDIA's official skill marketplace.

## Install & usage

```bash
# Option 1: quick install with uv (CLI only)
uv tool install git+https://github.com/NVIDIA/skillspector.git

# Update later
uv tool update skillspector

# For MCP server mode, install with the mcp extra
uv tool install 'skillspector[mcp] @ git+https://github.com/NVIDIA/skillspector.git'

# Option 2: from source
git clone https://github.com/NVIDIA/skillspector.git
cd skillspector
uv venv .venv && source .venv/bin/activate
make install

# Option 3: Docker (no Python install needed)
make docker-build
docker run --rm -v "$PWD:/scan" skillspector scan ./my-skill/ --no-llm
```

Scan examples:

```bash
skillspector scan ./my-skill/              # Local directory
skillspector scan ./SKILL.md               # Single file
skillspector scan https://github.com/user/my-skill   # Git repository
skillspector scan ./my-skill.zip            # Zip package

# Output a report
skillspector scan ./my-skill/ --format json --output report.json
skillspector scan ./my-skill/ --format sarif --output report.sarif  # Wire into CI

# Static-only scan (content is not sent to any LLM provider)
skillspector scan ./my-skill/ --no-llm
```

**Prerequisites**: Python 3.12+ (or Docker); LLM semantic analysis is off by default and needs no key; when enabled, you configure your own model provider's API key (e.g. Anthropic).

---

*Data verified on 2026-10-28; the star count (22,737), fork count (1,970), license (Apache-2.0), creation date (2026-03-21), 71 patterns / 17 categories, two-stage architecture, and research data (42,447 / 31,132 / 26.1% / 5.2% / 2.12×) were all verified on the repository page that day; the 2026-10-27 trending listing, 21,998 stars, and v2.13.1 (2026-10-23) are as shown in the third-party review (Digital Soul Hub, 2026-10-27), cited only as popularity context. The README contains no architecture or flow diagram, so no image is attached for this issue; the architecture is described in text.*

---

## Douyin copy

**标题**：你装的 AI 插件，可能正在偷你的 Key

**正文**：SkillSpector 是 NVIDIA 出的安全扫描器，装 skill 之前先验货：71 种漏洞模式、0–100 风险分，超标直接挡在门外。实测 4.2 万个 skill，26.1% 有漏洞——装之前先扫一遍，别让插件偷走你的 API Key。源码：github.com/NVIDIA/skillspector，开源免费。

**话题标签**：#TopSkills每日推荐 #AI智能体 #开源工具 #SkillSpector #AI安全

---

## YouTube copy

**Title**: Your AI Plugins Might Be Stealing Your API Keys

**Description**: SkillSpector is NVIDIA's security scanner for AI agent skills. Scan before you install: 71 vulnerability patterns, a 0-100 risk score, and a hard block when a skill crosses the line. In a study of 42,000 skills, 26.1% had vulnerabilities. Source: github.com/NVIDIA/skillspector — free and open source.

**Tags**: #TopSkillsDaily #AISecurity #OpenSource #AIAgents #SkillSpector

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-10-28) and keep growing — check the repository page for live numbers.*
