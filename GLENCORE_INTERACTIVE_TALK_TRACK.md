# Glencore — Interactive Architecture Talk Track

## How to Use This

The interactive architecture at https://vpesge2diu.us-west-2.awsapprunner.com replaces your slide deck. Navigate by clicking cards. This talk track tells you **what to say** at each panel.

**Navigation:** Click cards to drill in | "← Back" or Escape to return | Modals close with X/Escape

---

## HOME VIEW (Opening — 1 min)

**What's on screen:** Animated flow with particles — Mine Sites → Data Sources → Snowflake → AI Agents → Actions

**SAY:**
"This is the architecture we've built for autonomous operations. Let me walk you through it.

On the left — your mine sites. KCC, Collahuasi, Antapaccay, Mutanda. Thousands of sensors streaming data every second.

In the middle — Snowflake as your single governed data platform. Not just AVEVA data — also SAP, Salesforce, Workday, and enrichment from the Marketplace.

On the right — six AI agents that scan everything every 30 seconds. And when they find something, they act — SAP purchase orders, Salesforce cases, field worker guidance. All autonomous.

Let me show you how the data gets there."

*→ Click "Data Sources"*

---

## BRIDGING OT & IT (2 mins)

**What's on screen:** AVEVA + SAP flow diagrams with Iceberg badges

**SAY:**
"Two integration patterns. Both use Apache Iceberg — the open standard.

AVEVA Connect streams your PI historian data to the cloud. Snowflake reads it via Iceberg. Zero data movement. Zero pipelines. No ETL to build or maintain.

SAP follows the same pattern — Business Data Cloud extracts to an object store, Snowflake reads via Iceberg. SAP manages the extraction. Clean Core.

The result? For the first time, your bearing temperature from PI and your maintenance history from SAP are in the same query. No data engineer needed."

*→ Click the AVEVA flow diagram (shows "Click to explore AVEVA Connect →")*

---

## AVEVA CONNECT VALUE (3 mins)

**What's on screen:** Tab 1 — 8 value prop cards

**SAY:**
"AVEVA Connect gives you cloud-native access to your PI data without any migration.

Two key things to highlight:

**Store and Forward** — if the network between your mine site and the cloud drops, data is buffered at the edge and delivered in chronological order when connectivity resumes. No data loss. No reordering. The same reliability you already trust from PI, extended to the cloud.

**Two SQL statements** — that's literally all it takes to connect. One to create the catalog integration, one to create the database. Tables appear instantly. Any BI tool, any analyst, any AI agent can query them immediately.

And it's open. Apache Iceberg. Not locked into Snowflake or AVEVA. Your data, your choice."

*→ Click "The Power of Together" tab*

---

## POWER OF TOGETHER (3-5 mins, interactive)

**What's on screen:** Tab 2 — 12 clickable use case cards in 3-column grid

**SAY:**
"This is where it gets exciting. AVEVA data plus Snowflake capabilities equals unlimited use cases. Let me show you a few relevant to your operations."

**Click Predictive Maintenance card:**
"Live bearing temps from PI, combined with OEM failure thresholds from the knowledge base, combined with maintenance history from SAP. The AI predicts failures 8 days early and auto-raises the SAP PO. Freeport McMoRan processes 10 billion IoT signals a day on Snowflake for exactly this kind of use case."

**Click Vision Analytics card:**
"Conveyor belt defect detection from cameras. Stockpile volume estimation from drone footage. PPE compliance verification at entry points. Cortex AI can process images and video — same platform, same governance."

**Click Shift Handover AI card:**
"This is the 40% problem your team highlighted. 40% of safety and downtime incidents at shift change. The AI compiles everything — every anomaly detected, every action taken, every pending decision — into a structured handover. No verbal miscommunication. No paper logs that don't get read."

**Click Supply Chain Lineage card:**
"DRC cobalt export restrictions. EU Battery Regulation. You need to trace origin from mine face to smelter to customer. Same platform — Snowflake lineage plus SAP material movements. Proactive compliance, not reactive."

*→ Press Escape to go home, then click "Snowflake" hub*

---

## ONE GOVERNED PLATFORM (2 mins)

**What's on screen:** 8 data source cards including unstructured + video + governance

**SAY:**
"This is the single source of truth. Not just structured sensor data — also your unstructured documents, your video feeds, your commercial data, your workforce data. All governed under one framework.

Horizon gives you RBAC per division — copper CIO sees copper data, zinc CIO sees zinc. Full audit trail. End-to-end lineage. 60 sites, one policy framework.

And the Marketplace — weather, energy prices, LME copper, freight rates. Already there. Zero integration. You just switch it on."

*→ Press Escape, click "AI Agents"*

---

## AI AGENTS (3 mins)

**What's on screen:** 6 clickable agent cards + Edge & ML section

**SAY:**
"Six specialized agents. Each with a different focus. Let me show you the one that matters most for your operations."

**Click Predictive Agent card:**
"This one runs ML-based degradation forecasting. Compares actual sensor trends against AI-predicted failure curves. Cross-references OEM bulletins. Detects bearing failures 8 days early. Freeport uses exactly this pattern.

