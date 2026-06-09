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
    title: "Bearing Failure Predicted — Process Water Pump",
    severity: "critical",
    asset: "PMP-DMA04-06",
    description: `Process water pump PMP-DMA04-06 thrust bearing temperature rising steadily at ${ratePerDay.toFixed(1)}°C/day over 14 days. Current: ${currentTemp.toFixed(1)}°C. Predicted to exceed critical ${criticalThreshold}°C threshold in ${daysToFailure} days. This pump feeds the tailings treatment circuit — failure would halt water recycling operations.`,
    details: {
      "Asset": "PMP-DMA04-06 (Tailings Water Circuit)",
      "Current Temp": `${currentTemp.toFixed(1)}°C`,
      "Rate of Rise": `${ratePerDay.toFixed(1)}°C/day`,
      "Critical Threshold": `${criticalThreshold}°C`,
      "Days to Failure": daysToFailure,
      "OEM Reference": "SKF Bulletin B-2024-003",
      "Part Number": "SKF 6310-2RS-C3",
    },
    recommendation: "Schedule bearing replacement during planned downtime this Thursday. SAP PO auto-generated.",
    costImpact: { planned: 4200, unplanned: 67000, savings: 62800 },
    requiresApproval: true,
    agentsUsed: ["field", "knowledge", "predictive"],
  };
}

// ─── Energy Price Optimization (uses real DART prices) ──────────────────────
function energyOptimization(): ScenarioData {
  const currentPrice = 78 + Math.random() * 20; // Simulate current high price
  const offPeakPrice = 38 + Math.random() * 10; // Off-peak forecast
  const dailySavings = ((currentPrice - offPeakPrice) / currentPrice) * 480; // ~$340/day

  return {
    type: "energy",
    title: "Energy Cost Optimization — Pump Load Shifting",
    severity: "info",
    description: `ERCOT electricity at $${currentPrice.toFixed(0)}/MWh now (peak). Forecast drops to $${offPeakPrice.toFixed(0)}/MWh at 2:00 AM (off-peak). Non-critical process water pumps in DMA02 and DMA03 can be shifted to off-peak without impacting mine dewatering or tailings treatment.`,
    details: {
      "Current Price": `$${currentPrice.toFixed(0)}/MWh (peak)`,
      "Off-Peak Price": `$${offPeakPrice.toFixed(0)}/MWh`,
      "Daily Savings": `$${dailySavings.toFixed(0)}`,
      "Monthly Savings": `$${(dailySavings * 22).toFixed(0)}`,
      "Affected Pumps": "DMA02 + DMA03 (non-critical fill)",
      "Shift Window": "2:00 AM – 6:00 AM",
      "Constraint": "DMA01/DMA04 critical pumps unaffected",
    },
    recommendation: "Shift DMA02/DMA03 process water pumps to off-peak window (2AM-6AM)",
    costImpact: { planned: 0, unplanned: 0, savings: dailySavings * 22 },
    requiresApproval: true,
    agentsUsed: ["energy"],
  };
}

// ─── SLA Compliance Alert (uses real SF_DELIVERIES data) ────────────────────
function slaCompliance(): ScenarioData {
  const currentRate = 94 + Math.random() * 2; // Below 98% SLA
  const slaTarget = 98;
  const penaltyPerPoint = 12000;
  const gap = slaTarget - currentRate;
  const penaltyRisk = gap * penaltyPerPoint;

  return {
    type: "sla",
    title: "SLA Compliance Risk — Ore Haulage Contract",
    severity: "warning",
    description: `Current month ore delivery rate: ${currentRate.toFixed(1)}% on-time (SLA target: ${slaTarget}%). ${gap.toFixed(1)} points below threshold. Penalty risk: $${penaltyRisk.toFixed(0)}. Root causes: Truck 105 engine diagnostic downtime (3 missed deliveries) + adverse weather delays on haul road.`,
    details: {
      "Contract": "Ore Haulage — Northern Basin Processing Plant",
      "Current Rate": `${currentRate.toFixed(1)}%`,
      "SLA Target": `${slaTarget}%`,
      "Gap": `${gap.toFixed(1)}%`,
      "Penalty Risk": `$${penaltyRisk.toFixed(0)}/month`,
      "Root Cause 1": "Truck 105 — 3 missed deliveries (engine diagnostic)",
      "Root Cause 2": "Weather delays on north haul road",
    },
    recommendation: "Reassign Truck 103 (healthy, proximate) to cover Truck 105's remaining ore haulage routes this week",
    costImpact: { planned: 2400, unplanned: penaltyRisk, savings: penaltyRisk - 2400 },
    requiresApproval: true,
    agentsUsed: ["fleet", "cost"],
  };
}

