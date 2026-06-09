import { callCortexAgent, callKnowledgeSearch, AGENTS } from "./agents.js";
import { getNextScenario, type ScenarioData } from "./scenarios.js";
import { broadcast } from "./websocket.js";

// ─── Types ──────────────────────────────────────────────────────────────────
export interface OrchestratorConfig {
  intervalMs: number;
  enabled: boolean;
  autoApprove: "none" | "low_risk" | "all";
  enabledAgents: string[];
}

export interface OrchestratorState {
  cycle: number;
  running: boolean;
  totalDecisions: number;
  totalSavings: number;
  activeAgent: string | null;
  lastCycleTime: number;
  pendingActions: PendingAction[];
}

export interface PendingAction {
  id: string;
  scenario: ScenarioData;
  proposedAt: number;
  status: "pending" | "approved" | "dismissed";
}

// ─── State ──────────────────────────────────────────────────────────────────
let config: OrchestratorConfig = {
  intervalMs: 30_000,
  enabled: true,
  autoApprove: "none",
  enabledAgents: ["fleet", "field", "knowledge", "predictive", "energy", "cost"],
};

let state: OrchestratorState = {
  cycle: 0,
  running: false,
  totalDecisions: 0,
  totalSavings: 0,
  activeAgent: null,
  lastCycleTime: 0,
  pendingActions: [],
};

let intervalHandle: ReturnType<typeof setInterval> | null = null;

// ─── Orchestrator Loop ──────────────────────────────────────────────────────
async function runCycle(): Promise<void> {
  if (state.running) return; // Skip if previous cycle still running
  state.running = true;
  state.cycle++;
  state.lastCycleTime = Date.now();

  broadcast("orchestrator:cycle_start", {
    cycle: state.cycle,
    timestamp: new Date().toISOString(),
  });

  try {
    // Phase 1: Check fleet health (real agent call)
    await agentPhase("fleet", "Show the latest fuel rate and coolant temperature for all trucks. Flag any anomalies.");

    // Phase 2: Check pump health (real agent call)
    await agentPhase("field", "What are the latest thrust bearing temperatures for all pumps?");

    // Phase 3: Predictive maintenance check (real agent call)
    await agentPhase("predictive", "Show current thrust bearing temperatures vs predicted values for all pumps.");

    // Phase 4: Energy optimization check (real agent call)
    await agentPhase("energy", "What are today's ERCOT electricity prices by hour?");

    // Phase 5: SLA compliance check (real agent call)
    await agentPhase("cost", "What percentage of deliveries this month were on time?");

    // Phase 6: Check for scenario triggers (fabricated enrichment)
    const scenario = getNextScenario();
    if (scenario) {
      await processScenario(scenario);
    }

    // Emit cycle complete
    state.totalDecisions++;
    broadcast("orchestrator:cycle_complete", {
      cycle: state.cycle,
      totalDecisions: state.totalDecisions,
      totalSavings: state.totalSavings,
      pendingActions: state.pendingActions.filter((a) => a.status === "pending").length,
    });
  } catch (err: any) {
    broadcast("orchestrator:error", { cycle: state.cycle, error: err.message });
  } finally {
    state.running = false;
    state.activeAgent = null;
  }
}

// ─── Agent Phase (with 60s timeout to prevent stalling) ─────────────────────
async function agentPhase(agentId: string, question: string): Promise<string> {
  if (!config.enabledAgents.includes(agentId)) return "";

  state.activeAgent = agentId;
  broadcast("orchestrator:thinking", {
    text: `Consulting ${AGENTS[agentId]?.name || agentId}...`,
    agentId,
  });

  try {
    const result = await Promise.race([
      callCortexAgent(agentId, question),
      new Promise<{ agentId: string; text: string; duration: number; success: boolean }>((_, reject) =>
        setTimeout(() => reject(new Error("Agent timeout (60s)")), 60000)
      ),
    ]);

    if (result.success && result.text) {
      broadcast("orchestrator:insight", {
        agentId,
        text: result.text.slice(0, 500),
        duration: result.duration,
      });
    }

    state.activeAgent = null;
    return result.text;
  } catch (err: any) {
    console.log(`[Orchestrator] Agent ${agentId} timed out or failed: ${err.message}`);
    broadcast("agent:error", { agentId, error: "Timeout", duration: 60000 });
    state.activeAgent = null;
    return "";
  }
}

