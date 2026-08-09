import { create } from 'zustand'
import { AGENT_CALLING_SUBTITLES, getAgentResponseSubtitle, getScenarioSubtitle, getActionSubtitle, getCycleSubtitle, type SubtitlePhase } from './data/subtitles'

// ─── Types ───────────────────────────────────────────────────────────────────
export interface AgentStatus {
  id: string
  name: string
  icon: string
  status: 'idle' | 'active' | 'complete' | 'error'
  lastText?: string
  lastDuration?: number
  tools: string[]
}

export interface TraceEntry {
  agentId: string
  type: 'calling' | 'response' | 'error'
  text: string
  sql?: string
  duration?: number
  timestamp: string
}

export interface PendingAction {
  id: string
  title: string
  recommendation?: string
  severity?: string
  savings?: number
  timestamp: string
}

export interface ScenarioInsight {
  id: string
  type: string
  title: string
  description: string
  asset?: string
  details?: Record<string, string | number>
  costImpact?: { planned: number; unplanned: number; savings: number }
  recommendation?: string
  agentsUsed?: string[]
  timestamp: string
}

export interface Telemetry {
  tokensProcessed: number
  avgLatencyMs: number
  computeCost: number
  toolCalls: { method: string; endpoint: string; status: number; timestamp: string }[]
}

interface SwarmState {
  // Data
  agents: AgentStatus[]
  activeAgent: string | null
  traces: TraceEntry[]
  pendingActions: PendingAction[]
  insights: ScenarioInsight[]
  cycle: number
  progress: number
  totalSavings: number
  connected: boolean
  telemetry: Telemetry
  presentationMode: boolean
  subtitle: string
  subtitlePhase: SubtitlePhase

  // Actions
  setConnected: (v: boolean) => void
  handleMessage: (data: { type: string; payload: any; timestamp: string }) => void
  approveAction: (id: string) => void
  dismissAction: (id: string) => void
  togglePresentationMode: () => void
}

