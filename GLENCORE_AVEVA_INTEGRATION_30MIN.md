# Glencore — AVEVA Integration (30 mins)
## C-Level Talk Track: "From Operational Data to Autonomous Decisions"

---

## POSITIONING (This is NOT a product pitch — it's a capability story)

**Your 30 minutes sits between the multi-agent "Art of the Possible" demo and the platform architecture session. Your job: bridge the two. Show HOW operational data gets from their plants to the AI agents they just saw.**

---

## SECTION 1: THE PROBLEM GLENCORE KNOWS (5 mins)

### Opening

"You've just seen what's possible when AI agents have access to operational data in real-time. But let me address the elephant in the room — **how does that data get there?**

Today, most industrial companies have this reality:"

### The Current Pain

| Challenge | Impact |
|-----------|--------|
| **Data trapped in historians** | PI/AF data accessible only via proprietary clients or manual exports |
| **ETL pipelines for analytics** | Weeks to build, fragile, always behind real-time |
| **Separate analytics stack** | Another tool, another license, another team to manage |
| **No AI on operational data** | ML teams can't access historian data without months of data engineering |
| **Siloed insights** | Operations, maintenance, commercial, and energy teams all have different versions of truth |

"Glencore operates across 60+ sites globally. You have AVEVA historians at many of them. The question isn't whether you have the data — you clearly do. The question is: **how fast can you get from sensor reading to business decision?**"

---

## SECTION 2: THE AVEVA + SNOWFLAKE VALUE (10 mins)

### The Integration Pattern

"AVEVA Connect now delivers operational data directly into Snowflake using open standards — Apache Iceberg. No ETL pipelines. No data movement. No new infrastructure to manage."

### What This Means for Glencore (Business Language)

| Capability | What It Means | Business Outcome |
|-----------|---------------|-----------------|
| **Zero-copy data access** | Your PI historian data appears as standard SQL tables in Snowflake | No data duplication costs, no sync delays |
| **Real-time availability** | Data refreshes every 5 minutes automatically | Decisions based on NOW, not yesterday's export |
| **Standard SQL access** | Any tool — Power BI, Tableau, Python, your data team's tools — works immediately | No proprietary lock-in, no specialist skills needed |
| **AI-ready from day one** | Same data that feeds dashboards also feeds Cortex AI agents | No "ML data preparation" phase — go straight to value |
| **Global scale** | Works across regions, accounts, business units | One pattern for all 60+ Glencore sites |
| **Enterprise governance** | Full audit trail, RBAC, data masking — your security team's requirements built in | No shadow IT, no compliance gaps |

### The Key Differentiator

"The traditional approach: sensor → historian → ETL → data lake → transform → analytics → ML → action. **That's 7 steps and 3-6 months.**

The new approach: sensor → AVEVA → Snowflake → AI agent → action. **That's a straight line and it's live today.**"

---

## SECTION 3: WHAT YOU SAW IN THE DEMO — HOW IT WORKS (5 mins)

### Connecting It Back to the Multi-Agent Demo

"The multi-agent demo you saw earlier? Here's what was happening behind the scenes:"

```
AVEVA PI Historian (your sensors, sub-second resolution)
        │
        │  Live streaming
        ▼
AVEVA Connect (cloud data layer)
        │
        │  Apache Iceberg (open standard, zero-copy)
        ▼
Snowflake (single platform)
        ├── AI Agents query live sensor data via SQL
        ├── Knowledge Base (OEM docs, SOPs, incident reports)
        ├── Marketplace data (weather, energy prices) — already there
        └── Enterprise systems (SAP, Salesforce) — bidirectional
```

"Every agent you saw was querying **live AVEVA sensor data**. The predictive agent that detected the bearing failure? It was reading real temperatures from real pumps streaming through AVEVA Connect. Not a mock. Not a CSV import. Live operational data."

### What Snowflake Adds On Top

| Layer | What It Provides |
|-------|-----------------|
| **Cortex AI Agents** | Autonomous monitoring, natural language queries, multi-tool orchestration |
| **Cortex Search** | RAG over your OEM manuals, SOPs, incident reports |
| **Semantic Views** | Business-friendly layer over raw sensor data — no SQL expertise needed |
| **Marketplace** | Weather, energy markets, commodity prices — enrich your data without new integrations |
| **Governance** | Who queried what, when, from which application — complete audit trail |

---

## SECTION 4: GLENCORE-SPECIFIC VALUE SCENARIOS (7 mins)

### Tailored to Mining & Commodities

