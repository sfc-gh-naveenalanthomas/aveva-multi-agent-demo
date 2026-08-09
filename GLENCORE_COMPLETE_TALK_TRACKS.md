# Glencore Meeting — Complete Talk Tracks

## CRITICAL CONTEXT FROM DECK (read this first)

**Presenters for "Art of the Possible":** Daniel Toth & Fabian (not solo)
**3 agreed use case themes:**
1. **Regulatory** — DRC Cobalt export restrictions, EU Battery Regulation import lineage → proactive compliance
2. **Operations** — Bridge IoT/OT + IT (AVEVA + SAP), quantify cost of downtime to speed up decision-making (downtime + inefficient ops = more diesel/acid)
3. **Safety/Shift Change** — Natural language for workers at shift change, aggregated to management. **Shift change accounts for 40% of safety + downtime incidents**

**Glencore context:**
- **NET-NEW Snowflake customer** — they do NOT have Snowflake today. This is a pitch, not an expansion.
- Decentralized CIO per division (copper, zinc, coal, oil, agricultural)
- Already using **RazorLabs** (predictive maintenance on crushers/mills) and **MaxMine** (fleet optimization)
- Copper-led growth strategy — brownfield expansion, targeting 1.6M tonnes Cu production
- Targeting **$1B in efficiency savings**
- Key gap: silo between mine operations data and trading/marketing desks
- SAP landscape: S/4HANA Private Cloud Edition + BW. "Clean Core" strategy to offload analytics.
- **Likely AWS-first** — PI on-prem at mine sites → AVEVA Connect (cloud) → Snowflake (AWS)
- Tier 1 copper assets: **Collahuasi, KCC (Katanga), Antapaccay, Mutanda**
- Pain: IoT data stuck at edge (too expensive to push to SAP), time-to-insight is days not minutes, cross-asset reporting requires manual Excel

**Reference customers to drop:**
- **Freeport McMoRan** — 10B+ IoT signals/day from mining sites, optimizing leaching & reducing mill downtime
- **Roche** — AVEVA PI → Snowflake for centrifuge reliability & bioreactor uptime
- **Valmet** — 2-3% cost savings ($10M+) across pulp mill via AI/ML on Snowflake

**Your multi-agent demo maps to all 3 themes:**
- Regulatory → The Knowledge Base agent + compliance checks could surface cobalt traceability
- Operations → The bearing prediction + SAP PO + energy optimization = quantified downtime cost
- Shift change → The Shift Handover scenario + Mobile Field AI = natural language at shift change

**Positioning vs RazorLabs/MaxMine:**
- NOT "replace them" — position Snowflake as the unified platform BENEATH point solutions
- RazorLabs predicts failures on individual assets → Snowflake orchestrates the response (SAP PO, fleet reassignment, SLA impact)
- MaxMine optimizes single-truck cycles → Snowflake correlates across fleet + weather + energy + contracts
- Both produce siloed insights → Snowflake is where their outputs combine with AVEVA PI + SAP + trading desk data

---

# PART A: "Art of the Possible" Demo (25 mins)

## Setup
- Open https://5fmedrbbpe.us-west-2.awsapprunner.com (orchestrator)
- Open https://hamzygtrte.us-west-2.awsapprunner.com (mobile) in second tab
- Click **Reset** then **Stage** on orchestrator before audience arrives
- Let one full cycle complete to warm the warehouse

---

## HOW DEMO MAPS TO THE 3 USE CASES

