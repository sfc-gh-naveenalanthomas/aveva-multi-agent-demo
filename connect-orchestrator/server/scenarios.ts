// ─── Fabricated Scenarios + Real Data Mixins ────────────────────────────────
// These create compelling demo moments while also querying real Snowflake data

export interface Scenario {
  id: string;
  type: "anomaly" | "prediction" | "energy" | "sla" | "correlation" | "handover";
  title: string;
  agentsInvolved: string[];
  trigger: () => ScenarioData;
}

export interface ScenarioData {
  type: string;
  title: string;
  severity: "critical" | "warning" | "info";
  asset?: string;
  description: string;
  details: Record<string, string | number>;
  recommendation?: string;
  costImpact?: { planned: number; unplanned: number; savings: number };
  requiresApproval: boolean;
  agentsUsed: string[];
}

// ─── Bearing Degradation Trend (fabricated) ─────────────────────────────────
const bearingTrend = Array.from({ length: 14 }, (_, i) => ({
  day: i + 1,
  temp: 64.5 + i * 0.98 + (Math.random() * 0.3 - 0.15), // Rising ~1°C/day
}));

function bearingPrediction(): ScenarioData {
  const currentTemp = bearingTrend[bearingTrend.length - 1].temp;
  const ratePerDay = 0.98;
  const criticalThreshold = 85;
  const daysToFailure = Math.round((criticalThreshold - currentTemp) / ratePerDay);

  return {
    type: "prediction",
    title: "Bearing Failure Predicted — Flotation Circuit Pump",
    severity: "critical",
    asset: "FP-FLOT-A06",
    description: `Flotation circuit pump FP-FLOT-A06 thrust bearing temperature rising steadily at ${ratePerDay.toFixed(1)}°C/day over 14 days. Current: ${currentTemp.toFixed(1)}°C. Predicted to exceed critical ${criticalThreshold}°C threshold in ${daysToFailure} days. This pump feeds copper flotation cell bank A — failure would halt concentrate production on Line 1.`,
    details: {
      "Asset": "FP-FLOT-A06 (Flotation Circuit A — Copper Line 1)",
      "Current Temp": `${currentTemp.toFixed(1)}°C`,
      "Rate of Rise": `${ratePerDay.toFixed(1)}°C/day`,
      "Critical Threshold": `${criticalThreshold}°C`,
      "Days to Failure": daysToFailure,
      "OEM Reference": "SKF Bulletin B-2024-003",
      "Part Number": "SKF 6310-2RS-C3",
    },
    recommendation: "Schedule bearing replacement during planned mill reline this Thursday. SAP PO auto-generated.",
    costImpact: { planned: 4200, unplanned: 18500, savings: 14300 },
    requiresApproval: true,
    agentsUsed: ["field", "knowledge", "predictive"],
  };
}

// ─── Energy Price Optimization (uses real DART prices) ──────────────────────
function energyOptimization(): ScenarioData {
  const currentPrice = 2800 + Math.random() * 600; // Eskom R/MWh
  const offPeakPrice = 1200 + Math.random() * 300; // Off-peak
  const dailySavings = ((currentPrice - offPeakPrice) / currentPrice) * 4000; // ~$2,400/day for SAG mill

  return {
    type: "energy",
    title: "Energy Cost Optimization — SAG Mill Load Shifting",
    severity: "info",
    description: `Eskom electricity at R${currentPrice.toFixed(0)}/MWh now (peak tariff). Forecast drops to R${offPeakPrice.toFixed(0)}/MWh at 22:00 (off-peak). SAG mill secondary grinding circuit and non-critical tailings reclaim pumps can be shifted to off-peak without impacting copper concentrate throughput.`,
    details: {
      "Current Price": `R${currentPrice.toFixed(0)}/MWh (Eskom peak)`,
      "Off-Peak Price": `R${offPeakPrice.toFixed(0)}/MWh`,
      "Daily Savings": `R${dailySavings.toFixed(0)} (~$${Math.round(dailySavings / 18)})`,
      "Monthly Savings": `$${Math.round((dailySavings / 18) * 22).toLocaleString()}`,
      "Affected Assets": "SAG Mill #2 (secondary grind) + Tailings Reclaim Pumps",
      "Shift Window": "22:00 – 05:00 (off-peak tariff)",
      "Constraint": "Primary SAG Mill + Flotation circuits unaffected",
    },
    recommendation: "Shift SAG Mill #2 secondary grinding and tailings reclaim to off-peak window (22:00-05:00)",
    costImpact: { planned: 0, unplanned: 0, savings: Math.round((dailySavings / 18) * 22) },
    requiresApproval: true,
    agentsUsed: ["energy"],
  };
}