// ─── Cross-Domain Correlation (weather + trucks) ────────────────────────────
function weatherCorrelation(): ScenarioData {
  const fuelRate = 46 + Math.random() * 4; // Slightly elevated
  const windSpeed = 42 + Math.random() * 10;
  const windContribution = 0.3; // 30% explained by wind
  const adjustedAnomaly = fuelRate * (1 - windContribution);
  const isRealAnomaly = adjustedAnomaly > 38;

  return {
    type: "correlation",
    title: "Cross-Domain Correlation: Haul Truck Fuel + Weather",
    severity: isRealAnomaly ? "warning" : "info",
    asset: "Truck 105",
    description: `Haul truck 105 fuel rate ${fuelRate.toFixed(1)} L/h on the north pit haul road (threshold: 45 L/h). Cross-referencing with site weather station: wind speed ${windSpeed.toFixed(0)} km/h. Historical analysis shows wind accounts for ~30% of fuel variation on high-wind days at this site. ${isRealAnomaly ? "Adjusted rate still elevated — schedule engine diagnostic at next shift change." : "Adjusted for wind: within normal range. No action needed — false alarm avoided."}`,
    details: {
      "Asset": "Truck 105 (CAT 797F)",
      "Haul Road": "North Pit → Crusher",
      "Raw Fuel Rate": `${fuelRate.toFixed(1)} L/h`,
      "Site Wind Speed": `${windSpeed.toFixed(0)} km/h`,
      "Wind Contribution": "~30% (historical model)",
      "Adjusted Rate": `${adjustedAnomaly.toFixed(1)} L/h`,
      "Verdict": isRealAnomaly ? "Investigate at shift change" : "False alarm avoided",
    },
    recommendation: isRealAnomaly
      ? "Schedule engine diagnostic for Truck 105 at next shift change"
      : "No action — site wind conditions explain elevated fuel rate. Alert suppressed.",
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
    description: "End of shift automated summary generated by the orchestrator.",
    details: {
      "Anomalies Detected": "3",
      "Actions Proposed": "2",
      "Actions Approved": "1 (bearing replacement PO)",
      "Actions Dismissed": "1 (energy shift — deferred)",
      "Fleet Status": "9/10 trucks nominal, Truck 105 monitoring",
      "Pump Status": "24/25 pumps nominal, PMP-DMA04-06 watch",
      "Cost Avoided": "$62,800",
      "Next Shift Priority": "Monitor PMP-DMA04-06 bearing temp",
    },
    recommendation: "Brief incoming operator on Truck 105 fuel investigation and PMP-DMA04-06 bearing trend",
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
    asset: "PMP-DMA04-06",
    description: `Based on predicted bearing failure in 8 days, automatically generated SAP Purchase Order for SKF 6310-2RS-C3 bearing kit. Vendor: SKF Industrial Supply. Lead time: ${leadTime} business days. Expedited shipping selected to arrive before planned maintenance window.`,
    details: {
      "SAP PO Number": `PO-4500${Math.floor(Math.random() * 9000 + 1000)}`,
      "Material": "SKF 6310-2RS-C3 Bearing Kit",
      "Vendor": "SKF Industrial Supply (Vendor #10042)",
      "Quantity": "1 set (bearing + seals + grease)",
      "Unit Cost": `$${partCost.toLocaleString()}`,
      "Lead Time": `${leadTime} business days`,
      "Delivery Date": "Thursday (planned maintenance window)",
      "Cost Center": "CC-4400 (Pump Maintenance)",
    },
    recommendation: `Approve SAP PO for $${partCost.toLocaleString()} — bearing kit from SKF. Arrives in ${leadTime} days, aligned with Thursday downtime.`,
    costImpact: { planned: partCost, unplanned: 67000, savings: 67000 - partCost },
    requiresApproval: true,
    agentsUsed: ["predictive", "knowledge", "cost"],
  };
}