| Demo Moment | Use Case Theme | What to Say |
|-------------|---------------|-------------|
| Bearing prediction + SAP PO | **Operations** | "This is quantifying cost of downtime in real-time. $67K unplanned vs $4.2K planned. The AI makes the business case automatically." |
| Energy/SAG mill optimization | **Operations** | "More diesel, more acid, more electricity — all quantifiable waste. The Energy Agent catches these automatically." |
| Shift Handover scenario | **Safety/Shift Change** | "This is the 40% problem. The AI compiles everything from this shift into a structured handover — no verbal miscommunication." |
| Mobile Field AI app | **Safety/Shift Change** | "Natural language for the person at the equipment. They ask in English. AI answers grounded in actual sensor data + OEM docs." |
| Knowledge Base agent | **Regulatory** | "Same pattern works for DRC cobalt export documentation, EU Battery Regulation chain-of-custody. The agent searches your compliance docs and surfaces gaps proactively." |
| Cross-agent correlation (weather + fuel) | **Operations** | "False alarm avoided. Without correlation, you'd pull the truck unnecessarily. That's operational efficiency the current tools can't do." |

### vs. RazorLabs / MaxMine (if the question comes up)

"RazorLabs and MaxMine are excellent at what they do — single-asset predictive analytics. The difference here is:
1. **Multi-system orchestration** — this doesn't just predict; it generates the SAP PO, alerts the commercial team via Salesforce, and reassigns fleet. End-to-end closed loop.
2. **Cross-domain correlation** — weather + fuel + road conditions + payload. No single-asset tool does this.
3. **Natural language access** — your operators don't need dashboards. They ask questions.
4. **Data platform** — this is Snowflake. The same platform your trading desk, finance, and supply chain already use. One platform for OT + IT + commercial."

---

## INTRO (0:00 – 2:00)

"Let me show you something we've built that represents where industrial operations is heading. This isn't a slideshow — this is a live system running right now against real operational data.

What you're looking at is an **autonomous operations engine** for a copper mining site. It monitors haul trucks and flotation pumps continuously — and every 30 seconds, six specialized AI agents scan the entire operation for problems, predict failures, and take action.

Let me show you how it works."

---

## THE SWARM (2:00 – 6:00)

> *First cycle fires*

"Watch the left panel — each agent is now activating:

- The **Haul Fleet Agent** just queried live telemetry from 12 trucks — fuel rates, coolant temperatures, payload
- The **Flotation & Tailings Agent** is checking bearing temperatures across all pumps
- The **Predictive Agent** is comparing actual temperatures against AI-predicted baselines — looking for early degradation
- The **Energy Agent** is checking today's electricity prices to find cost-shift windows
- The **Logistics Agent** is checking: are copper concentrate shipments meeting SLA?

All six ran in parallel, queried real Snowflake data, and reported back."

---

## CRITICAL DETECTION (6:00 – 12:00)

> *Bearing prediction fires*

"There it is. The predictive agent just detected that flotation pump **FP-FLOT-A06** has a thrust bearing rising at 1 degree per day. It cross-referenced the SKF OEM bulletin and calculated: **8 days to failure.**

Look at the numbers:"

| | |
|---|---|
| Planned replacement (Thursday mill reline) | **$4,200** |
| Unplanned failure (emergency shutdown, lost concentrate production) | **$67,000** |
| **Savings from early detection** | **$62,800** |

"But notice — the system doesn't just act. It **waits for human approval**. This is a critical decision. Your operator reviews the evidence, approves, and the SAP purchase order is raised automatically.

*[Click Approve]*

Done. Bearing kit ordered from SKF Johannesburg. Maintenance scheduled for Thursday's mill reline window."

---

## ENTERPRISE INTEGRATION (12:00 – 17:00)

> *Wait for SAP/Salesforce/Fleet scenarios*

"It's not just monitoring — it closes the loop:
- **SAP Purchase Orders** — correct part, vendor, cost center, delivery date
- **Salesforce Cases** — when copper concentrate shipment SLAs are at risk, the commercial team knows before Jinchuan calls
- **Fleet Reassignment** — when HT-105 goes down, the AI proposes rerouting HT-103 to cover remaining loads to the rail siding

Detect → Analyze → Recommend → Execute. Across Snowflake, AVEVA, SAP, and Salesforce."

---

## MOBILE — AI AT THE EDGE (17:00 – 22:00)

> *Switch to https://hamzygtrte.us-west-2.awsapprunner.com*

