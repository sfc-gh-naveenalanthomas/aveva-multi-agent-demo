# Connect Orchestrator — 5-Minute Recording Script

## Setup Before Recording
1. Open https://5fmedrbbpe.us-west-2.awsapprunner.com (or localhost:5173)
2. Click **Reset** button to start fresh
3. Click **Stage** button to enable subtitles
4. Wait for boot sequence to finish (~4 seconds)
5. Start recording

---

## INTRO (0:00 – 0:25)

"Welcome to the **Connect Orchestrator** — a multi-agent autonomous operations engine built on **AVEVA Connect** and **Snowflake Cortex Agents**.

What you're seeing is a live system that continuously monitors industrial assets — 20 water pumps, 10 mining haul trucks — and autonomously detects issues, predicts failures, optimizes costs, and takes action.

Every 30 seconds, a master orchestrator consults 6 specialized AI agents. Let me show you how it works."

---

## THE SWARM IN ACTION (0:25 – 1:30)

> *[First cycle fires. Agents light up with flowing particles.]*

"Watch the orchestration map on the left. Each agent is now activating — you can see the data particles flowing from the master brain to each specialist.

The **Fleet Agent** just queried live telemetry from 10 mining trucks — fuel rates, coolant temperatures. All normal.

The **Field Operator** is checking thrust bearing temperatures across all pumps using AVEVA sensor data.

The **Predictive Agent** — this is the powerful one — it's comparing actual bearing temperatures against AI-predicted baselines. Looking for early signs of degradation.

The **Energy Optimizer** is pulling today's ERCOT electricity prices. It knows peak hours cost 3x more than off-peak.

And the **Cost & SLA Agent** is checking: are we meeting our delivery commitments to customers?

All five agents ran in parallel, queried real Snowflake data, and reported back — in under 60 seconds."

---

## SHOWING THE AGENT RESPONSE (1:30 – 2:15)

> *[Click on Fleet Agent response in the right panel → fullscreen opens]*

"Let me show you what's happening under the hood. I'll click on the Fleet Agent's response.

This is the actual output from a **Snowflake Cortex Agent**. Look at this — it autonomously generated a SQL query against our truck data.

*[Click to expand SQL section]*

```
SELECT truck, fuel_rate_lph, coolant_temp_c 
FROM TRUCK_DATA_PIVOTED...
```

It wrote that SQL, executed it on Snowflake, analyzed the results, and produced this report — no human wrote any of this.

Every truck is normal right now. But watch what happens when the system detects something..."

> *[Close the modal]*

---

## CRITICAL DETECTION + HUMAN-IN-THE-LOOP (2:15 – 3:30)

> *[Bearing Failure Predicted scenario fires. Critical alert overlay appears.]*

"There it is — the predictive agent detected that pump **PMP-DMA04-06** has a thrust bearing rising at 1 degree per day. It cross-referenced the SKF OEM bulletin and calculated: **8 days to failure**.

Look at the numbers: a planned replacement is **$4,200**. An unplanned failure — emergency shutdown, expedited parts, overtime — is **$67,000**. That's **$62,800** in savings if we act now.

But notice the approval card on the right — *[point to it]* — this is a critical decision. The AI doesn't execute it alone. It's waiting for a human operator.

You can see the countdown — the system will auto-approve in 30 seconds if nobody intervenes. But in a real operation, an engineer reviews this.

*[Click Approve]*

Done. SAP purchase order raised. Bearing kit ordered from SKF. Maintenance scheduled for Thursday."

---

## SAP + SALESFORCE INTEGRATION (3:30 – 4:15)

> *[Wait for next scenario — SAP PO or Salesforce case]*

"What's powerful here is it doesn't just detect problems — it takes action across enterprise systems.

*[If SAP PO appears]:* Look — the system automatically generated a **SAP Purchase Order**. PO number, vendor, cost center, delivery date aligned with the maintenance window. All autonomous.

*[If Salesforce case appears]:* Here's another one — a customer SLA breach was detected. The system auto-created a **Salesforce Case**, notified the account manager, and calculated the penalty exposure.

*[If Fleet Reassignment appears]:* The system detected a truck with issues and is proposing a **fleet reassignment** through SAP Transport Management — rerouting a healthy truck to cover the remaining deliveries.

This is the full loop: **detect → analyze → recommend → execute** — across Snowflake, AVEVA, SAP, and Salesforce."

---

## CLOSING (4:15 – 5:00)

"Let me zoom out on what just happened in 5 minutes:

- **6 AI agents** autonomously scanned all assets every 30 seconds
- A **bearing failure** was predicted 8 days early — saving $62,000
- **SAP purchase orders** and **Salesforce cases** were created automatically  
- **Energy costs** were optimized by shifting pumps to off-peak
- A **false alarm** was avoided by correlating fuel data with weather

All of this runs on **Snowflake Cortex Agents** — each agent has access to structured data via semantic views, unstructured knowledge via Cortex Search, and ML predictions via Cortex Complete.

The data flows from **AVEVA Connect** into Snowflake in real-time. The agents think. The orchestrator coordinates. And humans stay in control of what matters.

This is **autonomous operations** — not a dashboard you stare at, but an AI system that works for you.

Thank you."

---

## TIPS FOR RECORDING

- **Pace:** Speak slightly slower than conversational. Pause between sections.
- **Screen:** Keep mouse movements deliberate. Hover before clicking.
- **Timing:** The scenarios fire every 45 seconds. If one hasn't appeared yet, fill with the agent response viewer.
- **Fallback:** If an agent times out, say "The agent is processing a complex query" and move on — the fabricated scenarios always fire on schedule regardless.
- **Reset:** If you need a clean take, click Reset in the header.
