import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface OrchestratorConfig {
  intervalMs: number
  enabled: boolean
  autoApprove: 'none' | 'low_risk' | 'all'
  enabledAgents: string[]
}

interface Props {
  open: boolean
  onClose: () => void
  config: OrchestratorConfig
  onConfigChange: (updates: Partial<OrchestratorConfig>) => void
}

const AGENT_OPTIONS = [
  { id: 'fleet', name: 'Fleet Agent', icon: '🚛' },
  { id: 'field', name: 'Field Operator', icon: '💧' },
  { id: 'knowledge', name: 'Knowledge Base', icon: '📚' },
  { id: 'predictive', name: 'Predictive', icon: '🔮' },
  { id: 'energy', name: 'Energy', icon: '⚡' },
  { id: 'cost', name: 'Cost & SLA', icon: '💰' },
]

const INTERVALS = [
  { value: 15000, label: '15s' },
  { value: 30000, label: '30s' },
  { value: 60000, label: '1 min' },
  { value: 300000, label: '5 min' },
]

export function SettingsModal({ open, onClose, config, onConfigChange }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] max-h-[80vh] overflow-y-auto rounded-2xl bg-[#0C0E16]/95 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/60 z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
              <h2 className="text-base font-bold text-slate-200">Orchestrator Settings</h2>
              <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-200">Autonomous Mode</p>
                  <p className="text-xs text-slate-500 mt-0.5">Orchestrator scans and acts on its own</p>
                </div>
                <button
                  onClick={() => onConfigChange({ enabled: !config.enabled })}
                  className={`w-11 h-6 rounded-full transition-colors relative ${config.enabled ? 'bg-blue-600' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${config.enabled ? 'left-6' : 'left-1'}`} />
                </button>
              </div>

              {/* Interval */}
              <div>
                <p className="text-sm font-medium text-slate-200 mb-2">Scan Interval</p>
                <div className="flex gap-2">
                  {INTERVALS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => onConfigChange({ intervalMs: opt.value })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        config.intervalMs === opt.value
                          ? 'bg-blue-600 text-white'
                          : 'bg-white/[0.04] text-slate-400 hover:text-white border border-white/[0.08]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auto-approve */}
              <div>
                <p className="text-sm font-medium text-slate-200 mb-2">Auto-Approve Actions</p>
                <div className="space-y-2">
                  {[
                    { value: 'none' as const, label: 'Never', desc: 'All actions require manual approval' },
                    { value: 'low_risk' as const, label: 'Low Risk Only', desc: 'Auto-approve info-level actions' },
                    { value: 'all' as const, label: 'All Actions', desc: 'Full autonomous mode' },
                  ].map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => onConfigChange({ autoApprove: opt.value })}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                        config.autoApprove === opt.value
                          ? 'bg-blue-500/10 border-blue-500/30'
                          : 'bg-white/[0.02] border-white/[0.06] hover:border-white/10'
                      }`}
                    >
                      <p className={`text-sm font-medium ${config.autoApprove === opt.value ? 'text-blue-300' : 'text-slate-200'}`}>
                        {opt.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Agent toggles */}
              <div>
                <p className="text-sm font-medium text-slate-200 mb-2">Active Agents</p>
                <div className="grid grid-cols-2 gap-2">
                  {AGENT_OPTIONS.map(agent => {
                    const isEnabled = config.enabledAgents.includes(agent.id)
                    return (
                      <button
                        key={agent.id}
                        onClick={() => {
                          const updated = isEnabled
                            ? config.enabledAgents.filter(a => a !== agent.id)
                            : [...config.enabledAgents, agent.id]
                          onConfigChange({ enabledAgents: updated })
                        }}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border transition-colors ${
                          isEnabled
                            ? 'bg-emerald-500/10 border-emerald-500/30'
                            : 'bg-white/[0.02] border-white/[0.06] opacity-50'
                        }`}
                      >
                        <span className="text-base">{agent.icon}</span>
                        <span className={`text-xs font-medium ${isEnabled ? 'text-slate-200' : 'text-slate-500'}`}>
                          {agent.name}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
