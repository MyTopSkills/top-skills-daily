# Ep. 1 · security-audit (2026-10-24)

**Repository:** https://github.com/cloudflare/security-audit-skill
**Category:** Security & Auditing
**Date:** 2026-10-24

**Summary:** Turn your coding agent (Claude Code / Codex, etc.) into a security auditor: multiple isolated sub-agents run a six-phase audit, and every "suspected vulnerability" is handed to a different, independent agent to try to disprove — only conclusions that survive scrutiny are output, in machine-readable form.

> Note on this issue: today's pick is the fastest-rising skill of the last two weeks, not a brand-new release.
> Cloudflare's `security-audit-skill` repository was created on 2026-06-18, but its stars exploded over the past ~two weeks:
> it topped GitHub Trending on October 22 (source: digisoulhub.com, October 23).
> Live data from the repository page today (2026-10-24): 42,154 stars / 2,633 forks / 160 watchers,
> versus ~25.6k on October 21 (source: explainx.ai) and 38,827 with +2,979 in a single day on October 22
> (source: digisoulhub.com) — roughly 16,000 new stars in about three days.
> The Hacker News discussion thread has ~210+ points (sources: smartscope.blog, explainx.ai).
> Per the column's rules, when no more worthy new skill appears on a given day, the hottest one from the last two weeks is picked; noted here for transparency.

## Why this pick