// ─── Process Scenario ───────────────────────────────────────────────────────
async function processScenario(scenario: ScenarioData): Promise<void> {
  // Simulate knowledge search if knowledge agent is involved
  if (scenario.agentsUsed.includes("knowledge")) {
    state.activeAgent = "knowledge";
    broadcast("orchestrator:thinking", { text: "Searching knowledge base for context...", agentId: "knowledge" });

    const searchQuery = scenario.type === "prediction"
      ? "bearing temperature degradation replacement threshold"
      : scenario.type === "energy"
      ? "pump scheduling off-peak operations"
      : "fleet maintenance procedures";

    await callKnowledgeSearch(searchQuery);
    state.activeAgent = null;
  }

  // Emit the scenario
  broadcast("orchestrator:scenario", {
    type: scenario.type,
    title: scenario.title,
    severity: scenario.severity,
    asset: scenario.asset,
    description: scenario.description,
    details: scenario.details,
    recommendation: scenario.recommendation,
    costImpact: scenario.costImpact,
    agentsUsed: scenario.agentsUsed,
    requiresApproval: scenario.requiresApproval,
  });

  // Create pending action if approval needed
  if (scenario.requiresApproval) {
    const action: PendingAction = {
      id: `action-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      scenario,
      proposedAt: Date.now(),
      status: "pending",
    };

    // Check auto-approve
    if (config.autoApprove === "all" || (config.autoApprove === "low_risk" && scenario.severity === "info")) {
      action.status = "approved";
      state.totalSavings += scenario.costImpact?.savings || 0;
      broadcast("action:auto_approved", { id: action.id, title: scenario.title });
    } else {
      state.pendingActions.push(action);
      broadcast("action:proposed", {
        id: action.id,
        title: scenario.title,
        severity: scenario.severity,
        recommendation: scenario.recommendation,
        costImpact: scenario.costImpact,
      });
    }
  } else {
    // Info-only, track savings if applicable
    if (scenario.costImpact?.savings) {
      state.totalSavings += scenario.costImpact.savings;
    }
  }
}

// ─── Public API ─────────────────────────────────────────────────────────────
export function startOrchestrator(): void {
  if (intervalHandle) return;
  config.enabled = true;

  console.log(`[Orchestrator] Starting with ${config.intervalMs / 1000}s interval`);
  broadcast("orchestrator:started", { intervalMs: config.intervalMs });

  // Run first cycle after short delay
  setTimeout(runCycle, 3000);
  intervalHandle = setInterval(runCycle, config.intervalMs);
}

export function stopOrchestrator(): void {
  if (intervalHandle) {
    clearInterval(intervalHandle);
    intervalHandle = null;
  }
  config.enabled = false;
  broadcast("orchestrator:stopped", {});
  console.log("[Orchestrator] Stopped");
}

export function getOrchestratorState(): OrchestratorState & { config: OrchestratorConfig } {
  return { ...state, config };
}

export function updateConfig(updates: Partial<OrchestratorConfig>): OrchestratorConfig {
  config = { ...config, ...updates };

  // Restart with new interval if changed
  if (updates.intervalMs && intervalHandle) {
    clearInterval(intervalHandle);
    intervalHandle = setInterval(runCycle, config.intervalMs);
  }

  broadcast("orchestrator:config_updated", config);
  return config;
}

export function approveAction(actionId: string): boolean {
  const action = state.pendingActions.find((a) => a.id === actionId);
  if (!action || action.status !== "pending") return false;

  action.status = "approved";
  state.totalSavings += action.scenario.costImpact?.savings || 0;
  broadcast("action:approved", {
    id: actionId,
    title: action.scenario.title,
    savings: action.scenario.costImpact?.savings,
  });
  // Remove from pending after short delay
  setTimeout(() => {
    state.pendingActions = state.pendingActions.filter((a) => a.id !== actionId);
  }, 2000);
  return true;
}

export function dismissAction(actionId: string): boolean {
  const action = state.pendingActions.find((a) => a.id === actionId);
  if (!action || action.status !== "pending") return false;

  action.status = "dismissed";
  broadcast("action:dismissed", { id: actionId, title: action.scenario.title });
  // Remove from pending after short delay
  setTimeout(() => {
    state.pendingActions = state.pendingActions.filter((a) => a.id !== actionId);
  }, 2000);
  return true;
}

export function triggerCycle(): void {
  runCycle();
}