| Scenario | Glencore Context | Potential Value |
|----------|-----------------|-----------------|
| **Predictive Maintenance** | Haul trucks, crushers, conveyors, processing pumps | $2-5M/year per site in avoided unplanned downtime |
| **Energy Optimization** | Grinding mills, pumps, HVAC — shift loads to off-peak | 8-15% electricity cost reduction |
| **Fleet Optimization** | Haul truck fuel consumption correlated with weather, road conditions, payload | 5-10% fuel savings across fleet |
| **SLA & Contract Compliance** | Ore delivery commitments, concentrate shipment schedules | Avoid $500K+ penalties per contract breach |
| **Safety & Environmental** | Tailings dam monitoring, emissions tracking, water quality | Proactive compliance, avoid regulatory action |
| **Cross-Site Benchmarking** | Compare similar assets across 60+ sites — which site does it best? | Transfer best practices, standardize performance |

### The Compound Effect

"One site avoiding one unplanned failure saves $60-70K. But when you connect 60 sites to the same AI layer — the AI learns from ALL of them. A bearing failure pattern detected in Zambia can prevent the same failure in Australia before it happens. **That's the network effect of centralised operational intelligence.**"

---

## SECTION 5: WHY NOW — AND WHAT'S NEXT (3 mins)

### Why This Moment Matters

1. **AVEVA Connect is live** — your data is already flowing to the cloud
2. **Iceberg is open** — no vendor lock-in, standard format, works everywhere
3. **Cortex Agents are GA** — enterprise-grade AI, not science projects
4. **You already have Snowflake** — no new platform to procure

### The Starting Point

"We're not asking you to rip and replace anything. The question is simple:

**Pick one site. Pick one asset class. Let's connect the data and show you what the AI finds in the first week.**

That's it. One site. One connection. One week to first insight. If the value is there — and based on what we've seen with similar operations, it will be — you scale from there."

---

## TRANSITION TO NEXT SESSION

"That's how the AVEVA integration powers what you saw in the multi-agent demo. In the next session, [colleague] will go deeper on the Snowflake platform architecture — how all of this fits together from a data platform perspective."

---

## QUESTIONS YOU'LL GET (AND ANSWERS)

| Question | Answer |
|----------|--------|
| "Do we need to change anything in AVEVA?" | No. AVEVA Connect already streams your data. We just connect Snowflake to it. |
| "How long to get started?" | First site connected in days. First AI agents running in weeks. |
| "What about data sovereignty?" | Data stays in your region. Snowflake supports all major cloud regions. You choose where it lives. |
| "Cost?" | Consumption-based. No upfront. You only pay for queries you run. The data connection itself is near-zero cost. |
| "Do we need data scientists?" | No. Cortex Agents are configured, not trained. Your operations team describes what they want in English. |
| "Security?" | Enterprise SSO, RBAC, encryption at rest and in transit, full audit trail, network policies. We can present to your CISO team. |
| "What about other historians (OSIsoft PI)?" | Same pattern works. AVEVA PI, OSIsoft PI, Honeywell PHD — if it can export to Iceberg or Parquet, it works. |
| "Vendor lock-in?" | Iceberg is an open standard. Your data is yours. You can query it from Spark, Trino, Databricks, or Snowflake. |

---

## SLIDES NEEDED (if building a deck)

1. **Title:** "AVEVA + Snowflake: From Operational Data to Autonomous Decisions"
2. **The Pain:** 7-step traditional data journey (with time/cost annotations)
3. **The Solution:** Simplified architecture diagram (AVEVA → Iceberg → Snowflake → AI → Action)
4. **Live Demo Screenshot:** Multi-agent orchestrator with agent responses
5. **Value Scenarios Table:** 6 Glencore-specific scenarios with $ ranges
6. **The Network Effect:** Multi-site diagram showing cross-site learning
7. **Getting Started:** "One site. One asset class. One week."

---

## DEMO FLOW (if time permits within your 30 mins)

If you have time for a live click-through during your section:

1. Show the orchestrator already running (https://5fmedrbbpe.us-west-2.awsapprunner.com)
2. Click on a Fleet Agent response — show the SQL it generated against AVEVA data
3. Point out: "This SQL was written by AI, executed on live AVEVA sensor data, and the result analysed — all in 3 seconds"
4. Show a scenario firing — the bearing prediction
5. "That temperature curve? That's real AVEVA PI data. The prediction? That's Cortex AI. The SAP PO? That's the autonomous action loop."

**Total demo time within your section: 3-4 minutes max. The rest is story and conversation.**
