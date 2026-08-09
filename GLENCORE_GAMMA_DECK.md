# AVEVA + Snowflake: Operational Intelligence for Glencore

---

## Slide 1: Title

# AVEVA + Snowflake
## From Operational Data to Autonomous Decisions

Glencore Workshop | June 2026

*Connecting your mine sites to AI-driven operational intelligence*

---

## Slide 2: The Opportunity

# Your Data is Your Competitive Advantage

Glencore operates **60+ sites** generating **terabytes of sensor data daily**

The companies that win will be the ones who turn this data into **decisions faster than their competitors**

| Today | Tomorrow |
|-------|----------|
| Data trapped in historians | Data accessible to AI in real-time |
| Days to insight | Seconds to insight |
| Reactive maintenance | Predictive — 8 days early |
| Manual cross-site reporting | One query across all sites |
| Siloed tools per asset | Unified orchestration across systems |

**Target: $1B in efficiency savings. This is how you get there.**

---

## Slide 3: Business Value — Per Site, Per Year

# Quantified Value

| Outcome | Annual Value (per site) | Across 60 Sites |
|---------|------------------------|-----------------|
| Avoid unplanned failures (trucks, pumps, crushers) | **$2-5M** | $120-300M |
| Energy optimization (SAG mill + pump load shifting) | **$500K-1.5M** | $30-90M |
| SLA penalty avoidance (concentrate shipments) | **$500K-2M** | $30-120M |
| Fleet fuel efficiency (weather + payload correlation) | **$200-500K** | $12-30M |
| Cross-site benchmarking (best practice transfer) | **$1-3M** | $60-180M |

> *Reference: Valmet achieved 2-3% cost savings ($10M+) across a single pulp mill via AI/ML on Snowflake*

---

## Slide 4: The Closed Loop — What Makes This Different

# Detect → Analyze → Recommend → Execute

Most tools stop at detection. This system **closes the loop**.

```
AVEVA PI Sensors (live data)
        ↓
6 AI Agents (scanning every 30 seconds)
        ↓
Cross-Domain Analysis (sensors + OEM docs + weather + SAP + contracts)
        ↓
Human-in-the-Loop (critical) or Auto-Approve (low-risk)
        ↓
    ┌───────────┬──────────────┬──────────────┐
    ↓           ↓              ↓              
SAP PO      Salesforce      Mobile Field
(parts)     (SLA case)      (worker guided)
```

**The orchestration gap:** Predictive tools detect a failure is coming. But who raises the SAP PO? Who alerts the commercial team? Who reassigns the fleet? That's the orchestration layer.

---

## Slide 5: The 40% Problem — Shift Change

# Shift Change Accounts for 40% of Safety & Downtime Incidents

### Today
- Verbal handover — "the pump was acting funny"
- Paper logs that don't get read
- Critical context lost between shifts

### With AI
- **Automated shift summary** — every anomaly, action taken, pending decision compiled by AI
- **Natural language access** — incoming shift asks "what do I need to know?" and gets a structured answer
- **Aggregation to management** — C-level sees a daily digest of all 60 sites, not 60 separate reports

*This is what the Mobile Field AI demo shows — natural language for the person at the equipment*

---

## Slide 6: Architecture Overview

# One Platform. All Data. Governed.

```
┌─── MINE SITES ───┐     ┌──── DATA SOURCES ────┐     ┌──── SNOWFLAKE ────┐     ┌─── OUTCOMES ───┐
│                   │     │                       │     │                    │     │                 │
│ KCC (DRC)         │     │ 🏭 AVEVA Connect (OT) │     │  Data Lake         │     │ 🤖 6 AI Agents  │
│ Collahuasi (Chile)│────▶│ 📦 SAP S/4HANA (ERP)  │────▶│  AI Layer          │────▶│ 📋 SAP Actions  │
│ Antapaccay (Peru) │     │ 📊 Salesforce (CRM)   │     │  Governance        │     │ 📊 SFDC Alerts  │
│ Mutanda (DRC)     │     │ 👷 Workday (HR)       │     │  (Horizon)         │     │ 📱 Mobile AI    │
│                   │     │ 🌐 Marketplace        │     │                    │     │                 │
└───────────────────┘     └───────────────────────┘     └────────────────────┘     └─────────────────┘
```

