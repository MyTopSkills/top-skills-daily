# Ep. 35 · Auto Ontology (2026-11-27)

**Repository:** https://github.com/NVIDIA/auto-ontology
**Category:** Search, Data & Reverse Engineering
**Date:** 2026-11-27

**Summary:** A "business dictionary" for your agent's database — first map business concepts like revenue, orders and customers to real tables and columns, then let the agent write SQL; it answers only when it can, and says so directly when it cannot.

## Why this pick

- **15K stars and accelerating:** measured on the GitHub repo page (2026-11-27 00:56 UTC): **15,044 stars, 1,360 forks**, Apache-2.0 license; created 2026-04-27, 1,555 commits. A third-party count on Nov 9 put it at 10,544 stars with +9,327 stars that week (GitHub Trending weekly data); about 4,500 more stars in the 18 days since.
- **#1 on two text-to-SQL leaderboards:** the README top carries #1 badges from both BEAVER and BIRD-Interact — both measure text-to-SQL accuracy under interactive follow-ups and vague questions, exactly where agents asking for numbers fail most often.
- **Recently released:** launched at GTC Berlin on 2026-10-21 as part of the Agent Knowledge Foundation, open-sourced Nov 1; hit the Hacker News front page on Nov 3, reaching about 3,570 stars a day later (AgentsPulse stats). LinkedIn, Marktechpost and other communities discussed it intensively Nov 2–8.
- **A new angle:** past episodes were mostly about "making agents write code better / work better"; Auto Ontology adds "making agents get numbers right" — in data analysis, SQL that runs does not mean the number is right; it targets the semantic correctness of the answer; and it ships with 3 official agent skills (setup / management / query), a new member of the agent skills ecosystem.
- **Publisher weight:** from NVIDIA; SkillSpector, from the same series, was Episode 5 of this series.

## What it does

Auto Ontology solves this problem: an agent can connect to a database and write SQL that executes, but it does not know which column "revenue" actually means, how two tables should join, or whether the same metric means the same thing in different systems. SQL written correctly with numbers computed wrongly produces no error — just a plausible-looking wrong answer. Its approach: add an ontology between the database and the agent — a governed, shared map from business concepts to real data.

