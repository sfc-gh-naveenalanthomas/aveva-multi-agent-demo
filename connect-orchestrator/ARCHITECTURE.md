# Connect Orchestrator — Architecture

## System Architecture (High-Level)

```mermaid
graph TB
    subgraph Industrial Assets
        PUMPS[("20 Water Leakage Pumps<br/>DMA01-04")]
        TRUCKS[("10 Mining Haul Trucks<br/>Trucks 101-110")]
        SCADA["SCADA / PLCs"]
    end

    subgraph AVEVA Connect
        CLD["AVEVA Connect<br/>Cloud Data Layer"]
        PI["AVEVA PI Server<br/>(Historian)"]
    end

    subgraph External Data Sources
        ERCOT["ERCOT Grid API<br/>Electricity Prices"]
        WEATHER["Weather Service<br/>Calgary Wind/Temp"]
        SAP["SAP ERP<br/>Work Orders & POs"]
        SF_CRM["Salesforce<br/>Delivery SLAs"]
    end

    subgraph Snowflake
        direction TB
        subgraph "AVEVA_CLD_DATA (IoT Lake)"
            PUMP_TBL["water_leakage_pump_narrow_live<br/>6 sensors × 20 pumps"]
            TRUCK_TBL["mining_haul_truck_narrow_live<br/>4 sensors × 10 trucks"]
        end

        subgraph "AVEVA_WORLD_DEMO.PUBLIC (AI Layer)"
            FLEET_AGENT["FLEET_DATA_AGENT<br/>Cortex Agent"]
            FIELD_AGENT["FIELD_OPERATOR_AGENT<br/>Cortex Agent"]
            PRED_AGENT["PREDICTIVE_AGENT<br/>Cortex Agent"]
            ENERGY_AGENT["ENERGY_OPTIMIZER_AGENT<br/>Cortex Agent"]
            COST_AGENT["COST_SLA_AGENT<br/>Cortex Agent"]
            SEARCH["INDUSTRIAL_DOCS_SEARCH<br/>Cortex Search Service<br/>28 docs: OEM bulletins, SOPs, incidents"]
        end

        CORTEX_ML["Cortex ML<br/>mistral-large2"]
    end

    subgraph Connect Orchestrator
        MASTER["Master Orchestrator<br/>(30s cycle)"]
        WS["WebSocket / SSE<br/>Real-time broadcast"]
        UI["React Dashboard<br/>Command Center"]
    end

    subgraph Governance
        AUTO["Auto-Approve<br/>(low-risk)"]
        HITL["Human-in-the-Loop<br/>(critical/warning)"]
    end

    %% Data Flow
    PUMPS --> PI
    TRUCKS --> PI
    SCADA --> PI
    PI --> CLD
    CLD -->|"Streaming ingestion"| PUMP_TBL
    CLD -->|"Streaming ingestion"| TRUCK_TBL

    ERCOT -->|"API ingest"| ENERGY_AGENT
    WEATHER -->|"Context enrichment"| PRED_AGENT
    SAP -->|"ERP data"| COST_AGENT
    SF_CRM -->|"SLA contracts"| COST_AGENT

    %% Agent Access
    PUMP_TBL --> FIELD_AGENT
    PUMP_TBL --> PRED_AGENT
    TRUCK_TBL --> FLEET_AGENT
    TRUCK_TBL --> COST_AGENT
    SEARCH --> FIELD_AGENT
    SEARCH --> PRED_AGENT
    CORTEX_ML --> PRED_AGENT

    %% Orchestration
    MASTER -->|"Consults sequentially"| FLEET_AGENT
    MASTER -->|"Consults sequentially"| FIELD_AGENT
    MASTER -->|"Consults sequentially"| PRED_AGENT
    MASTER -->|"Consults sequentially"| ENERGY_AGENT
    MASTER -->|"Consults sequentially"| COST_AGENT

    MASTER --> WS
    WS --> UI

    %% Governance
    MASTER -->|"severity=info"| AUTO
    MASTER -->|"severity=critical/warning"| HITL
    HITL -->|"Operator decision"| UI
```

## Data Lineage (Detailed)