**All structured + unstructured data. OEM manuals. Video feeds. Geological surveys. Governed under one policy framework.**

---

## Slide 7: AVEVA Connect — The OT Bridge

# AVEVA Connect: Your PI Data, Cloud-Accessible

**What it does:** Makes your on-prem PI historians queryable in Snowflake without moving data

| Capability | Detail |
|-----------|--------|
| **Zero data movement** | Data stays in AVEVA's cloud data layer. Snowflake reads via Iceberg. |
| **Store & Forward** | Network drops? Data buffered at edge, delivered in order when connection resumes. No loss. |
| **2 SQL statements** | That's all it takes to connect. Tables appear instantly. |
| **Open standard** | Apache Iceberg. No vendor lock-in. Spark, Trino, Databricks can read the same data. |
| **Multi-site ready** | Same pattern for all 60+ sites. One architecture, replicated globally. |
| **No new infrastructure** | No agents at mine sites. No middleware. Uses existing PI + Connect subscription. |
| **Data contextualization** | Asset hierarchy, engineering units, quality codes travel with the data. |
| **AI-ready from day one** | The moment data appears, Cortex Agents can query it. No preparation phase. |

> 🔒 **Integration Status:** Currently in Preview. AVEVA and Snowflake are jointly developing a more secure, simplified experience — moving toward zero-credential, one-click onboarding via Snowflake Marketplace listings.

---

## Slide 8: SAP Integration — Clean Core

# SAP BDC: Enterprise Data Without the Extraction Headache

```
SAP S/4HANA (Private Cloud)
        ↓
SAP Business Data Cloud (Object Store)
        ↓  (SAP manages extraction — Clean Core)
Apache Iceberg
        ↓
Snowflake (zero-copy read)
```

**Key points:**
- SAP manages its own extraction and transformation — no custom extractors
- Same Iceberg pattern as AVEVA — one standard, multiple sources
- Maintenance orders, procurement, spare parts, cost centres — all available alongside OT data
- First time: bearing temperature from PI + maintenance history from SAP **in one query**

---

## Slide 9: What Snowflake Adds

# Platform Capabilities

| Layer | What It Enables |
|-------|----------------|
| **Cortex AI Agents** | 6 specialized agents scanning every 30s. Natural language queries. Multi-tool orchestration. |
| **Cortex Search (RAG)** | AI reasons over your OEM manuals, SOPs, geological surveys, incident reports. |
| **Cortex ML** | Anomaly detection, forecasting, classification — built in. No separate ML infrastructure. |
| **Semantic Views** | Business-friendly layer. "Bearing temperature" not "TAG_DMA04A06_TB3". |
| **Marketplace** | Weather, energy prices, LME copper, freight rates — zero integration. |
| **Horizon Governance** | RBAC per division, full audit trail, data lineage. 60 sites, one policy. |
| **Vision Analytics** | Process images/video — conveyor belt defects, stockpile volumes, PPE compliance. |
| **Document Intelligence** | Index and search millions of documents. RAG for compliance, SOPs, OEM bulletins. |

---

## Slide 10: Edge & ML Capabilities

# AI at the Edge

| Capability | How It Works |
|-----------|--------------|
| **Cortex Agent REST API** | Any device that can make HTTPS calls can query an agent. Truck tablets, control room kiosks, mobile phones. No SDKs needed. |
| **Central Training, Distributed Inference** | Train anomaly detection models on fleet-wide data in Snowflake. Export to ONNX for edge deployment. Or use Snowpark Container Services. |
| **Real-Time Scoring** | Cortex ML functions score new data as it arrives. No batch processing. Anomaly detection as a SQL function. |
| **Multilingual Access** | Cortex Translate enables any language. DRC operators in French, Chilean operators in Spanish. Same agent, same data. |