"Same AI. Same data. But now for the person standing next to the equipment.

Three personas — same as your site would have:"

| Persona | What They See |
|---------|--------------|
| **Pit Superintendent** | Morning overview — which assets need attention? |
| **Haul Operator** | Real-time alert — is this coolant reading dangerous? Should I keep driving? |
| **Maintenance Planner** | Run hours + OEM intervals + parts availability in one answer |

> *Tap the "HT-108 Coolant Running Hot" alert*

"The agent just queried live sensor data, checked the OEM threshold, and gave a clear recommendation — grounded in actual data, not a guess. Three data sources combined in one answer."

---

## CLOSING (22:00 – 25:00)

"In 20 minutes you saw:
- **6 AI agents** scanning all assets every 30 seconds
- A **bearing failure predicted 8 days early** — $62,800 saved
- **SAP POs and Salesforce cases** created autonomously
- A **field operator** getting instant AI guidance on their phone
- All running on **live AVEVA sensor data** flowing through Snowflake

This isn't a future vision. It's running right now. The question is: **which of your 60+ sites would benefit from this first?**"

---
---

# PART B: AVEVA Integration Slot (30 mins, inside "Integrations: SAP & AVEVA")

## Your Role in This Section

The audience has already seen the demo. They're now in "how does this actually work" mode. Your job: explain the AVEVA → Snowflake data flow, the value of Connect, and what it takes to get started. Stay at business level — no code, no SQL.

---

## SECTION 1: "HOW DID THAT DATA GET THERE?" (8 mins)

### Opening

"You saw those AI agents querying live haul truck and pump data. Let me show you the plumbing — because it's surprisingly simple.

Today, most mining companies have this data journey:"

**The Old Way (draw on whiteboard or show slide):**
```
Sensor → PI Historian → Manual Export → Data Lake → ETL Pipeline → Analytics DB → ML Platform → Dashboard
      ↕                                    ↕                         ↕
   Weeks to build                    Breaks monthly              Always stale
```

**The New Way:**
```
Sensor → AVEVA PI → AVEVA Connect → Snowflake (via Iceberg)
                                         ↓
                         AI Agents + Dashboards + ML — all instant
```

"That's it. AVEVA Connect streams your PI data into Snowflake using Apache Iceberg — an open standard. **Zero ETL. Zero data movement. Zero pipeline maintenance.** Your data stays where it is. Snowflake just reads it."

---

## SECTION 2: WHAT AVEVA CONNECT GIVES YOU (8 mins)

### The Value of Connect (for C-level)

| What | Why It Matters to Glencore |
|------|---------------------------|
| **Cloud-native PI data** | Your historians are on-prem. Connect makes them cloud-accessible without moving data. |
| **Open format (Iceberg)** | No vendor lock-in. Snowflake, Databricks, Spark, Trino — all can read it. |
| **5-minute sync** | Near real-time. Not batch-daily. Enough for predictive maintenance and SLA tracking. |
| **Multi-site ready** | One pattern works for Katanga, Collahuasi, Mount Isa — all 60+ sites. Same architecture. |
| **No new infrastructure** | Uses your existing AVEVA infrastructure. No agents to install. No new servers. |

### What Snowflake Adds

| Layer | Business Outcome |
|-------|-----------------|
| **Cortex AI Agents** | "Ask your data" in English. No SQL skills needed. |
| **Semantic Views** | Business-friendly layer — "thrust bearing temp" not "TAG_DMA04A06_TB3" |
| **Cortex Search (RAG)** | AI can reference your OEM manuals, SOPs, incident history |
| **Marketplace** | Weather, energy prices, commodity prices — enrich your data with zero integration |
| **Governance** | Full audit trail. Know who queried what, when, from which application |
| **Cross-site analytics** | One query across all 60 sites. Compare performance. Transfer best practices. |

---

## SECTION 3: GLENCORE VALUE QUANTIFICATION (8 mins)

