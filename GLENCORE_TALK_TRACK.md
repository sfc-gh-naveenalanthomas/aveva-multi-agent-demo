# Glencore Executive Demo — Talk Track

## Audience: C-Level / VP Operations / VP Digital

## Key Message
**"What if your operations ran themselves — detecting failures before they happen, optimizing costs in real-time, and taking action across SAP, Salesforce, and your OEM knowledge base — autonomously, 24/7?"**

---

## OPENING (2 minutes)

### The Business Problem

"Every mining and process operation faces the same challenge: **you're drowning in sensor data but starving for decisions.**

Your AVEVA historians collect millions of data points per day. Your SAP system holds maintenance records. Your Salesforce tracks delivery commitments. Your OEM manuals sit in SharePoint. But today, a human has to connect all of these — and that human is overloaded, working 12-hour shifts, and making decisions based on the last dashboard they looked at.

What we're about to show you is **autonomous operations** — a system where AI agents continuously monitor your assets, predict failures, calculate the financial impact, and take action across your enterprise systems. Not a chatbot. Not a dashboard. An operational brain that works while your team sleeps."

---

## DEMO PART 1: THE COMMAND CENTER (3 minutes)

> *Open https://5fmedrbbpe.us-west-2.awsapprunner.com — Click Reset, then Stage*

"This is the **Connect Orchestrator**. It's monitoring 20 water pumps and 10 mining haul trucks right now — using live sensor data from AVEVA Connect.

Every 30 seconds, six specialized AI agents autonomously scan your entire operation:"

| Agent | Business Function | What It Replaces |
|-------|-------------------|------------------|
| **Fleet Agent** | Truck health monitoring | Operator doing shift inspections |
| **Field Operator** | Pump condition monitoring | Technician walking rounds |
| **Predictive Agent** | Failure forecasting | Reliability engineer doing weekly reviews |
| **Energy Optimizer** | Electricity cost reduction | Energy manager checking prices manually |
| **Cost & SLA Agent** | Delivery compliance tracking | Commercial team chasing reports |
| **Knowledge Base** | OEM documentation retrieval | Engineer searching SharePoint |

> *Wait for first cycle to complete*

"All six agents just ran. They queried your live operational data, analyzed it, and reported back — in under 60 seconds. No human intervention. No manual SQL. No dashboard refreshing."

---

## DEMO PART 2: PREDICTIVE FAILURE — THE $62K SAVE (4 minutes)

> *Wait for bearing prediction alert*

"Here's where the value is.

The predictive agent just detected that pump **PMP-DMA04-06** has a thrust bearing temperature rising at 1 degree per day. It cross-referenced the SKF OEM bulletin — pulled automatically from your knowledge base — and calculated: **8 days to failure.**

Now look at the business case:"

### Cost Impact

| Scenario | Cost |
|----------|------|
| **Planned replacement** (order bearing kit, schedule Thursday downtime) | $4,200 |
| **Unplanned failure** (emergency shutdown, expedited parts, overtime, lost production) | $67,000 |
| **Net savings from early detection** | **$62,800** |

"That's one pump. You have hundreds. Scale that across your fleet and you're looking at **millions in avoided unplanned downtime per year.**

But here's the governance piece — and this matters for your risk and compliance teams:"

### Human-in-the-Loop

"The system doesn't just act. It **recommends** and waits for approval. Your operator sees the cost case, reviews the evidence, and approves. The AI assists. Humans decide. That's the control framework your board requires."

> *Click Approve*

"Done. SAP purchase order raised. Bearing kit ordered. Maintenance scheduled. One click."

---

## DEMO PART 3: ENTERPRISE INTEGRATION — CLOSED LOOP (3 minutes)

> *Wait for SAP PO / Salesforce / Fleet scenarios*

"This isn't just monitoring — it's a **closed-loop system** that acts across your enterprise:"

### SAP Integration
"When a failure is predicted, the system automatically generates a **SAP Purchase Order** — correct vendor, correct part number, cost center, delivery date aligned with the maintenance window. Your procurement team doesn't get a Slack message. They get a completed PO."

### Salesforce Integration
"When a delivery SLA is at risk, the system creates a **Salesforce Case** — calculates the penalty exposure, notifies the account manager, and documents the root cause. Your commercial team knows before the customer calls."

### Fleet Reassignment
"When a truck goes down, the system proposes a **fleet reassignment** through SAP Transport Management. Which healthy truck is closest? Does it have compatible capacity? Can it reach the pickup in time? The AI answers all of this in seconds."