---

## Slide 11: Technical Architecture — Deep Dive

# Integration Architecture

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                              SNOWFLAKE PLATFORM                                    │
│                                                                                    │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐                   │
│  │  AVEVA_CLD_DATA │  │  SAP_BDC_DATA   │  │  MARKETPLACE    │                   │
│  │  (Iceberg REST) │  │  (Iceberg)      │  │  (native share) │                   │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘                   │
│           │                     │                     │                             │
│           ▼                     ▼                     ▼                             │
│  ┌──────────────────────────────────────────────────────────────┐                 │
│  │              SEMANTIC VIEWS (business-friendly SQL)           │                 │
│  │  FLEET_SEMANTIC_VIEW │ PUMP_SEMANTIC_VIEW │ COST_SLA_VIEW    │                 │
│  └──────────────────────────────────────────────────────────────┘                 │
│           │                                                                        │
│           ▼                                                                        │
│  ┌──────────────────────────────────────────────────────────────┐                 │
│  │                    CORTEX AI LAYER                            │                 │
│  │  Agents (REST API) │ Search (RAG) │ Complete (LLM) │ ML      │                 │
│  └──────────────────────────────────────────────────────────────┘                 │
│           │                                                                        │
│           ▼                                                                        │
│  ┌──────────────────────────────────────────────────────────────┐                 │
│  │              HORIZON GOVERNANCE                               │                 │
│  │  RBAC │ Audit Trail │ Lineage │ Masking │ Network Policies   │                 │
│  └──────────────────────────────────────────────────────────────┘                 │
└──────────────────────────────────────────────────────────────────────────────────┘
         │                    │                    │
         ▼                    ▼                    ▼
   ┌──────────┐       ┌──────────┐       ┌──────────────┐
   │  SAP PM  │       │Salesforce│       │ Mobile / Edge│
   │  (API)   │       │  (API)   │       │  (REST API)  │
   └──────────┘       └──────────┘       └──────────────┘