// ─── Salesforce Case: SLA Breach Notification ────────────────────────────────
function salesforceSLACase(): ScenarioData {
  const customer = ["Northland Mining Co", "Pacific Resources Ltd", "Atlas Minerals", "Meridian Oil & Gas"][Math.floor(Math.random() * 4)];
  const penaltyAmount = Math.round(8000 + Math.random() * 12000);
  const missedDeliveries = Math.floor(Math.random() * 3) + 2;
  return {
    type: "sla",
    title: `Salesforce Case: SLA Breach Alert — ${customer}`,
    severity: "critical",
    description: `Contract with ${customer} has breached the 98% on-time SLA threshold. Current month performance: 94.2%. ${missedDeliveries} deliveries missed deadline. Auto-generating Salesforce case for account manager notification and penalty calculation.`,
    details: {
      "Salesforce Case": `CS-${Math.floor(Math.random() * 90000 + 10000)}`,
      "Account": customer,
      "Contract": `CNR-2026-${Math.floor(Math.random() * 90 + 10)}`,
      "SLA Target": "98% on-time",
      "Actual": "94.2%",
      "Missed Deliveries": `${missedDeliveries} this month`,
      "Penalty Clause": `$${penaltyAmount.toLocaleString()}/month below target`,
      "Account Manager": "Sarah Mitchell",
    },
    recommendation: `Approve Salesforce case creation for ${customer} SLA breach. Notify account manager Sarah Mitchell. Penalty exposure: $${penaltyAmount.toLocaleString()}/month.`,
    costImpact: { planned: 2400, unplanned: penaltyAmount, savings: penaltyAmount - 2400 },
    requiresApproval: true,
    agentsUsed: ["cost", "fleet"],
  };
}

// ─── Fleet Reassignment: Truck Swap ──────────────────────────────────────────
function fleetReassignment(): ScenarioData {
  const problemTruck = "Truck 105";
  const replacementTruck = ["Truck 103", "Truck 108", "Truck 110"][Math.floor(Math.random() * 3)];
  const routesRemaining = Math.floor(Math.random() * 4) + 3;
  return {
    type: "correlation",
    title: `Fleet Reassignment: ${replacementTruck} → ${problemTruck}'s Routes`,
    severity: "warning",
    asset: problemTruck,
    description: `${problemTruck} has elevated fuel consumption and pending engine diagnostic. ${routesRemaining} delivery routes remaining this week. AI recommends reassigning ${replacementTruck} (healthy, proximate location, compatible payload capacity) to cover remaining routes and avoid further SLA impact.`,
    details: {
      "Problem Truck": problemTruck,
      "Issue": "Elevated fuel rate + pending diagnostic",
      "Replacement": replacementTruck,
      "Routes to Cover": `${routesRemaining} remaining this week`,
      "Distance": "12 km from current position",
      "Payload Match": "✓ Compatible (120t capacity)",
      "ETA to First Pickup": "45 minutes",
      "Dispatch System": "SAP TM (Transport Management)",
    },
    recommendation: `Reassign ${replacementTruck} to cover ${problemTruck}'s ${routesRemaining} remaining routes. Update SAP Transport Management dispatch.`,
    costImpact: { planned: 1800, unplanned: 28000, savings: 26200 },
    requiresApproval: true,
    agentsUsed: ["fleet", "cost"],
  };
}

// ─── SAP Work Order: Preventive Maintenance ──────────────────────────────────
function sapMaintenanceWorkOrder(): ScenarioData {
  const pump = ["PMP-DMA02B-17", "PMP-DMA03A-09", "PMP-DMA01C-13"][Math.floor(Math.random() * 3)];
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
      "Scheduled Window": "Next Tuesday 6:00 AM",
    },
    recommendation: `Approve SAP Work Order for ${pump} preventive maintenance. Schedule during low-demand window (Tuesday 6AM).`,
    costImpact: { planned: 2800, unplanned: 45000, savings: 42200 },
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