And look at the Edge Capability — Snowflake Cortex ML can train models centrally on fleet-wide data, then export to ONNX for edge deployment. Central training, distributed inference. Or for lower complexity, the agent REST API is just an HTTPS call from any device."

*→ Close modal, scroll to Edge & ML section*

"Four edge capabilities worth highlighting:
- **REST API** — any device that can make an HTTPS call can query an agent. Truck tablets, control room kiosks, phones.
- **ML at the Edge** — train centrally, deploy per-site. ONNX export or Snowpark containers.
- **Real-time scoring** — Cortex ML functions score new data as it arrives. No batch.
- **Multilingual** — Cortex Translate. DRC operators in French, Chilean operators in Spanish. Same agent."

*→ Press Escape, click "Actions"*

---

## CLOSED LOOP (3 mins)

**What's on screen:** Vertical flow diagram + value quantification + shift change + orchestration gap

**SAY:**
"This is the key slide. The closed loop.

Detect. Analyze. Recommend. Execute.

Predictive tools can tell you a failure is coming — that's valuable. But who raises the SAP purchase order? Who calculates the penalty exposure on the Jinchuan shipment? Who reassigns the fleet to cover the remaining loads? That's the orchestration layer.

Look at the value — per site, per year:
- $2-5M in avoided unplanned failures
- $500K-1.5M in energy optimization
- $500K-2M in SLA penalty avoidance

Scale that across 60 sites and you're well on your way to that $1B efficiency target."

*→ Click "View Full Value Breakdown"*

---

## VALUE PANEL (1 min)

**What's on screen:** Metrics + CTA

**SAY:**
"$2-5M per site. 8 days early detection. 60+ sites connectable.

The ask is simple: pick one site, pick one asset class. We connect the data. We deploy the agents. You measure the value in 90 days.

One site. One connection. Four weeks to first insight.

Which site do you want to start with?"

---

## MINE SITES PANEL (if they ask about multi-site)

*→ Home, click "Mine Sites"*

**SAY:**
"The real power isn't one site. It's sixty.

Today, cross-site comparison requires manual Excel consolidation or slow BW queries. Each site is an island.

With this architecture, a bearing failure pattern detected at KCC can prevent the same failure at Antapaccay — before it happens. One query across all 60 sites. Which site has the best flotation recovery? Answer in seconds, not weeks.

That's the network effect of centralised operational intelligence. And it directly supports your 1.6 million tonne copper target."

---

## FLOW BETWEEN APPS (if doing live demo after)

After the architecture walkthrough, switch to the live demos:

*→ Open https://5fmedrbbpe.us-west-2.awsapprunner.com*

**SAY:** "Let me show you this running live. This is what those 6 agents look like in action..."
*(Follow the demo talk track from GLENCORE_COMPLETE_TALK_TRACKS.md)*

*→ Open https://hamzygtrte.us-west-2.awsapprunner.com*

**SAY:** "And this is what the field worker sees on their phone — same AI, same data, mobile-first..."

---

## OBJECTION RESPONSES (memorise these)

| If They Ask | Say |
|-------------|-----|
| "We already have RazorLabs/MaxMine" | "They're great at what they do. This isn't about replacing them — it's about connecting their outputs with SAP, Salesforce, and your commercial systems. The orchestration layer." |
| "How long to deploy?" | "First site connected in 4 weeks. First agents running in 6 weeks. Value measured in 90 days." |
| "Data sovereignty (DRC/Chile)?" | "Snowflake runs in all major regions. Data stays local. Cross-region queries are federated, not replicated." |
| "We don't have Snowflake yet" | "Consumption-based. No upfront license. You only pay for queries you run. The AVEVA connection itself is near-zero cost." |
| "What about security?" | "Enterprise SSO, RBAC, encryption, full audit trail, network policies. We can present to your CISO team." |
| "Is this real or a demo?" | "The sensor data is live from AVEVA Connect. The AI responses are real Snowflake Cortex queries. The SAP/Salesforce actions are the integration pattern — we wire them to your instances." |
| "What does AVEVA think?" | "This is joint. AVEVA built Connect specifically for this. We presented together at AVEVA World in Milan last month." |

---

## PRE-MEETING CHECKLIST

- [ ] Open https://vpesge2diu.us-west-2.awsapprunner.com — click through all panels
- [ ] Open https://5fmedrbbpe.us-west-2.awsapprunner.com — Reset, let 1 cycle complete
- [ ] Open https://hamzygtrte.us-west-2.awsapprunner.com — verify loads
- [ ] Verify agents: `curl https://5fmedrbbpe.us-west-2.awsapprunner.com/api/debug/test-login` → should show `hasToken: true`
- [ ] If agents broken: `ALTER USER CONNECT_ORCHESTRATOR_SVC SET DISABLED = FALSE, MINS_TO_UNLOCK = 0;`
- [ ] Have Snowsight open as backup (in case you need to run the ALTER USER during the meeting)