```

---

## Slide 12: AVEVA + Snowflake Integration — Current & Future

# Integration Roadmap

| Phase | Status | What | Customer Experience |
|-------|--------|------|---------------------|
| **Phase 1** | ✅ Preview (Live) | Catalog Integration via Iceberg REST | Customer runs 2 SQL statements. PI data appears as queryable tables. |
| **Phase 2** | 🔄 In Development | Zero-credential Data Sharing via Listings | Customer accepts a listing in Snowflake Marketplace. No tokens, no scripts. One click. |
| **Phase 3** | 🔄 In Development | Native App with Cortex AI | One-click install from Marketplace. Auto-discovers data, builds semantic views, deploys agents. Full self-service. |

> ⚠️ **Current status:** Phase 1 is in Preview and validated at AVEVA World 2026. AVEVA and Snowflake engineering are jointly building Phase 2 & 3 to deliver a more secure, simplified experience — **zero credentials exchanged, full audit trail, instant revocation, enterprise-grade governance.**

**What this means for Glencore:** You can start today with Phase 1 (validated, working). As Phases 2-3 GA, the experience improves automatically — no rework required.

---

## Slide 13: Use Cases — The Power of Together

# AVEVA Data + Snowflake AI = Unlimited Use Cases

| Use Case | How It Works | Value |
|----------|-------------|-------|
| 🔮 **Predictive Maintenance** | PI sensor trends + OEM thresholds + SAP history → predict 8 days early | $2-5M/site/year |
| ⚡ **Energy Optimization** | Mill/pump power from PI + grid pricing → shift to off-peak | $500K-1.5M/site |
| 📊 **Cross-Site Benchmarking** | Same sensors across 60 sites → "best flotation recovery?" | Best practice transfer |
| 🧠 **ML/AI Workloads** | Train anomaly models on PI data. Deploy as SQL functions. | No ML infra needed |
| 📄 **Document Intelligence** | OEM manuals, SOPs, geological surveys — AI searches via RAG | Seconds, not hours |
| 🎥 **Vision Analytics** | Conveyor cameras, drones, CCTV — defect detection, volume estimation | Safety + efficiency |
| 👷 **Shift Handover AI** | AI compiles structured handover from all shift data | Addresses 40% problem |
| 🔗 **Supply Chain Lineage** | DRC cobalt, EU Battery Reg — trace mine face to customer | Proactive compliance |
| 🚛 **Fleet Optimization** | Fuel + payload + weather + road correlated | 5-10% fuel savings |
| 💧 **Environmental/ESG** | Tailings levels, water quality, emissions from PI | Automated reporting |
| 📱 **Natural Language** | Any worker asks in English/French/Spanish → grounded answer | No dashboard training |

---

## Slide 14: Reference Customers

# Mining & Industrial Companies on Snowflake

| Company | Use Case |
|---------|----------|
| **Freeport McMoRan** | 10B+ IoT signals/day from mining sites. Optimizing leaching circuits. Reducing mill downtime. |
| **Roche** | AVEVA PI → Snowflake for centrifuge reliability and bioreactor uptime monitoring |
| **Valmet** | 2-3% cost savings ($10M+) across pulp mill operations via AI/ML on Snowflake |
| **Komatsu** | Fleet analytics across global mining equipment deployments |
| **Cargill** | Scope 3 emissions tracking across commodity supply chain |

*Also: Fortescue, ExxonMobil, MaxMine — all on the Snowflake platform*

> A mining company improved truck tire lifespan from 3,000 to 7,000 hours by optimizing driving patterns on Snowflake — saving **$480K per truck** (6 × $80K tires).

---

## Slide 15: Getting Started

# One Site. One Connection. 4 Weeks to First Insight.

| Phase | What | Duration |
|-------|------|----------|
| **Pilot** | One site (e.g. KCC). Connect AVEVA PI. Deploy 2-3 AI agents targeting known pain points. | 4-6 weeks |
| **Prove** | Measure: failures predicted, costs avoided, shift handover quality, energy saved. | 2-3 months |
| **Scale** | Expand to Collahuasi, Antapaccay. Same pattern repeats. RazorLabs/MaxMine outputs flow in alongside. | Ongoing |

### Next Steps
1. Identify pilot site — where do you have AVEVA PI + a known maintenance challenge?
2. Confirm AVEVA Connect availability for that site
3. 4-week sprint to first working agents
4. 90-day value assessment

**No big transformation. No 18-month implementation. Connect. Deploy. Measure. Scale.**

---

## Slide 16: Q&A

# Questions?

| Topic | Key Point |
|-------|-----------|
| Timeline | First site in 4 weeks. Value measured in 90 days. |
| Cost | Consumption-based. No upfront license. Pay per query. |
| Security | Enterprise SSO, RBAC, encryption, full audit trail. |
| Lock-in | Apache Iceberg = open standard. Your data, your choice. |
| Existing tools | Complementary. RazorLabs/MaxMine outputs become inputs to the orchestration layer. |
| Data sovereignty | Snowflake runs in all major regions. Data stays local. |

---

## Appendix: Live Demo URLs

| App | URL | What It Shows |
|-----|-----|---------------|
| Interactive Architecture | https://vpesge2diu.us-west-2.awsapprunner.com | Clickable architecture — replaces this deck |
| Multi-Agent Orchestrator | https://5fmedrbbpe.us-west-2.awsapprunner.com | 6 AI agents, live AVEVA data, SAP/Salesforce actions |
| Mobile Field AI | https://hamzygtrte.us-west-2.awsapprunner.com | Edge use case — natural language for field workers |