```mermaid
flowchart LR
    subgraph "Physical Assets"
        P1["Pump Sensors<br/>Bearing Temp, Vibration,<br/>Efficiency, Current,<br/>Power, Pressure"]
        T1["Truck Sensors<br/>Coolant Temp, Fuel Rate,<br/>Engine Load, Ground Speed"]
    end

    subgraph "AVEVA Layer"
        PI["AVEVA PI<br/>Time-Series Historian"]
        CONNECT["AVEVA Connect<br/>Cloud Data Layer<br/>(CLD)"]
    end

    subgraph "Snowflake Data Platform"
        RAW["AVEVA_CLD_DATA<br/>Schema: CLD UUID<br/>───────────────<br/>pump_narrow_live<br/>truck_narrow_live"]
        
        DEMO["AVEVA_WORLD_DEMO.PUBLIC<br/>───────────────<br/>FLEET_SUMMARY_VIEW<br/>PUMP_HEALTH_VIEW<br/>DELIVERY_SLA_VIEW<br/>ENERGY_PRICES_VIEW"]
        
        DOCS["Cortex Search<br/>INDUSTRIAL_DOCS_SEARCH<br/>───────────────<br/>OEM Bulletins (12)<br/>SOPs (8)<br/>Incident Reports (8)"]
    end

    subgraph "Snowflake Cortex AI"
        A1["FLEET_DATA_AGENT"]
        A2["FIELD_OPERATOR_AGENT"]
        A3["PREDICTIVE_AGENT"]
        A4["ENERGY_OPTIMIZER_AGENT"]
        A5["COST_SLA_AGENT"]
    end

    subgraph "Orchestration & UI"
        ORCH["Connect Orchestrator<br/>Master Agent<br/>(Node.js + Express)"]
        DASH["Real-Time Dashboard<br/>(React + WebSocket)"]
    end

    P1 --> PI
    T1 --> PI
    PI -->|"Continuous stream"| CONNECT
    CONNECT -->|"Native connector"| RAW
    RAW -->|"Views & transforms"| DEMO
    
    DEMO --> A1
    DEMO --> A2
    DEMO --> A3
    DEMO --> A4
    DEMO --> A5
    DOCS --> A2
    DOCS --> A3

    A1 --> ORCH
    A2 --> ORCH
    A3 --> ORCH
    A4 --> ORCH
    A5 --> ORCH

    ORCH -->|"WebSocket events"| DASH
```

## Agent Interaction Pattern

```mermaid
sequenceDiagram
    participant O as Master Orchestrator
    participant F as Fleet Agent
    participant FO as Field Operator
    participant P as Predictive Agent
    participant K as Knowledge Search
    participant E as Energy Optimizer
    participant C as Cost & SLA Agent
    participant UI as Dashboard
    participant H as Human Operator

    Note over O: Cycle starts (every 30s)
    O->>UI: orchestrator:cycle_start

    O->>F: "Any trucks with fuel >45 L/h?"
    F-->>O: "Truck 105: 48.2 L/h (elevated)"
    O->>UI: agent:response (fleet)

    O->>FO: "Any pumps with bearing >75°C?"
    FO-->>O: "PMP-DMA04-06: 77.8°C rising"
    O->>UI: agent:response (field)

    O->>P: "Bearing temp trending above predicted?"
    P->>K: Search "bearing degradation threshold"
    K-->>P: SKF Bulletin B-2024-003
    P-->>O: "Failure in 8 days. Replace now: $4,200 vs $67,000"
    O->>UI: orchestrator:scenario (critical)

    O->>UI: action:proposed (requires approval)
    UI->>H: "Approve bearing replacement?"
    H->>UI: Approve
    UI->>O: action:approved
    O->>UI: Savings +$62,800

    O->>E: "Current ERCOT prices vs forecast?"
    E-->>O: "Shift DMA02 to off-peak: $340/day savings"
    O->>UI: orchestrator:scenario (info)
    Note over O: Auto-approved (low-risk policy)
    O->>UI: action:auto_approved

    O->>C: "On-time delivery vs SLA target?"
    C-->>O: "94.2% vs 98% target. Penalty risk: $45,600"
    O->>UI: orchestrator:scenario (warning)
    O->>UI: action:proposed (requires approval)

    O->>UI: orchestrator:cycle_complete
```

## Technology Stack

```mermaid
graph LR
    subgraph Frontend
        REACT["React 19"]
        VITE["Vite 8"]
        TW["TailwindCSS 4"]
        FM["Framer Motion 12"]
        ZU["Zustand 5"]
        RC["Recharts 3"]
    end

    subgraph Backend
        EXPRESS["Express 5"]
        TSX["tsx (TypeScript)"]
        WS_LIB["ws (WebSocket)"]
        SF_SDK["snowflake-sdk"]
    end

    subgraph "Snowflake Services"
        AGENTS_SVC["Cortex Agents<br/>(REST API)"]
        SEARCH_SVC["Cortex Search<br/>(arctic-embed)"]
        COMPLETE["Cortex Complete<br/>(mistral-large2)"]
    end

    subgraph "Data Sources"
        AVEVA_CLD["AVEVA Connect CLD"]
        ERCOT_API["ERCOT API"]
        SAP_API["SAP S/4HANA"]
    end

    REACT --> ZU
    ZU --> WS_LIB
    WS_LIB --> EXPRESS
    EXPRESS --> SF_SDK
    SF_SDK --> AGENTS_SVC
    SF_SDK --> SEARCH_SVC
    SF_SDK --> COMPLETE
    AVEVA_CLD --> SF_SDK
    ERCOT_API --> AGENTS_SVC
    SAP_API --> AGENTS_SVC
```
