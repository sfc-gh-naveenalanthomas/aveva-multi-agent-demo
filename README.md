# AVEVA Multi-Agent Demo

Multi-agent autonomous operations demo built for **AVEVA World 2026**. Powered by Snowflake Cortex Agents and deployed on AWS App Runner.

## Apps

### Connect Orchestrator (`connect-orchestrator/`)
A multi-agent swarm that autonomously monitors industrial assets (20 water pumps, 10 mining haul trucks). Every 30 seconds, a master orchestrator consults 6 specialized AI agents:

- **Fleet Agent** — truck telemetry analytics
- **Field Operator** — pump health monitoring via AVEVA sensor data
- **Predictive Agent** — bearing degradation forecasting
- **Energy Optimizer** — ERCOT electricity price optimization
- **Cost & SLA Agent** — delivery compliance tracking
- **Knowledge Base** — OEM docs and SOPs via Cortex Search

Features human-in-the-loop approval for critical actions, SAP purchase order generation, and Salesforce case creation.

**Stack:** React + TypeScript (Vite) frontend, Express + WebSocket backend, Snowflake Cortex Agents REST API.

### Field Operator (`field_operator/`)
Mobile-first AI field assistant with iPhone mockup UI. Supports 3 personas (Plant Director, Truck Operator, Maintenance Planner) with real-time EN/IT language toggle via Cortex Translate.

**Stack:** Flask + Python, single-page HTML/CSS/JS frontend, Snowflake Cortex Agent (`FIELD_OPERATOR_AGENT`) with 3 tools.

## Deployment

Both apps run on AWS App Runner (us-west-2) backed by ECR container images.

### Environment Variables
```
SNOWFLAKE_ACCOUNT=SFSENORTHAMERICA-POLARIS1
SNOWFLAKE_USER=<service_user>
SNOWFLAKE_PASSWORD=<password>
SNOWFLAKE_WAREHOUSE=compute_wh
SNOWFLAKE_ROLE=accountadmin
```

## Snowflake Objects

| Object | Type | Database |
|--------|------|----------|
| FLEET_DATA_AGENT | Cortex Agent | AVEVA_WORLD_DEMO |
| FIELD_OPERATOR_AGENT | Cortex Agent | AVEVA_WORLD_DEMO |
| PREDICTIVE_AGENT | Cortex Agent | AVEVA_WORLD_DEMO |
| ENERGY_OPTIMIZER_AGENT | Cortex Agent | AVEVA_WORLD_DEMO |
| COST_SLA_AGENT | Cortex Agent | AVEVA_WORLD_DEMO |
| INDUSTRIAL_DOCS_SEARCH | Cortex Search | AVEVA_WORLD_DEMO |
| AVEVA_CLD_DATA | Iceberg REST Catalog | Live AVEVA Connect sensor data |