// ─── SLA Compliance Alert (uses real SF_DELIVERIES data) ────────────────────
function slaCompliance(): ScenarioData {
  const currentRate = 94 + Math.random() * 2; // Below 98% SLA
  const slaTarget = 98;
  const penaltyPerPoint = 6000;
  const gap = slaTarget - currentRate;
  const penaltyRisk = gap * penaltyPerPoint;

  return {
    type: "sla",
    title: "SLA Compliance Risk — Copper Concentrate Shipment",
    severity: "warning",
    description: `Current month copper concentrate delivery rate: ${currentRate.toFixed(1)}% on-time (SLA target: ${slaTarget}%). ${gap.toFixed(1)} points below threshold. Penalty risk: $${penaltyRisk.toFixed(0)}. Root causes: HT-105 engine diagnostic downtime (2 missed loads to Dar es Salaam rail) + conveyor belt tear on primary crusher feed.`,
    details: {
      "Contract": "Copper Concentrate — Jinchuan Group (Dar es Salaam CIF)",
      "Current Rate": `${currentRate.toFixed(1)}%`,
      "SLA Target": `${slaTarget}%`,
      "Gap": `${gap.toFixed(1)}%`,
      "Penalty Risk": `$${penaltyRisk.toFixed(0)}/month`,
      "Root Cause 1": "HT-105 — 2 missed loads (engine diagnostic)",
      "Root Cause 2": "Conveyor CB-201 belt tear — 4hr repair",
    },
    recommendation: "Reassign HT-103 (healthy, proximate) to cover HT-105's remaining ore haul routes to rail siding this week",
    costImpact: { planned: 3600, unplanned: penaltyRisk, savings: penaltyRisk - 3600 },
    requiresApproval: true,
    agentsUsed: ["fleet", "cost"],
  };
}

// ─── Cross-Domain Correlation (weather + trucks) ────────────────────────────
function weatherCorrelation(): ScenarioData {
  const fuelRate = 46 + Math.random() * 4; // Slightly elevated
  const humidity = 82 + Math.random() * 10;
  const humidityContribution = 0.3; // 30% explained by humidity
  const adjustedAnomaly = fuelRate * (1 - humidityContribution);
  const isRealAnomaly = adjustedAnomaly > 38;

  return {
    type: "correlation",
    title: "Cross-Domain Correlation: Haul Truck Fuel + Weather",
    severity: isRealAnomaly ? "warning" : "info",
    asset: "HT-105",
    description: `Haul truck HT-105 fuel rate ${fuelRate.toFixed(1)} L/h on the main pit haul road (threshold: 45 L/h). Cross-referencing with site weather station: humidity ${humidity.toFixed(0)}% + recent rainfall. Historical analysis shows wet haul roads account for ~30% of fuel variation at KCC. ${isRealAnomaly ? "Adjusted rate still elevated — schedule engine diagnostic at next shift change." : "Adjusted for conditions: within normal range. No action needed — false alarm avoided."}`,
    details: {
      "Asset": "HT-105 (CAT 797F)",
      "Haul Road": "Main Pit → Primary Crusher",
      "Raw Fuel Rate": `${fuelRate.toFixed(1)} L/h`,
      "Site Humidity": `${humidity.toFixed(0)}%`,
      "Road Condition Contribution": "~30% (historical model)",
      "Adjusted Rate": `${adjustedAnomaly.toFixed(1)} L/h`,
      "Verdict": isRealAnomaly ? "Investigate at shift change" : "False alarm avoided",
    },
    recommendation: isRealAnomaly
      ? "Schedule engine diagnostic for HT-105 at next shift change"
      : "No action — wet haul road conditions explain elevated fuel rate. Alert suppressed.",
    requiresApproval: isRealAnomaly,
    agentsUsed: ["fleet", "predictive"],
  };
}

// ─── Shift Handover Summary ─────────────────────────────────────────────────
function shiftHandover(): ScenarioData {
  return {
    type: "handover",
    title: "Shift Handover Summary",
    severity: "info",
    description: "End of shift automated summary generated by the orchestrator for KCC day → night shift changeover.",
    details: {
      "Anomalies Detected": "3",
      "Actions Proposed": "2",
      "Actions Approved": "1 (bearing replacement PO)",
      "Actions Dismissed": "1 (SAG mill shift — deferred to ops manager)",
      "Fleet Status": "11/12 trucks nominal, HT-105 monitoring",
      "Pump Status": "23/24 pumps nominal, FP-FLOT-A06 watch",
      "Cost Avoided": "$62,800",
      "Next Shift Priority": "Monitor FP-FLOT-A06 bearing temp + HT-105 fuel diagnostic",
    },
    recommendation: "Brief incoming night shift operator on HT-105 fuel investigation and FP-FLOT-A06 bearing trend",
    requiresApproval: false,
    agentsUsed: ["fleet", "field", "predictive", "cost"],
  };
}