---

## DEMO PART 4: ENERGY COST OPTIMIZATION (2 minutes)

> *Wait for energy optimization scenario*

"Your process water pumps in DMA02 and DMA03 are non-critical — they fill buffer tanks. The energy agent monitors ERCOT electricity prices in real-time and knows:

- **Peak price right now:** $85/MWh
- **Off-peak price at 2AM:** $38/MWh
- **Savings from shifting 4 pumps to off-peak:** $340/day → **$7,500/month**

It identifies which pumps can safely shift without impacting your critical operations (DMA01 and DMA04 remain running 24/7). That's money back in your margin — automatically, every day."

---

## DEMO PART 5: FIELD OPERATOR — AI AT THE EDGE (2 minutes)

> *Switch to https://hamzygtrte.us-west-2.awsapprunner.com*

"Now let's talk about your frontline workers.

This is the same AI — same data, same agents — but delivered as a **mobile-first assistant** for the field. Three personas, three use cases:"

| Persona | Use Case | Value |
|---------|----------|-------|
| **Plant Manager** | Morning overview — which assets need attention? | Replaces 45-minute shift briefing |
| **Truck Operator** | Real-time alert — is this reading dangerous? | Faster decisions, fewer false stops |
| **Maintenance Planner** | Run hours + OEM intervals + parts availability | Eliminates manual SOP lookup |

"The agent combines live sensor data, maintenance history, AND your OEM documentation in a single answer. Today, that's three different systems your planner checks manually."

---

## CLOSING: THE BUSINESS CASE (2 minutes)

"Let me summarise the business outcomes we demonstrated in the last 10 minutes:"

### Quantified Value

| Outcome | Annual Impact (scaled) |
|---------|----------------------|
| Predictive maintenance — avoid unplanned failures | **$2-5M** avoided downtime |
| Energy optimization — load shifting to off-peak | **$90K+** electricity savings |
| SLA compliance — avoid penalties through proactive fleet management | **$500K+** penalty avoidance |
| Workforce productivity — automated monitoring replaces manual rounds | **30-40%** reduction in inspection hours |
| Speed to decision — from days of analysis to 60 seconds | **10x faster** mean-time-to-action |

### What Makes This Different

1. **It's live data** — not a simulation. AVEVA Connect sensors streaming into Snowflake in real-time.
2. **It's autonomous** — not a dashboard. The system acts, not waits.
3. **It's governed** — human-in-the-loop for critical decisions, auto-approve for low-risk.
4. **It's integrated** — SAP, Salesforce, OEM docs, weather, energy markets — all connected.
5. **It's built on your existing stack** — AVEVA Connect + Snowflake. No new infrastructure.

### The Ask

"We can deploy this pattern against your AVEVA data in Snowflake within weeks — not months. The agents are configured, not coded. You bring the data. We bring the AI layer.

What operations would you want this running against first?"

---

## OBJECTION HANDLING

| Objection | Response |
|-----------|----------|
| "Is this real or a demo?" | "The sensor data is live from AVEVA Connect. The AI agent responses are real Snowflake Cortex queries. The SAP/SF actions are the integration pattern — we wire them to your instances." |
| "What about hallucinations?" | "Every agent answer is grounded in your data via semantic views. The agent writes SQL, executes it, and reports results. No fabrication — if the data doesn't support the answer, the agent says so." |
| "How long to deploy?" | "Agent configuration is declarative — no model training. If your AVEVA data is in Snowflake (via Connect), we can stand up the first agent in days. Full orchestrator: weeks." |
| "What about security?" | "All data stays in Snowflake. Agents run in your account. No data leaves your governance perimeter. Human-in-the-loop for any action above a configurable risk threshold." |
| "We already have dashboards" | "Dashboards require someone looking at them. This system looks for you — 24/7, every 30 seconds — and only surfaces what matters. It's the difference between a security camera and a security guard." |
| "What's the cost?" | "Snowflake consumption-based pricing. No upfront licenses. The agents use your existing warehouse. Typical cost: less than one avoided unplanned failure per month." |

---

## SETUP CHECKLIST

- [ ] Open https://5fmedrbbpe.us-west-2.awsapprunner.com in Chrome
- [ ] Open https://hamzygtrte.us-west-2.awsapprunner.com in a second tab
- [ ] Click **Reset** then **Stage** on the orchestrator
- [ ] Let one full cycle complete before the audience arrives (warms the warehouse)
- [ ] Have the architecture diagram ready as backup (ARCHITECTURE.md)