- **Discover (auto-generate the ontology):** drafts the ontology automatically from source-database metadata: reads tables, columns, keys, views and query history; profiles each table, finds foreign-key candidates and bridge tables, writes column descriptions, names business terms; groups isomorphic schemas across tables into term families, keeping only inferred joins validated by data; then mines SQL attributes (such as gross margin, rolling totals) from query history. Results are stored in Postgres + pgvector and can be imported/exported as YAML per the Apache Ossie standard.
- **Ground (unify definitions):** each business concept (term) carries a description and synonyms, mapped to specific table columns; SQL attributes are reviewed expressions (e.g. gross profit) reused across the whole organization, so the same metric is always computed by the same formula; inconsistent definitions across systems are reconciled.
- **Validate (verify before answering):** test-runs drafts against real questions first: `check_answerable` judges whether the ontology can cover the question; when answering, the generated SQL is checked item by item against the retrieved definitions, returned together with the SQL and steps; errors are handed back to the model to fix. If the data does not contain what was asked, it refuses directly instead of inventing a number.
- **Expose (three ways to connect):** any agent framework can use it via MCP (read-only tools, FastMCP, port 3003), CLI, or REST API; there is also a Next.js web chat UI (port 3000). The three official skills have clear roles: `nvidia-ontology-setup` (install, connect sources, compile, readiness checks), `nvidia-ontology-management` (inspect, model, certify, import/export, publish), `nvidia-ontology-query` (ask questions and validate SQL, rows and answers).
- **Learn (gets more accurate with use):** certified corrections and usage feed back into the ontology, so shared context improves as it is used; experts certify terms, descriptions and SQL attributes in the UI, and certified elements carry a reviewed mark.
- **Q&A loop (retrieve → run_sql → submit):** the reasoning model calls only one tool at a time: `retrieve` searches business concepts, column meanings and named calculations by meaning and name; `run_sql` inspects stored values or test-runs drafts, checking table and column names against the catalog first; `submit` hands in the final query with an explanation, and the query executes after checks. Apart from `predict` (prediction questions, via KumoRFM), no tool calls a language model.
- **11 data sources:** PostgreSQL, MySQL, Databricks, Snowflake, ClickHouse, Trino, Google BigQuery, Apache Kyuubi, HeavyDB, DuckDB, SQLite.
- **Models are swappable:** the four model roles default to NVIDIA NIM (reasoning/non-reasoning both `nvidia/nemotron-3.5-lightning-30b-a3b`, embedding `nvidia/nemotron-3.5-embed-1b`, rerank `nvidia/nemotron-3.5-rerank-8b`), or can point at any OpenAI-compatible endpoint.
- **One caution (a third-party code review's reservation):** an independent code read (icorer, 2026-11-04) notes that certification is currently more of a display mark than a hard gate on the query path — "expert-certified" does not mean uncertified definitions get blocked. When using it for production Q&A, the certification process must be backed by team process, not just the badge.

## Typical use cases

1. **Business users ask for numbers directly:** a sales lead asks in a chat box "how much revenue did that sushi USB drive sell in Pennsylvania in June" — the agent maps the ontology terms, joins the tables itself and produces the number, pasting the SQL and steps for verification, instead of waiting on the data team's schedule.
2. **Unify definitions when multiple databases disagree:** "revenue" is computed differently in the orders database and the finance database; the ontology keeps a single reviewed definition, so everyone in the company gets the same number.
3. **Finance and audit need traceability:** every answer carries its SQL, steps and source table columns, so where a number came from and how it was computed is traceable all the way.
4. **Stop agents from inventing numbers:** when asked about something the data does not contain (e.g. advertising ROI when there is no ad-spend data), the agent first judges coverage, says directly that it cannot be computed, and offers alternative questions that can be answered — instead of inventing a number to hand in.
5. **Give Cursor / Claude Desktop safe access to a company database:** the MCP service is read-only and runs with the user's permissions; the agent can only ask, not change anything — suitable for opening a company database to coding agents for read-only analysis.

## Architecture

The README contains no embedded architecture image (measured 2026-11-27), but it includes a Mermaid flowchart and a component table, plus a semantic-graph screenshot and chat screenshots. The architecture below is transcribed from that flowchart, with no fabricated image links.

```
Clients (browser Web UI / script REST API / MCP clients: Cursor, Claude Desktop…)
        │                       │
        ▼                       ▼
┌─────────────────┐   ┌──────────────────────────────┐
│ Web app, auth,   │   │ MCP service: read-only tools (FastMCP)   │
│ API gateway Next.js │   │ Port 3003                     │
│ Port 3000        │   └──────────────┬───────────────┘
└────────┬────────┘                  │ Public API
         ▼                           ▼
┌─────────────────────────────────────────────────────┐
│ Private network                                       │
│  Backend: text-to-SQL agent, catalog & ontology API (FastAPI, port 3001) │
│  Ingestion & semantic compilation service (FastAPI, port 3002)           │
│  Postgres + pgvector: app data, catalog, ontology, vectors (5432)       │
└─────────────────────────────────────────────────────┘
        │                │                    │
        ▼                ▼                    ▼
  Source databases (11 connectors)  Model endpoints (NVIDIA NIM or OpenAI-compatible)  Vault (optional, stores connection credentials) / KumoRFM (optional, predictions)
```

- **Two phases:** phase one generates the ontology (the ingestion service reads metadata → drafts → humans certify); phase two answers questions with the ontology (the backend agent produces numbers in the retrieve → run_sql → submit loop).
- **The ontology answers six questions:** what it means (Concept), where it is (Mapping: terms to table columns), how it connects (Relationship: joins including bridge tables), how it is computed (Metric: reviewed SQL attributes), where it came from (Lineage: every answer carries its SQL), and whether it should be used (Certification: expert review marks).
- **Trust boundary:** browsers and API clients go through the web app on port 3000; MCP clients use the read-only service on port 3003, calling the same public API; the backend (3001) and ingestion (3002) services should sit on a private network (the ingestion service's ingest/delete/reset/compile endpoints have no auth of their own).
- **Model roles:** the reasoning model runs the Q&A agent, `check_answerable`, ontology building and PII checks; the embedding model builds the pgvector index and question matching; the rerank model picks the home term for bridge-table SQL attributes at compile time.

## Install & usage

```bash
# Quickstart (Docker Compose, using Microsoft's sample sales database Wide World Importers)
git clone https://github.com/NVIDIA/auto-ontology.git && cd auto-ontology
cp .env.example .env
# Fill in .env with your NVIDIA API key (nvapi-..., see build.nvidia.com) and service passwords
docker compose up -d --wait postgres
# Clone auto-ontology-eval to seed the sample database and import sample data (see README Quickstart step 2)
docker compose up -d --build
# Open http://localhost:3000 and log in; Settings → Semantic Compilation, enable semantic compilation,
# wait for "Semantic compilation is ready", then ask questions directly in Chat

# Connect an agent via MCP (read-only tools, port 3003)
AUTO_ONTOLOGY_API_URL=http://localhost:3000 \
  uvx --from "git+https://github.com/NVIDIA/auto-ontology.git#subdirectory=mcp" auto-ontology-mcp
# Cursor: add "auto-ontology": {"url": "http://localhost:3003/mcp"} to ~/.cursor/mcp.json

# Install the three official skills for coding agents (via the nvidia/skills directory mirror)
npx skills add nvidia/skills
# Skills: nvidia-ontology-setup (install/connect sources/compile),
#      nvidia-ontology-management (model/certify/publish),
#      nvidia-ontology-query (ask questions and validate SQL and answers)
```

- **Prerequisites:** Docker (with Compose v2), uv, an NVIDIA API key (`nvapi-...`); production deployments use Helm, see `DEPLOYMENT.md` in the repo.
- **Using it inside an agent:** once the skills are installed, just ask "how much revenue did that sushi USB drive sell in Pennsylvania in June", or have the agent run `check_answerable` first to judge whether the question can be answered; MCP is read-only — write operations (modeling, certification, publishing) go through the web UI or REST API.
- **Note:** the backend (3001) and ingestion (3002) ports should sit on a private network; on first use, follow the README Quickstart through the sample database (about 5 steps) and confirm compilation is ready before connecting your own database.

## Source & links

- Source repository: https://github.com/NVIDIA/auto-ontology
- Official skill directory (mirror): https://github.com/nvidia/skills (`npx skills add nvidia/skills`)
- Architecture & pipeline docs: https://github.com/NVIDIA/auto-ontology/blob/main/docs/architecture.md
- Author / Publisher: NVIDIA
- License: Apache-2.0 (measured on the repo page, 2026-11-27)
- Measured references: GitHub repo page https://github.com/NVIDIA/auto-ontology (2026-11-27 00:56 UTC: 15,044 stars, 1,360 forks; created 2026-04-27; 1,555 commits; 1 release); weekly star growth: pixeltapes 2026-11-09 stats (10,544 stars, +9,327 stars that week); launch & HN popularity: AgentsPulse (launched at GTC Berlin 2026-10-21, open-sourced Nov 1, HN front page Nov 3, about 3,570 stars the next day); third-party code review reservation: icorer (2026-11-04)

## Douyin copy

- 标题：agent 算出的营收，你敢直接信吗？
- 正文：Auto Ontology 是 NVIDIA 开源的语义层：先把“营收、订单”这些业务词对到真实表和列，再让 agent 写 SQL，答得出才答、答不出就直说。1.5 万星，两项 text-to-SQL 榜单第一，源码在 NVIDIA/auto-ontology。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #TextToSQL
- 发布由用户手动操作。

## YouTube copy

- Title: Your Agent's Revenue Number Is Wrong. This Fixes It.
- Description: Auto Ontology is NVIDIA's open-source semantic layer for data agents: it maps business concepts like revenue and orders to real tables and columns before the agent writes a single line of SQL — and says so when a question can't be answered. 15K stars, #1 on the BEAVER and BIRD-Interact leaderboards. Source: NVIDIA/auto-ontology.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #TextToSQL
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2126123343489208610) (@ITopSkills, includes the 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-27) and keep growing — check the repository page for live numbers.*