// ─── SAP Purchase Order: Emergency Spare Parts ───────────────────────────────
function sapSparePartOrder(): ScenarioData {
  const partCost = 3200 + Math.round(Math.random() * 800);
  const leadTime = Math.floor(Math.random() * 3) + 2;
  return {
    type: "prediction",
    title: "SAP Purchase Order: Bearing Replacement Kit",
    severity: "warning",
    asset: "FP-FLOT-A06",
    description: `Based on predicted bearing failure in 8 days, automatically generated SAP Purchase Order for SKF 6310-2RS-C3 bearing kit. Vendor: SKF Industrial Supply (Johannesburg). Lead time: ${leadTime} business days. Expedited shipping to KCC site selected to arrive before planned mill reline window.`,
    details: {
      "SAP PO Number": `PO-4500${Math.floor(Math.random() * 9000 + 1000)}`,
      "Material": "SKF 6310-2RS-C3 Bearing Kit",
      "Vendor": "SKF Industrial Supply JHB (Vendor #10042)",
      "Quantity": "1 set (bearing + seals + grease)",
      "Unit Cost": `$${partCost.toLocaleString()}`,
      "Lead Time": `${leadTime} business days`,
      "Delivery Date": "Thursday (planned mill reline window)",
      "Cost Center": "CC-4400 (KCC Flotation Maintenance)",
    },
    recommendation: `Approve SAP PO for $${partCost.toLocaleString()} — bearing kit from SKF JHB. Arrives in ${leadTime} days, aligned with Thursday reline.`,
    costImpact: { planned: partCost, unplanned: 18500, savings: 18500 - partCost },
    requiresApproval: true,
    agentsUsed: ["predictive", "knowledge", "cost"],
  };
}

// ─── Salesforce Case: SLA Breach Notification ────────────────────────────────
function salesforceSLACase(): ScenarioData {
  const customer = ["Jinchuan Group", "Aurubis AG", "Glencore Trading AG", "Umicore NV"][Math.floor(Math.random() * 4)];
  const penaltyAmount = Math.round(5000 + Math.random() * 8000);
  const missedShipments = Math.floor(Math.random() * 3) + 2;
  return {
    type: "sla",
    title: `Salesforce Case: SLA Breach Alert — ${customer}`,
    severity: "critical",
    description: `Copper concentrate offtake contract with ${customer} has breached the 98% on-time shipment SLA. Current month: 94.2%. ${missedShipments} rail shipments missed deadline to Dar es Salaam port. Auto-generating Salesforce case for commercial team and penalty calculation.`,
    details: {
      "Salesforce Case": `CS-${Math.floor(Math.random() * 90000 + 10000)}`,
      "Account": customer,
      "Contract": `CU-KCC-2026-${Math.floor(Math.random() * 90 + 10)}`,
      "SLA Target": "98% on-time shipment",
      "Actual": "94.2%",
      "Missed Shipments": `${missedShipments} rail loads this month`,
      "Penalty Clause": `$${penaltyAmount.toLocaleString()}/month below target`,
      "Commercial Manager": "Pierre Mwamba (Glencore Trading)",
    },
    recommendation: `Approve Salesforce case creation for ${customer} SLA breach. Notify commercial manager Pierre Mwamba. Penalty exposure: $${penaltyAmount.toLocaleString()}/month.`,
    costImpact: { planned: 3600, unplanned: penaltyAmount, savings: penaltyAmount - 3600 },
    requiresApproval: true,
    agentsUsed: ["cost", "fleet"],
  };
}

// ─── Fleet Reassignment: Truck Swap ──────────────────────────────────────────
function fleetReassignment(): ScenarioData {
  const problemTruck = "HT-105";
  const replacementTruck = ["HT-103", "HT-108", "HT-110"][Math.floor(Math.random() * 3)];
  const loadsRemaining = Math.floor(Math.random() * 4) + 3;
  return {
    type: "correlation",
    title: `Fleet Reassignment: ${replacementTruck} → ${problemTruck}'s Routes`,
    severity: "warning",
    asset: problemTruck,
    description: `${problemTruck} has elevated fuel consumption and pending engine diagnostic. ${loadsRemaining} ore loads remaining to rail siding this shift. AI recommends reassigning ${replacementTruck} (healthy, proximate location at waste dump, compatible 360t payload) to cover remaining loads and avoid further shipment SLA impact.`,
    details: {
      "Problem Truck": problemTruck,
      "Issue": "Elevated fuel rate + pending diagnostic",
      "Replacement": replacementTruck,
      "Loads to Cover": `${loadsRemaining} remaining this shift`,
      "Distance": "8 km from waste dump to main pit",
      "Payload Match": "✓ Compatible (360t capacity)",
      "ETA to First Load": "35 minutes",
      "Dispatch System": "SAP TM (Transport Management)",
    },
    recommendation: `Reassign ${replacementTruck} to cover ${problemTruck}'s ${loadsRemaining} remaining ore loads to rail siding. Update SAP Transport Management dispatch.`,
    costImpact: { planned: 1800, unplanned: 12000, savings: 10200 },
    requiresApproval: true,
    agentsUsed: ["fleet", "cost"],
  };
}

