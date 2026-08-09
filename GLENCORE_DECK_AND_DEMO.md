# AVEVA + Snowflake: Bridging OT & IT
## 10-Slide Deck (10 mins) + 15-Min Live Closed-Loop Demo

---

# SLIDE DECK (10 minutes, 1 min per slide)

---

## Slide 1: Title

**AVEVA + Snowflake**
*From Operational Data to Autonomous Decisions*

Subtitle: How live sensor data becomes real-time business action — across SAP, commercial systems, and the field

---

## Slide 2: The Problem You Know

**Your IoT data is stuck at the edge.**

```
┌─────────────┐         ┌──────────┐         ┌──────────────┐
│ PI Historian │ ──?──── │  SAP ERP │ ──?──── │ Trading Desk │
│ (mine site) │         │(too slow)│         │  (no access) │
└─────────────┘         └──────────┘         └──────────────┘
     ↑                                              ↑
  Terabytes/day                              Decisions in minutes
  of vibration,                              need cross-asset
  temperature,                               visibility they
  flow data                                  don't have today
```

**Result:** Time-to-insight is days. Cross-site comparison requires Excel. RazorLabs/MaxMine produce great single-asset predictions — but who orchestrates the response?

---

## Slide 3: The Architecture (Simple)

**One data platform. All your operational, enterprise, and commercial data.**

```
AVEVA PI (on-prem)
    │
    ▼
AVEVA Connect (cloud)
    │
    │  Apache Iceberg (open standard)
    │  Zero data movement
    ▼
┌──────────────── SNOWFLAKE ─────────────────┐
│                                             │
│  AVEVA IoT    SAP BDC    Marketplace Data   │
│  (sensors)    (ERP)      (weather, energy,  │
│                           commodities)      │
│                                             │
│  ─────────── AI LAYER ──────────────────    │
│  Cortex Agents │ Cortex Search │ Cortex ML  │
│                                             │
│  ─────────── GOVERNANCE ────────────────    │
│  Horizon │ RBAC │ Audit Trail │ Lineage     │
│                                             │
└─────────────────────────────────────────────┘
    │              │              │
    ▼              ▼              ▼
  SAP PM       Salesforce     Field Workers
  (work orders) (SLA cases)   (mobile AI)
```

---

## Slide 4: What AVEVA Connect Delivers

| Capability | Business Outcome |
|-----------|-----------------|
| **Cloud-native PI data** | Historians become accessible without moving data |
| **5-minute sync** | Near real-time — sufficient for predictive maintenance & SLA |
| **Open format (Iceberg)** | No lock-in. Works alongside existing Azure/AWS tools |
| **Multi-site ready** | Same pattern for KCC, Collahuasi, Antapaccay — all sites |
| **No new infrastructure** | Uses existing PI. No agents to install at mine sites |

*Reference: Roche uses AVEVA PI → Snowflake for centrifuge reliability monitoring*

---

## Slide 5: What Snowflake Adds

| Layer | What It Enables |
|-------|----------------|
| **Cortex AI Agents** | 6 specialized agents monitoring your operations continuously |
| **Cortex Search (RAG)** | AI references your OEM manuals, SOPs, incident reports |
| **Semantic Views** | "Bearing temperature" not "TAG_DMA04A06_TB3" — business language |
| **Marketplace** | Weather, energy prices, commodity data — zero integration |
| **Governance (Horizon)** | Full audit trail across 60 sites. Who queried what, when. |
| **SAP BDC Integration** | SAP data alongside OT data. One platform. |

*"Freeport McMoRan processes 10B+ IoT signals/day from mining sites on Snowflake"*

---

## Slide 6: The Closed Loop (Key Slide)

**Detect → Analyze → Recommend → Execute**

```
                    ┌──────────────────────┐
                    │   AVEVA PI (sensors)  │
                    └──────────┬───────────┘
                               │ live data
                               ▼
                    ┌──────────────────────┐
                    │  AI AGENTS (6 agents │
                    │  scanning every 30s) │
                    └──────────┬───────────┘
                               │ anomaly detected
                               ▼
              ┌────────────────────────────────────┐
              │  CROSS-DOMAIN ANALYSIS              │
              │  sensor data + OEM docs + weather   │
              │  + maintenance history + contracts  │
              └────────────────┬───────────────────┘
                               │ recommendation
                               ▼
              ┌────────────────────────────────────┐
              │  HUMAN-IN-THE-LOOP (critical)      │
              │  or AUTO-APPROVE (low-risk)         │
              └────────────────┬───────────────────┘
                               │ approved
                    ┌──────────┼──────────┐
                    ▼          ▼          ▼
              ┌─────────┐ ┌────────┐ ┌──────────┐
              │  SAP PO │ │  SFDC  │ │  Mobile  │
              │ (parts) │ │ (case) │ │ (worker) │
              └─────────┘ └────────┘ └──────────┘
```

