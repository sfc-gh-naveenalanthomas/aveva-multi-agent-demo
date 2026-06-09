import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ArrowRight, ChevronRight, AlertTriangle, Zap, TrendingUp, Scale, GitBranch, ClipboardList } from 'lucide-react'
import { useSwarmStore, ScenarioInsight } from '../store'

const TABS = [
  { id: 'all', label: 'All', icon: Sparkles, color: 'text-blue-400', activeBg: 'bg-blue-500/20', activeBorder: 'border-blue-500/40' },
  { id: 'prediction', label: 'Predict', icon: TrendingUp, color: 'text-rose-400', activeBg: 'bg-rose-500/20', activeBorder: 'border-rose-500/40' },
  { id: 'energy', label: 'Energy', icon: Zap, color: 'text-emerald-400', activeBg: 'bg-emerald-500/20', activeBorder: 'border-emerald-500/40' },
  { id: 'sla', label: 'SLA', icon: Scale, color: 'text-amber-400', activeBg: 'bg-amber-500/20', activeBorder: 'border-amber-500/40' },
  { id: 'correlation', label: 'Correlate', icon: GitBranch, color: 'text-cyan-400', activeBg: 'bg-cyan-500/20', activeBorder: 'border-cyan-500/40' },
  { id: 'handover', label: 'Handover', icon: ClipboardList, color: 'text-violet-400', activeBg: 'bg-violet-500/20', activeBorder: 'border-violet-500/40' },
] as const