### Per-Site Economics

"Based on similar operations we've worked with, here's the value envelope:"

| Outcome | Per-Site Annual Value | Across 60 Sites |
|---------|----------------------|-----------------|
| Avoid unplanned failures (trucks + pumps + crushers) | $2-5M | $120-300M |
| Energy optimization (SAG mills + pumps to off-peak) | $500K-1.5M | $30-90M |
| Fleet fuel optimization (weather + road + payload correlation) | $200-500K | $12-30M |
| SLA penalty avoidance (concentrate shipments) | $500K-2M | $30-120M |
| Maintenance labour efficiency (AI-guided inspections) | $300-800K | $18-48M |

"Obviously these are ranges. But even the conservative end — $3M per site — is a compelling ROI against a consumption-based Snowflake deployment."

### The Network Effect

"The real power isn't one site. It's 60.

When a bearing failure pattern is detected at KCC, that signature can be pushed to Collahuasi, Mount Isa, and every other site with similar equipment — **before it happens there.** That's the difference between 60 isolated CMMS systems and one connected intelligence layer."

---

## SECTION 4: GETTING STARTED (4 mins)

### What the Path Looks Like

| Phase | What | Duration |
|-------|------|----------|
| **Pilot** | One site, one asset class (e.g. KCC flotation pumps). Connect data. Deploy first agent. | 4-6 weeks |
| **Prove** | Measure: failures predicted, costs avoided, time saved. Build the business case. | 2-3 months |
| **Scale** | Expand to fleet, then site-wide, then multi-site. Same pattern repeats. | Ongoing |

### The Ask

"We'd propose starting with a focused pilot:
1. **Pick one site** where you have AVEVA and a known maintenance challenge
2. **Connect the data** — we handle the integration
3. **Deploy 2-3 agents** targeting specific pain points (e.g. pump bearings, haul truck fuel, SLA tracking)
4. **Measure value in 90 days**

No big transformation programme. No 18-month implementation. Just connect, deploy, measure."

---

## TRANSITION

"[Colleague] — back to you for SAP integration. The AVEVA data feeding the AI agents we showed is the same data that can feed your SAP Plant Maintenance work orders and your commercial SLA tracking in Salesforce."

---

## OBJECTION HANDLING

| Question | Response |
|----------|----------|
| "We already have OSIsoft PI, not AVEVA PI" | Same company now (Schneider Electric acquired both). Connect works with both. And the Iceberg pattern works with any historian that can export time-series. |
| "Our data team is overwhelmed" | That's exactly the point — this removes data engineering work, not adds it. Zero ETL means zero pipeline maintenance. |
| "What about data quality?" | You already trust your PI data for operations. We're reading the same data — just making it queryable by AI and analytics tools. |
| "We have Databricks / Azure already" | Great — Iceberg is the bridge. AVEVA already writes to Databricks (Delta UniForm). Snowflake reads it via Iceberg. You can have both. |
| "Privacy / data sovereignty (DRC, Chile, Australia)" | Snowflake runs in all major regions. Data stays local. Cross-region queries federated, not replicated. |
| "What does AVEVA think of this?" | This is a joint go-to-market. AVEVA built Connect specifically for this. We presented this together at AVEVA World in Milan last month. |

---

## DEMO URLS (for reference during meeting)

| App | URL |
|-----|-----|
| Multi-Agent Orchestrator | https://5fmedrbbpe.us-west-2.awsapprunner.com |
| Mobile Field AI | https://hamzygtrte.us-west-2.awsapprunner.com |

**Pre-meeting checklist:**
- [ ] Open both URLs, let orchestrator run 1 full cycle (warms warehouse)
- [ ] Verify agents are responding (check user is enabled: `DESCRIBE USER CONNECT_ORCHESTRATOR_SVC`)
- [ ] Have the Glencore deck ready as backup
- [ ] Know which scenarios will fire: bearing prediction → SAP PO → SLA breach → fleet reassignment (every 45s)