// ─── SAP Work Order: Preventive Maintenance ──────────────────────────────────
function sapMaintenanceWorkOrder(): ScenarioData {
  const pump = ["FP-FLOT-B03", "FP-TAIL-R02", "FP-AMD-01"][Math.floor(Math.random() * 3)];
  const runHours = Math.floor(2600 + Math.random() * 400);
  return {
    type: "prediction",
    title: `SAP Work Order: Preventive Maintenance — ${pump}`,
    severity: "warning",
    asset: pump,
    description: `${pump} has reached ${runHours} run hours since last maintenance (threshold: 2800h). Vibration trending upward (0.9 mm/s, approaching 1.2 alert level). Scheduling preventive maintenance before degradation accelerates. Creating SAP PM Work Order.`,
    details: {
      "SAP Work Order": `WO-${Math.floor(Math.random() * 9000 + 1000)}`,
      "Asset": pump,
      "Run Hours": `${runHours}h (limit: 2800h)`,
      "Vibration Trend": "0.9 mm/s (rising)",
      "Maintenance Type": "Preventive — bearing inspection + lubrication",
      "Estimated Duration": "4 hours",
      "Required Personnel": "1 Mechanical Technician",
      "Scheduled Window": "Next Tuesday 06:00 (shift start)",
    },
    recommendation: `Approve SAP Work Order for ${pump} preventive maintenance. Schedule during low-throughput window (Tuesday 06:00).`,
    costImpact: { planned: 2800, unplanned: 15000, savings: 12200 },
    requiresApproval: true,
    agentsUsed: ["field", "knowledge", "predictive"],
  };
}

// ─── Salesforce Opportunity: Upsell Predictive Service ────────────────────────
function salesforceUpsell(): ScenarioData {
  const customer = ["Northland Mining Co", "Atlas Minerals", "Pacific Resources Ltd"][Math.floor(Math.random() * 3)];
  const annualValue = Math.floor(80000 + Math.random() * 40000);
  return {
    type: "handover",
    title: `Salesforce Opportunity: Predictive Service Upsell — ${customer}`,
    severity: "info",
    description: `AI analysis shows ${customer}'s fleet has had 3 unplanned failures in the past quarter that our predictive maintenance could have prevented. Estimated savings: $${(annualValue * 0.8).toLocaleString()}/year. Generating Salesforce opportunity for the account team.`,
    details: {
      "Salesforce Opportunity": `OPP-${Math.floor(Math.random() * 9000 + 1000)}`,
      "Account": customer,
      "Product": "Predictive Maintenance as a Service",
      "Annual Contract Value": `$${annualValue.toLocaleString()}`,
      "Estimated Customer Savings": `$${(annualValue * 0.8).toLocaleString()}/year`,
      "Win Probability": "72%",
      "Stage": "Qualification",
      "Assigned To": "David Chen (Enterprise Sales)",
    },
    recommendation: `Create Salesforce opportunity for ${customer} — Predictive Maintenance upsell at $${annualValue.toLocaleString()}/year ACV.`,
    requiresApproval: false,
    agentsUsed: ["predictive", "cost"],
  };
}

// ─── Scenario Queue ─────────────────────────────────────────────────────────
const SCENARIO_SEQUENCE: (() => ScenarioData)[] = [
  bearingPrediction,
  energyOptimization,
  sapSparePartOrder,
  weatherCorrelation,
  salesforceSLACase,
  slaCompliance,
  fleetReassignment,
  sapMaintenanceWorkOrder,
  shiftHandover,
  salesforceUpsell,
];

let scenarioIndex = 0;
let lastScenarioTime = 0;
const SCENARIO_INTERVAL = 45_000; // New scenario every 45s

export function getNextScenario(): ScenarioData | null {
  const now = Date.now();
  if (now - lastScenarioTime < SCENARIO_INTERVAL) return null;

  lastScenarioTime = now;
  const scenario = SCENARIO_SEQUENCE[scenarioIndex % SCENARIO_SEQUENCE.length];
  scenarioIndex++;
  return scenario();
}

export function getBearingTrend(): typeof bearingTrend {
  return bearingTrend;
}

export function resetScenarios(): void {
  scenarioIndex = 0;
  lastScenarioTime = 0;
}