export function InsightPanel() {
  const insights = useSwarmStore(s => s.insights)
  const presentationMode = useSwarmStore(s => s.presentationMode)
  const [activeTab, setActiveTab] = useState<string>('all')

  const filtered = useMemo(() => {
    if (activeTab === 'all') return [...insights].reverse()
    return [...insights].filter(i => i.type === activeTab).reverse()
  }, [insights, activeTab])

  // Count per type for badges
  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    insights.forEach(i => { c[i.type] = (c[i.type] || 0) + 1 })
    return c
  }, [insights])

  return (
    <div className="h-full w-full rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl flex flex-col relative overflow-hidden glass-panel">
      {/* Left accent */}
      <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-blue-500/70 via-blue-500/20 to-transparent rounded-l-2xl" />

      {/* Header + Tabs */}
      <div className="flex-shrink-0 px-5 pt-4 pb-0">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-semibold text-slate-200">Swarm Insights & Reports</h3>
          {insights.length > 0 && (
            <span className="ml-auto text-[10px] bg-blue-500/15 border border-blue-500/25 text-blue-300 px-2 py-0.5 rounded-full font-bold tabular-nums">
              {insights.length} total
            </span>
          )}
        </div>

        {/* Tab Bar */}
        <div className="flex gap-1 overflow-x-auto pb-3 scrollbar-hide">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id
            const count = tab.id === 'all' ? insights.length : (counts[tab.id] || 0)
            const TabIcon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? `${tab.activeBg} ${tab.activeBorder} ${tab.color}`
                    : 'border-white/[0.06] bg-white/[0.02] text-slate-500 hover:text-slate-300 hover:border-white/[0.12]'
                }`}
              >
                <TabIcon className="w-3 h-3" />
                {tab.label}
                {count > 0 && (
                  <span className={`text-[9px] px-1.5 py-0 rounded-full font-bold ${
                    isActive ? 'bg-white/10 text-current' : 'bg-white/5 text-slate-600'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-3 min-h-0">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center text-slate-500 py-8"
            >
              <div className="flex items-center gap-2 text-blue-400/60 animate-pulse">
                <ChevronRight className="w-5 h-5" />
                <span className="text-sm font-mono">
                  {activeTab === 'all' ? 'Agents analyzing systems...' : `No ${activeTab} insights yet`}
                </span>
              </div>
            </motion.div>
          ) : (
            filtered.slice(0, 5).map((insight, idx) => (
              <InsightCard key={insight.id} insight={insight} autoExpand={presentationMode && idx === 0} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function InsightCard({ insight, autoExpand = false }: { insight: ScenarioInsight; autoExpand?: boolean }) {
  const [expanded, setExpanded] = useState(autoExpand)

  const severityColor = insight.costImpact && insight.costImpact.savings > 30000
    ? 'border-l-rose-500'
    : insight.costImpact && insight.costImpact.savings > 5000
    ? 'border-l-amber-500'
    : 'border-l-blue-500'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25 }}
      onClick={() => setExpanded(!expanded)}
      className={`p-4 rounded-xl border border-white/[0.08] border-l-[3px] ${severityColor} bg-black/20 backdrop-blur-md cursor-pointer hover:bg-white/[0.03] transition-colors`}
    >
      {/* Compact Header - always visible */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <TypeBadge type={insight.type} />
            {insight.costImpact && (
              <span className="text-[10px] font-bold text-emerald-400 tabular-nums">
                +${insight.costImpact.savings.toLocaleString()}
              </span>
            )}
          </div>
          <h4 className="text-sm font-bold text-white leading-snug truncate">{insight.title}</h4>
        </div>
        <span className="text-[10px] text-slate-600 flex-shrink-0">
          {new Date(insight.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      {/* Agent chips - always visible */}
      {insight.agentsUsed && insight.agentsUsed.length > 0 && (
        <div className="flex gap-1.5 flex-wrap mt-2">
          {insight.agentsUsed.map(id => (
            <span key={id} className="text-[9px] px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-medium">
              {id}
            </span>
          ))}
        </div>
      )}

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-white/[0.06] space-y-3">
              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed">{insight.description}</p>

              {/* Recommendation */}
              {insight.recommendation && (
                <div className="px-3 py-2 rounded-lg border border-yellow-500/15 bg-yellow-500/[0.03]">
                  <span className="text-[9px] text-yellow-400 uppercase tracking-widest font-bold">Recommendation</span>
                  <p className="text-xs text-slate-200 mt-0.5">{insight.recommendation}</p>
                </div>
              )}

              {/* Details table */}
              {insight.details && Object.keys(insight.details).length > 0 && (
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {Object.entries(insight.details).slice(0, 6).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-0.5 border-b border-white/[0.03]">
                      <span className="text-[10px] text-slate-500">{key}</span>
                      <span className="text-[10px] text-slate-200 font-semibold tabular-nums">{String(val)}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Cost Impact */}
              {insight.costImpact && (
                <div className="flex items-center gap-4 pt-2.5 border-t border-white/[0.05]">
                  <div>
                    <span className="block text-[9px] text-slate-500 uppercase">Planned</span>
                    <span className="text-sm font-bold text-slate-200 tabular-nums">${insight.costImpact.planned.toLocaleString()}</span>
                  </div>
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  <div>
                    <span className="block text-[9px] text-red-400/70 uppercase">Unplanned</span>
                    <span className="text-sm font-bold text-red-400 tabular-nums">${insight.costImpact.unplanned.toLocaleString()}</span>
                  </div>
                  <div className="ml-auto text-right">
                    <span className="block text-[9px] text-emerald-400/70 uppercase">Savings</span>
                    <span className="text-lg font-black text-emerald-400 tabular-nums">${insight.costImpact.savings.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expand indicator */}
      <div className="flex justify-center mt-2">
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          className="w-4 h-4 text-slate-600"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  )
}

function TypeBadge({ type }: { type: string }) {
  const config: Record<string, { bg: string; text: string; icon: any }> = {
    prediction: { bg: 'bg-rose-500/15', text: 'text-rose-400', icon: AlertTriangle },
    energy: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', icon: Zap },
    sla: { bg: 'bg-amber-500/15', text: 'text-amber-400', icon: Scale },
    correlation: { bg: 'bg-cyan-500/15', text: 'text-cyan-400', icon: GitBranch },
    handover: { bg: 'bg-violet-500/15', text: 'text-violet-400', icon: ClipboardList },
  }
  const c = config[type] || { bg: 'bg-slate-500/15', text: 'text-slate-400', icon: Sparkles }
  const Icon = c.icon

  return (
    <span className={`inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${c.bg} ${c.text}`}>
      <Icon className="w-2.5 h-2.5" />
      {type}
    </span>
  )
}