- **Top GitHub heat**: it topped GitHub Trending on October 22, gaining 2,979 stars that day (source: digisoulhub.com); as of 2026-10-24 the repository page shows 42,154 stars and 2,633 forks.
- **Hot community discussion**: the Hacker News thread has ~210+ points; from October 16–23 several tech outlets (fireup.pro, aifrontier.co.jp, dennysentinel.com, dev.to, and others) covered and analyzed it.
- **From a big name, battle-tested**: this is the starting point of Cloudflare's security AI research team's internal vulnerability discovery harness — the same skill of around 450 lines that, within 6 weeks, they grew into a multi-stage, fleet-scale system continuously scanning 128 internal repositories (sources: the repo README; Cloudflare's engineering blog "Build your own vulnerability harness").
- **Hits a real pain point in its methodology**: the most common problems with AI audits are hallucinations and false positives, and this skill's core design — "the agent that finds a finding is never the agent that verifies it" — takes direct aim at that chronic issue.

## What it does

This is a skill package following the Agent Skills standard (SKILL.md). Once installed, when you tell your agent "security audit this codebase" (or trigger phrases like "find vulnerabilities" or "do a penetration test"), the agent automatically loads and runs a six-phase audit flow:

1. **Reconnaissance**: map the codebase architecture, trust boundaries, and input surface, producing `architecture.md` and a deterministic coverage ledger, `coverage-ledger.json`.
2. **Coverage-led hunting**: dispatch independent "hunter" agents from the ledger, one per item, to find vulnerabilities; a "coverage critic" agent specifically looks for what the hunters missed.
3. **Candidate validation**: every suspected vulnerability is handed to a **brand-new verifier agent to try to disprove it** — "the agent that checks a conclusion is never the one that found it."
4. **Structured output**: conclusions are written to `findings.json`, each in one of three states: `confirmed` (verified, with a complete evidence chain), `needs_validation` (with clearly open facts, no severity rating), or `rejected` (disproven); the repo's `report-schema.json` plus the zero-dependency `validate-findings.cjs` validate the schema.
5. **Independent record verification**: a fresh batch of agents re-checks the source code cited as evidence for the final findings; anything with a substantive change gets another independent verifier.
6. **Target-neutral reporting**: three reports are generated — `REPORT.md`, `FINDINGS-DETAIL.md`, and `NEEDS-VALIDATION.md`.

Design principles (README, verbatim): only confirm "proven boundary failures"; **severity = likelihood × impact, not deviation from a checklist**; when one defensive layer already blocks an attack, a missing second layer is recorded as a hardening note, not a vulnerability; results from repeated runs accumulate (Cloudflare measured that a single run finds only about half of the total vulnerabilities found across multiple runs, so run it more than once).

It ships with 11 hunting guides covering: native-code memory safety, AI/LLM applications (prompt injection, agent tool abuse, unsafe model output handling), web protocols and authentication, client-side, supply chain and release, cloud and deployment, RPC and message queues, resource exhaustion, tenant isolation and data lifecycle, desktop/mobile and local IPC.

## Typical use cases

1. **Pre-release security review**: before a major release goes live, run a deep audit on the core service and feed the machine-readable `findings.json` straight into your vulnerability triage flow.
2. **Recurring audits**: run it monthly or quarterly — results from multiple runs accumulate. The second run reads the previous ledger and specifically covers what the last run missed, so it gets more accurate over time.
3. **Quality-checking AI-generated code**: let the AI re-review code produced by vibe coding, especially for security issues in AI/LLM applications themselves (prompt injection, unsafe output handling).
4. **Supply-chain and CI security checks**: use the supply-chain hunting guide to audit dependencies, CI pipelines, signing, and release flows.
5. **Self-audit for open-source projects**: MIT-licensed and free for commercial use, so individual developers can give their own projects a "Cloudflare-grade" audit — but note it must run inside a sandbox.

## Architecture

The repository contains **no architecture or flow diagram** (it holds only Markdown docs and two JS validators), so the workflow architecture is described here in words:

```
User request ("security audit this codebase")
        │
        ▼
┌─ Parent agent (orchestrator, loads SKILL.md) ───────────────┐
│                                                              │
│  Phase 1 Recon ──► architecture.md + coverage-ledger.json    │
│       │            (validated by validate-coverage-ledger.cjs)│
│  Phase 2 Hunting ──► Isolated Hunter agents (dispatched per   │
│       │            ledger unit)                               │
│       │            Coverage critics look for gaps            │
│  Phase 3 Validation ──► Fresh Verifier agents (only disprove, │
│       │            never produce new findings)                │
│  Phase 4 Output ──► findings.json (confirmed / needs_validation│
│       │            / rejected)                                │
│       │            validated by report-schema.json +           │
│       │            validate-findings.cjs                       │
│  Phase 5 Review ──► A new batch of agents re-checks the source │
│       │            code cited as evidence                     │
│  Phase 6 Reporting ──► REPORT.md / FINDINGS-DETAIL.md /       │
│       │            NEEDS-VALIDATION.md                        │
│                                                              │
└──────────────────────────────────────────────────────────────┘
        Multiple runs: reuse the previous ledger and findings to fill gaps and re-verify changes — cumulative coverage
```

The key architectural idea is "role isolation + adversarial verification": hunters (Hunter) only find things, verifiers (Verifier) only disprove and are explicitly forbidden from producing their own findings, so "grading your own homework" can't amplify hallucinations; the coverage ledger is the "memory" across repeated runs, ensuring audits accumulate instead of starting from zero every time.

## Install & usage

```bash
# Requires Node.js (to run the two zero-dependency validators)
npx skills add https://github.com/cloudflare/security-audit-skill \
  --skill security-audit
# Add --global to install at user level; run npx skills --help for agent selection and non-interactive options
```

Then start your coding agent in the codebase you want to audit and say:

```
security audit this codebase
```

You can also narrow the scope: `find security vulnerabilities in ./src`, or specify an output directory: `do a security review, output to ~/audits/my-project` (by default it outputs to `~/security-audit-skill/<repo-name>/run-<N>` and does not pollute the target repository).

**Prerequisites (README, verbatim)**: the agent's model must support tool use and parallel sub-agents; if you want the agent to actually build/run the target code, you must have an **OS-level sandbox** ready (no external network, environment allowlist, resource limits, write access only to a designated scratch directory), otherwise the flow conservatively records unverified leads as `needs_validation` instead of executing code. The audit only describes fixes; it does not modify the target source. Do not probe live systems, production credentials, or other people's data.

---

*Data verified on 2026-10-24; star counts / popularity figures are as shown on the source pages.*

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-10-24) and keep growing — check the repository page for live numbers.*