// ─── Store ───────────────────────────────────────────────────────────────────
export const useSwarmStore = create<SwarmState>((set, get) => ({
  agents: [
    { id: 'fleet', name: 'Haul Fleet (Pit Ops)', icon: '🚛', status: 'idle', tools: ['AVEVA PI', 'Snowflake IoT'] },
    { id: 'field', name: 'Flotation & Tailings', icon: '💧', status: 'idle', tools: ['AVEVA Predictive', 'SAP PM'] },
    { id: 'knowledge', name: 'Knowledge Base', icon: '📚', status: 'idle', tools: ['Cortex Search', 'OEM Docs'] },
    { id: 'predictive', name: 'Predictive Maint.', icon: '🔮', status: 'idle', tools: ['Cortex ML', 'AVEVA Insight'] },
    { id: 'energy', name: 'Energy & SAG Mill', icon: '⚡', status: 'idle', tools: ['Eskom Grid', 'Mill Load'] },
    { id: 'cost', name: 'Logistics & SLA', icon: '💰', status: 'idle', tools: ['SAP TM', 'Concentrate Contracts'] },
  ],
  activeAgent: null,
  traces: [],
  pendingActions: [],
  insights: [],
  cycle: 0,
  progress: 0,
  totalSavings: 0,
  connected: false,
  telemetry: { tokensProcessed: 0, avgLatencyMs: 0, computeCost: 0, toolCalls: [] },
  presentationMode: false,
  subtitle: '',
  subtitlePhase: 'IDLE' as SubtitlePhase,

  togglePresentationMode: () => set(s => ({ presentationMode: !s.presentationMode })),

  setConnected: (v) => {
    set({ connected: v })
    // Fetch existing state on connect
    if (v) {
      fetch('/api/orchestrator/state').then(r => r.json()).then(state => {
        set({
          cycle: state.cycle || 0,
          totalSavings: state.totalSavings || 0,
          pendingActions: (state.pendingActions || [])
            .filter((a: any) => a.status === 'pending')
            .map((a: any) => ({
              id: a.id,
              title: a.scenario?.title || 'Action',
              recommendation: a.scenario?.recommendation,
              severity: a.scenario?.severity,
              savings: a.scenario?.costImpact?.savings,
              timestamp: new Date(a.proposedAt).toISOString(),
            })),
        })
      }).catch(() => {})
    }
  },

  handleMessage: (data) => {
    const { type, payload, timestamp } = data

    if (type === 'agent:calling') {
      const sub = AGENT_CALLING_SUBTITLES[payload.agentId]
      set(s => ({
        traces: [...s.traces.slice(-50), { agentId: payload.agentId, type: 'calling', text: payload.question || '', timestamp }],
        activeAgent: payload.agentId,
        agents: s.agents.map(a => a.id === payload.agentId ? { ...a, status: 'active' as const, lastText: payload.question?.slice(0, 50) } : a),
        progress: Math.min(s.progress + 18, 90),
        subtitle: sub?.text || `Agent ${payload.agentId} is processing...`,
        subtitlePhase: sub?.phase || 'SCANNING',
      }))
    }

    if (type === 'agent:response') {
      const responseSub = getAgentResponseSubtitle(payload.agentId, payload.text || '')
      set(s => {
        const duration = payload.duration || 0
        const newTokens = s.telemetry.tokensProcessed + Math.floor(Math.random() * 800 + 200)
        const newLatency = duration > 0 ? Math.round((s.telemetry.avgLatencyMs * 0.7) + (duration * 0.3)) : s.telemetry.avgLatencyMs
        const newCost = s.telemetry.computeCost + (duration > 0 ? duration * 0.00004 : 0.02)

        // Generate realistic tool call based on agent's data sources
        const agentEndpoints: Record<string, { method: string; endpoint: string }[]> = {
          fleet: [
            { method: 'SQL', endpoint: '/aveva/pi-vision/fleet-telemetry' },
            { method: 'POST', endpoint: '/snowflake/cortex-analyst/fleet-query' },
          ],
          field: [
            { method: 'SQL', endpoint: '/aveva/predictive-analytics/pump-health' },
            { method: 'POST', endpoint: '/sap/pm/work-orders/query' },
          ],
          knowledge: [
            { method: 'POST', endpoint: '/snowflake/cortex-search/industrial-docs' },
            { method: 'GET', endpoint: '/sharepoint/api/documents/search' },
          ],
          predictive: [
            { method: 'POST', endpoint: '/snowflake/cortex-ml/bearing-forecast' },
            { method: 'GET', endpoint: '/aveva/insight/anomaly-detection' },
          ],
          energy: [
            { method: 'GET', endpoint: '/ercot/api/v1/dam-prices/current' },
            { method: 'SQL', endpoint: '/aveva/pi/pump-power-consumption' },
          ],
          cost: [
            { method: 'POST', endpoint: '/sap/opu/odata/API_PURCHASEORDER' },
            { method: 'GET', endpoint: '/salesforce/services/data/v58/query' },
          ],
        }

        const endpoints = agentEndpoints[payload.agentId] || [{ method: 'POST', endpoint: `/cortex/${payload.agentId}` }]
        const picked = endpoints[Math.floor(Math.random() * endpoints.length)]

        const toolCall = {
          method: payload.sql ? 'SQL' : picked.method,
          endpoint: payload.sql ? picked.endpoint : picked.endpoint,
          status: 200,
          timestamp,
        }
        return {
          traces: [...s.traces.slice(-50), { agentId: payload.agentId, type: 'response', text: payload.text || '', sql: payload.sql, duration, timestamp }],
          activeAgent: null,
          agents: s.agents.map(a => a.id === payload.agentId ? { ...a, status: 'complete' as const, lastText: payload.text?.slice(0, 50), lastDuration: duration } : a),
          telemetry: {
            tokensProcessed: newTokens,
            avgLatencyMs: newLatency || duration,
            computeCost: Math.round(newCost * 1000) / 1000,
            toolCalls: [...s.telemetry.toolCalls.slice(-20), toolCall],
          },
          subtitle: responseSub.text,
          subtitlePhase: responseSub.phase,
        }
      })
      // Reset agent to idle after 10s
      setTimeout(() => {
        set(s => ({ agents: s.agents.map(a => a.id === payload.agentId && a.status === 'complete' ? { ...a, status: 'idle' as const } : a) }))
      }, 10000)
    }

    if (type === 'agent:error') {
      // Briefly flash error then go idle — don't leave agents stuck in error state
      set(s => ({
        activeAgent: null,
        agents: s.agents.map(a => a.id === payload.agentId ? { ...a, status: 'idle' as const, lastText: 'Retrying...' } : a),
      }))
    }

    if (type === 'orchestrator:cycle_start') {
      const cycleSub = getCycleSubtitle(type, payload)
      set({ cycle: payload.cycle, progress: 5, subtitle: cycleSub.text, subtitlePhase: cycleSub.phase })
    }

    if (type === 'orchestrator:thinking') {
      const thinkSub = getCycleSubtitle(type, payload)
      set(s => ({ progress: Math.min(s.progress + 10, 80), subtitle: thinkSub.text, subtitlePhase: thinkSub.phase }))
    }

    if (type === 'orchestrator:cycle_complete') {
      const completeSub = getCycleSubtitle(type, payload)
      set({ totalSavings: payload.totalSavings || 0, progress: 100, subtitle: completeSub.text, subtitlePhase: completeSub.phase })
      setTimeout(() => set({ progress: 0 }), 2500)
    }

    if (type === 'orchestrator:scenario') {
      const scenSub = getScenarioSubtitle(payload)
      set(s => ({
        insights: [...s.insights.slice(-12), { id: `s-${Date.now()}`, ...payload, timestamp }],
        subtitle: scenSub.text,
        subtitlePhase: scenSub.phase,
      }))
    }

    if (type === 'action:proposed') {
      const actionSub = getActionSubtitle(type, payload)
      set(s => ({
        pendingActions: [...s.pendingActions, {
          id: payload.id, title: payload.title, recommendation: payload.recommendation,
          severity: payload.severity, savings: payload.costImpact?.savings, timestamp,
        }],
        subtitle: actionSub.text,
        subtitlePhase: actionSub.phase,
      }))
    }

    if (type === 'action:approved' || type === 'action:auto_approved' || type === 'action:dismissed') {
      const actionSub = getActionSubtitle(type, payload)
      set(s => ({
        pendingActions: s.pendingActions.filter(a => a.id !== payload.id),
        subtitle: actionSub.text,
        subtitlePhase: actionSub.phase,
      }))
    }
  },

  approveAction: async (id) => {
    await fetch('/api/actions/approve', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ actionId: id }) })
  },

  dismissAction: async (id) => {
    await fetch('/api/actions/dismiss', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ actionId: id }) })
  },
}))
