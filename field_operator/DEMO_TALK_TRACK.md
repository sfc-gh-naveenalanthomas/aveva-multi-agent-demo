# AVEVA Field AI — Demo Talk Track

## AVEVA World 2026 — "The Edge" Demo

**App URL:** http://localhost:5001
**Runtime:** Docker (Flask + HTML/CSS/JS)
**Agent:** `AVEVA_CONNECT.PUBLIC.FIELD_OPERATOR_AGENT`

---

## Architecture

```
Phone UI (HTML/CSS/JS)
    |
    v
Flask Backend (server.py)
    |  POST /api/chat/stream (SSE)
    v
Cortex Agent REST API (streaming)
    |
    +-- query_truck_data (text-to-SQL via FLEET_SEMANTIC_VIEW)
    |       -> 10 mining haul trucks, 24 sensors, live from AVEVA Connect
    |
    +-- query_pump_data (text-to-SQL via PUMP_SEMANTIC_VIEW)
    |       -> 25 water pumps, 23 sensors, AVEVA predicted vs actual
    |
    +-- knowledge_search (Cortex Search)
            -> 28 OEM docs, SOPs, incident reports
```

## Data Sources (all real)

| Source | Description | Volume |
|--------|-------------|--------|
| **AVEVA CLD — Trucks** | 10 mining haul trucks (101-110), live stream | 3.8M+ rows |
| **AVEVA CLD — Pumps** | 25 water pumps across 4 DMA zones, with AVEVA predictions (76 sensor channels) | 7.6M+ rows |
| **Industrial Knowledge Base** | OEM bulletins (SKF, Sulzer, WEG), SOPs, incident reports | 28 docs |
| **SAP Maintenance Orders** | Work orders with priority, status, costs | 40 records |
| **SAP Spare Parts** | Parts inventory with lead times and stock | 29 records |

---

## Recording Guide

### Setup

1. Start Docker: `docker compose up -d --build`
2. Open browser: http://localhost:5001
3. Screen record the browser window (full screen recommended)
4. Total time: ~5 minutes (3 personas x ~90 seconds each)

---

## Persona 1: Plant Manager

**Tab:** Already selected by default

**Action:** Tap the first red alert — "Truck 108 — Coolant Running Hot"

### Narration

**Before tapping:**
> "The plant manager starts their day and sees live alerts pulled from AVEVA Connect. Truck 108 has been flagged for high coolant temperatures. They tap it."

**While streaming:**
> "The Cortex Agent is now querying live sensor data from Snowflake — this is real data from 10 mining haul trucks streaming through AVEVA Connect into Snowflake via Iceberg. Watch the response stream in real-time."

**After response:**
> "The agent queried the actual truck telemetry, found the coolant is at 90 degrees Celsius — within normal range — and gave a clear recommendation: no action needed. No hallucination, just data."

---

## Persona 2: Truck Operator

**Action:** Tap the "Truck Operator" tab. Wait for push notification to slide in. Tap the notification.

### Narration

**Before tapping the tab:**
> "Now the truck operator. They're out on the haul road. When they open the app —"

**Push notification appears + phone vibrates:**
> "— they get a push alert. Coolant temperature is spiking on their truck. They tap it."

**While streaming:**
> "The same Cortex Agent, but now it's pulling Truck 108's data specifically for the operator. It's using text-to-SQL against a semantic view over the live AVEVA data."

**After response:**
> "The operator gets an immediate, actionable answer — is it safe to keep driving or pull over — grounded in the actual sensor reading, not a guess."

---

## Persona 3: Maintenance Planner

**Action:** Tap the "Maint. Planner" tab. Tap the first red alert — "PMP-DMA02D-21 — High Run Hours"

### Narration

**Before tapping:**
> "The maintenance planner needs to decide what to schedule next. They see a pump that may be overdue for service."

**While streaming:**
> "Now watch — the agent uses two tools. It queries the pump sensor data for run hours, AND searches the industrial knowledge base for the maintenance SOP and spare parts list. You can see the live SSE stream on the right panel."

**After response:**
> "The planner gets the actual run hours from the live data, the recommended maintenance interval from the OEM documentation, and the specific parts to order — all in one answer. That's three data sources combined by a single Cortex Agent."

---

## Closing

> "Three personas, one agent, real data. AVEVA operational data, OEM knowledge, SAP maintenance records — all converging in Snowflake. This is Cortex Agent at the edge."

---

## Recording Tips

- **Start on Plant Manager tab** — it loads by default
- **Tap the first red alert** for each persona (the most dramatic one)
- **Wait 3-4 seconds** after the typing indicator before narrating the streaming
- **On Truck Operator tab**, pause to let the push notification animate in before tapping
- **The API log panel on the right** shows live streaming progress — gesture at it
- **The data sources panel on the left** shows what the agent accesses — mention once in opening
- **Per-persona chat persists** — you can switch back to any tab and see previous conversations

## Technical Highlights to Mention

- **Real AVEVA CLD data** — live Iceberg tables, not fabricated demo data
- **Cortex Agent REST API** — visible in the API log panel, streaming SSE
- **3 tools** — text-to-SQL (trucks), text-to-SQL (pumps), Cortex Search (docs)
- **Semantic Views** — natural language to SQL, no SQL knowledge required
- **120s / 50K token budget** — enough for multi-tool orchestration
- **Streaming responses** — text appears word-by-word, feels instant

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Agent timeout | Warehouse may be suspended. Run any query first to warm it. |
| Connection error | Check Docker has `~/.snowflake` mounted. Run `docker compose logs`. |
| Slow first query | First query warms the warehouse (~5-10s extra). Subsequent are faster. |
| Push notification missing | Only shows when switching TO the Truck Operator tab with no messages. |