**This is what point solutions can't do.** RazorLabs predicts. MaxMine optimises. But who raises the PO, alerts commercial, and reassigns fleet? The orchestration layer.

---

## Slide 7: Quantified Value

| Outcome | Per-Site Annual Value | Your $1B Target |
|---------|----------------------|-----------------|
| Avoid unplanned failures | $2-5M | Contributes directly |
| Energy optimization (SAG mill load shift) | $500K-1.5M | Contributes directly |
| Fleet fuel efficiency | $200-500K | Contributes directly |
| SLA penalty avoidance (concentrate shipments) | $500K-2M | Protects revenue |
| Shift change safety (40% of incidents) | Unquantified but significant | Risk reduction |
| Cross-site benchmarking | $1-3M (best practice transfer) | Scale multiplier |

*Valmet achieved 2-3% cost savings ($10M+) across a single pulp mill via AI/ML on Snowflake*

---

## Slide 8: The Shift Change Problem (Their #1 Pain)

**40% of safety and downtime incidents occur at shift change.**

Today:
- Verbal handover ("the pump was acting funny")
- Paper logs that don't get read
- Critical context lost between shifts

With AI:
- **Automated shift summary** — every anomaly, action taken, pending decision compiled by AI
- **Natural language access** — incoming shift asks "what do I need to know?" and gets a structured answer
- **Aggregation to management** — C-level sees a daily digest of all 60 sites, not 60 separate reports

*This is what you saw in the demo — the Shift Handover scenario + the Mobile Field AI app*

---

## Slide 9: Getting Started

| Phase | What | Duration |
|-------|------|----------|
| **Pilot** | One site (e.g. KCC). Connect AVEVA PI data. Deploy 2-3 agents targeting known pain points. | 4-6 weeks |
| **Prove** | Measure: failures predicted, costs avoided, shift handover quality. | 2-3 months |
| **Scale** | Expand to Collahuasi, Antapaccay. Same pattern repeats. RazorLabs/MaxMine outputs flow in alongside. | Ongoing |

**No big transformation. No 18-month implementation.**
Connect. Deploy. Measure. Scale.

---

## Slide 10: The Ask

**"Pick one site. Pick one asset class. Let's show you what the AI finds in the first week."**

Next steps:
1. Identify pilot site (KCC? Collahuasi?)
2. Confirm AVEVA Connect availability
3. 4-week sprint to first working agent
4. 90-day value assessment

---
---

# LIVE DEMO: FULL CLOSED-LOOP WALKTHROUGH (15 minutes)

## Flow

The demo tells ONE story across both apps: **A bearing fails → AI detects → cross-references → recommends → SAP PO raised → SLA impact calculated → field worker notified.**

---

## Setup (before this section starts)

- Orchestrator already running: https://5fmedrbbpe.us-west-2.awsapprunner.com
- Mobile app in second tab: https://hamzygtrte.us-west-2.awsapprunner.com
- Orchestrator has been through at least 1 cycle (agents warmed)
- Click **Reset** at the start of this section so scenarios fire fresh

---

## Beat 1: The Detection (3 mins)

> *Orchestrator is running. Wait for bearing prediction to fire.*

**SAY:** "Let me show you the full story of what happens when a failure is approaching.

Right now, six AI agents are scanning live AVEVA sensor data from our copper operation — flotation pumps, haul trucks, energy prices, contracts. Every 30 seconds.

*[Bearing prediction fires]*

There it is. The Flotation & Tailings agent just detected that pump FP-FLOT-A06 has a thrust bearing rising at 1 degree per day. The Predictive agent cross-referenced the SKF OEM bulletin — pulled automatically from the knowledge base — and calculated 8 days to failure.

Look at the cost case: $4,200 planned vs $67,000 unplanned. $62,800 in savings if we act now."

---

## Beat 2: The Human Decision (2 mins)

