// ─── Subtitle Mappings ───────────────────────────────────────────────────────
// Maps orchestrator WebSocket events to presenter-friendly subtitle text.
// Used by the SubtitleBar component to narrate what's happening on screen.

export type SubtitlePhase = 'IDLE' | 'SCANNING' | 'ANALYZING' | 'RECOMMENDING' | 'AWAITING APPROVAL' | 'EXECUTING' | 'COMPLETE'

export interface SubtitleEntry {
  text: string
  phase: SubtitlePhase
}

// ─── Agent calling subtitles (per agent ID) ──────────────────────────────────
export const AGENT_CALLING_SUBTITLES: Record<string, SubtitleEntry> = {
  fleet: {
    text: 'Haul Fleet Agent is querying real-time telemetry from 12 CAT 797F haul trucks — checking fuel rates, engine temps, and payload for anomalies.',
    phase: 'SCANNING',
  },
  field: {
    text: 'Flotation & Tailings Agent is scanning 24 pump bearings across flotation circuits and tailings reclaim for temperature drift and vibration spikes.',
    phase: 'SCANNING',
  },
  knowledge: {
    text: 'Knowledge Search is querying OEM technical bulletins, SOPs, and historical incident reports for relevant context.',
    phase: 'ANALYZING',
  },
  predictive: {
    text: 'Predictive Agent is running ML-based degradation forecasts on flotation pumps — comparing actual trends against AI-predicted failure curves.',
    phase: 'ANALYZING',
  },
  energy: {
    text: 'Energy & SAG Mill Agent is pulling live Eskom grid pricing and identifying cost-shift windows for SAG mill grinding and non-critical pump operations.',
    phase: 'ANALYZING',
  },
  cost: {
    text: 'Logistics & SLA Agent is evaluating copper concentrate shipment schedules against contractual thresholds and calculating penalty exposure.',
    phase: 'ANALYZING',
  },
}

// ─── Agent response subtitles (generated dynamically) ────────────────────────
export function getAgentResponseSubtitle(agentId: string, text: string): SubtitleEntry {
  const snippet = text?.slice(0, 80) || 'Analysis complete'
  const summaries: Record<string, string> = {
    fleet: `Fleet Agent report: ${snippet}...`,
    field: `Field Operator findings: ${snippet}...`,
    knowledge: `Knowledge base returned relevant documents.`,
    predictive: `Predictive analysis complete: ${snippet}...`,
    energy: `Energy optimization assessment: ${snippet}...`,
    cost: `Cost & SLA evaluation: ${snippet}...`,
  }
  return {
    text: summaries[agentId] || `Agent ${agentId} responded: ${snippet}...`,
    phase: 'ANALYZING',
  }
}

// ─── Scenario subtitles (by scenario type) ───────────────────────────────────
export function getScenarioSubtitle(payload: {
  type: string
  title: string
  severity: string
  costImpact?: { savings: number }
  requiresApproval: boolean
  asset?: string
}): SubtitleEntry {
  const savings = payload.costImpact?.savings
    ? `$${payload.costImpact.savings.toLocaleString()}`
    : null

  const scenarioTexts: Record<string, string> = {
    prediction: `CRITICAL DETECTION: ${payload.title}${payload.asset ? ` on ${payload.asset}` : ''}. ${savings ? `Potential savings: ${savings}.` : ''} ${payload.requiresApproval ? 'Requires human approval.' : 'Auto-executing.'}`,
    energy: `OPTIMIZATION: ${payload.title}. ${savings ? `Monthly value: ${savings}.` : ''} ${payload.requiresApproval ? 'Awaiting operator confirmation.' : 'Auto-approved by governance policy.'}`,
    sla: `WARNING: ${payload.title}. ${savings ? `Penalty at risk: ${savings}.` : ''} ${payload.requiresApproval ? 'Operator decision required.' : ''}`,
    correlation: `INTELLIGENCE: ${payload.title}. Multi-domain analysis cross-referencing operational and environmental data.`,
    handover: `SHIFT HANDOVER: Automated summary generated. All anomalies, actions, and priorities compiled for the incoming operator.`,
  }

  const phase: SubtitlePhase = payload.requiresApproval ? 'AWAITING APPROVAL' : 'RECOMMENDING'

  return {
    text: scenarioTexts[payload.type] || `${payload.title} — ${payload.severity} severity.`,
    phase,
  }
}

// ─── Action subtitles ────────────────────────────────────────────────────────
export function getActionSubtitle(type: string, payload: { title?: string; savings?: number }): SubtitleEntry {
  switch (type) {
    case 'action:proposed':
      return {
        text: `HUMAN APPROVAL REQUIRED: "${payload.title}". ${payload.savings ? `This is a $${payload.savings.toLocaleString()} decision.` : 'Review and approve or dismiss.'}`,
        phase: 'AWAITING APPROVAL',
      }
    case 'action:approved':
      return {
        text: `APPROVED: "${payload.title}" — operator confirmed. ${payload.savings ? `$${payload.savings.toLocaleString()} in savings secured.` : 'Executing now.'}`,
        phase: 'EXECUTING',
      }
    case 'action:auto_approved':
      return {
        text: `AUTO-APPROVED: "${payload.title}" — low-risk action executed autonomously per governance policy.`,
        phase: 'EXECUTING',
      }
    case 'action:dismissed':
      return {
        text: `DISMISSED: "${payload.title}" — operator chose not to act. Monitoring continues.`,
        phase: 'IDLE',
      }
    default:
      return { text: '', phase: 'IDLE' }
  }
}

// ─── Orchestrator lifecycle subtitles ────────────────────────────────────────
export function getCycleSubtitle(type: string, payload: any): SubtitleEntry {
  switch (type) {
    case 'orchestrator:cycle_start':
      return {
        text: `Starting autonomous scan — Cycle ${payload.cycle}. Master Agent is consulting all 6 specialized sub-agents...`,
        phase: 'SCANNING',
      }
    case 'orchestrator:thinking':
      return {
        text: payload.text || 'Orchestrator is analyzing cross-agent findings...',
        phase: 'ANALYZING',
      }
    case 'orchestrator:cycle_complete':
      return {
        text: `Cycle ${payload.cycle} complete. ${payload.totalDecisions || ''} decisions made. Total value identified: $${(payload.totalSavings || 0).toLocaleString()}.`,
        phase: 'COMPLETE',
      }
    default:
      return { text: '', phase: 'IDLE' }
  }
}