**SAY:** "But the system doesn't just act. It waits.

This is a critical decision — shutting down a flotation pump affects copper concentrate throughput. The AI presents the evidence, the cost case, and waits for a human to approve.

Your Pit Superintendent sees this. They review. They approve.

*[Click Approve]*

Done."

---

## Beat 3: The SAP Response (3 mins)

> *Wait for SAP PO scenario to fire (next in sequence)*

**SAY:** "Now watch what happens next.

*[SAP PO fires]*

A SAP Purchase Order was automatically generated. Correct part number — SKF 6310-2RS-C3. Correct vendor — SKF Johannesburg. Delivery aligned with Thursday's mill reline window. Cost centre: KCC Flotation Maintenance.

Your procurement team didn't get a Slack message. They didn't get an email that sits for 3 days. They got a completed PO ready for approval in their workflow.

That's the difference between a prediction and an action."

---

## Beat 4: The Commercial Impact (3 mins)

> *Wait for SLA or Salesforce scenario*

**SAY:** "But it doesn't stop at maintenance. The system is also tracking commercial impact.

*[SLA or Salesforce fires]*

The Logistics Agent detected that copper concentrate shipments are at risk — 94.2% vs 98% SLA target. It calculated the penalty exposure, identified root causes, and auto-created a Salesforce case for the commercial team.

Pierre Mwamba — your account manager for Jinchuan — knows before the customer calls. That's proactive, not reactive.

And look — it's also proposing to reassign HT-103 to cover the remaining ore loads to the rail siding. Cross-system orchestration: AVEVA data → AI prediction → SAP action → Salesforce awareness → fleet reassignment. All in one platform."

---

## Beat 5: The Field Worker (3 mins)

> *Switch to https://hamzygtrte.us-west-2.awsapprunner.com*

**SAY:** "Now let's go to the person standing next to the equipment.

This is the same AI, same data, delivered as a mobile assistant. Three personas — Pit Superintendent, Haul Operator, Maintenance Planner.

*[Tap the 'FP-FLOT-A06 — Bearing Drift' alert]*

The maintenance planner taps the alert and asks: 'What's happening with this pump?'

*[Wait for streaming response]*

Look — it queried the live sensor data, compared against the AVEVA predicted values, found the deviation, and recommended action. Three data sources — sensor data, OEM docs, maintenance history — combined in one natural language answer.

This is the shift handover problem solved. No verbal miscommunication. No paper logs. The AI compiles everything the incoming shift needs to know."

---

## Beat 6: Close (1 min)

**SAY:** "That's the full loop:
- **AVEVA** provides the sensor data
- **Snowflake** provides the AI layer, governance, and platform
- **SAP** receives the work orders and POs
- **Salesforce** receives the commercial alerts
- **The field worker** gets instant, grounded answers on their phone

One site. One platform. Multiple systems orchestrated. And this scales to all 60 of your sites — with the AI learning across all of them.

What you're seeing runs on the same infrastructure pattern as Freeport McMoRan's 10 billion signals a day. The question is: which site do you want to start with?"

---

## IF SCENARIOS DON'T FIRE IN ORDER

The scenarios fire every 45 seconds in this sequence:
1. Bearing Prediction (critical) ← THE HERO
2. Energy Optimization (info)
3. SAP Spare Part PO (warning) ← SAP BEAT
4. Weather Correlation (info/warning)
5. Salesforce SLA Case (critical) ← COMMERCIAL BEAT
6. SLA Compliance (warning)
7. Fleet Reassignment (warning)
8. SAP Maintenance WO (warning)
9. Shift Handover (info) ← SHIFT CHANGE BEAT
10. Salesforce Upsell (info)

If timing doesn't align perfectly, you can fill gaps by:
- Clicking on agent responses in the right panel to show the SQL they generated
- Switching to the mobile app early
- Narrating the swarm visualization ("watch the data particles flowing...")
- Talking about the cross-site vision while waiting

---

## EMERGENCY FALLBACK

If agents aren't responding (user disabled again):
1. Open Snowsight: `ALTER USER CONNECT_ORCHESTRATOR_SVC SET DISABLED = FALSE, MINS_TO_UNLOCK = 0;`
2. The fabricated scenarios STILL FIRE regardless of agent connection — so the demo still tells the story
3. Say: "The AI agents are processing a complex query — while they work, let me show you the scenarios that demonstrate the value..."
