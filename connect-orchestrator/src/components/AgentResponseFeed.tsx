import { useEffect, useRef, useState } from 'react'
import { useSwarmStore, TraceEntry } from '../store'
import { Maximize2, X, Clock, Database, Sparkles, ChevronDown, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const AGENT_STYLES: Record<string, { badge: string; text: string; glow: string }> = {
  fleet: { badge: 'bg-cyan-500', text: 'text-cyan-300', glow: 'shadow-[0_0_40px_rgba(34,211,238,0.15)]' },
  field: { badge: 'bg-violet-500', text: 'text-violet-300', glow: 'shadow-[0_0_40px_rgba(139,92,246,0.15)]' },
  knowledge: { badge: 'bg-amber-500', text: 'text-amber-300', glow: 'shadow-[0_0_40px_rgba(245,158,11,0.15)]' },
  predictive: { badge: 'bg-rose-500', text: 'text-rose-300', glow: 'shadow-[0_0_40px_rgba(244,63,94,0.15)]' },
  energy: { badge: 'bg-emerald-500', text: 'text-emerald-300', glow: 'shadow-[0_0_40px_rgba(52,211,153,0.15)]' },
  cost: { badge: 'bg-orange-500', text: 'text-orange-300', glow: 'shadow-[0_0_40px_rgba(251,146,60,0.15)]' },
}

const AGENT_NAMES: Record<string, string> = {
  fleet: 'Fleet & Haulage',
  field: 'Pump & Water Ops',
  knowledge: 'Knowledge Base',
  predictive: 'Predictive Maintenance',
  energy: 'Energy & Grid',
  cost: 'Cost & Logistics',
}

const DEFAULT_STYLE = { badge: 'bg-slate-500', text: 'text-slate-300', glow: '' }

// Extract SQL from trace — either from the sql field or from ```sql blocks in text
function extractSql(trace: TraceEntry): string | null {
  if (trace.sql) return trace.sql
  if (trace.text) {
    const match = trace.text.match(/```sql\n([\s\S]*?)```/)
    if (match) return match[1].trim()
  }
  return null
}

// Remove SQL code blocks from text for cleaner display (since we show SQL separately)
function getCleanText(trace: TraceEntry): string {
  if (!trace.text) return ''
  return trace.text.replace(/```sql\n[\s\S]*?```\n?/g, '').trim()
}

export function AgentResponseFeed() {
  const traces = useSwarmStore(s => s.traces)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [fullscreenTrace, setFullscreenTrace] = useState<TraceEntry | null>(null)
  const [sqlExpanded, setSqlExpanded] = useState(false)

  const responses = traces
    .filter(t => t.type === 'response' && t.text && t.text.length > 10)
    .slice(-8)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [responses.length])

  return (
    <>
      {/* Compact feed in the right panel */}
      <div className="flex flex-col h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl overflow-hidden glass-panel">
        {/* Header */}
        <div className="px-4 py-2.5 border-b border-white/[0.05] bg-white/[0.02] flex items-center gap-2 flex-shrink-0">
          <img src="/snowflake-logo.svg" alt="" className="w-4 h-4" />
          <h3 className="text-xs uppercase tracking-widest text-[#29B5E8] font-bold">Agent Responses</h3>
          <div className="ml-auto flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] text-emerald-400 font-bold">LIVE</span>
          </div>
        </div>

        {/* Compact response list — click to expand fullscreen */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-2 space-y-1.5 min-h-0">
          <AnimatePresence initial={false}>
            {responses.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-2 py-4">
                <Sparkles className="w-5 h-5 text-slate-700 animate-pulse" />
                <span className="text-[11px] italic">Agent responses will stream here...</span>
              </div>
            ) : (
              responses.map((trace, i) => {
                const style = AGENT_STYLES[trace.agentId] || DEFAULT_STYLE
                return (
                  <motion.button
                    key={`${trace.timestamp}-${i}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => setFullscreenTrace(trace)}
                    className="w-full text-left px-3 py-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-transparent hover:border-white/[0.1] transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${style.badge}`} />
                      <span className={`text-xs font-bold ${style.text} flex-shrink-0`}>
                        {AGENT_NAMES[trace.agentId] || trace.agentId}
                      </span>
                      {trace.duration && (
                        <span className="text-[10px] text-slate-600 font-mono ml-auto">{(trace.duration / 1000).toFixed(1)}s</span>
                      )}
                      <Maximize2 className="w-3 h-3 text-slate-600 group-hover:text-white transition-colors flex-shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 truncate pl-[18px]">
                      {trace.text?.slice(0, 70)}...
                    </p>
                    {extractSql(trace) && (
                      <div className="mt-1 pl-[18px]">
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-400 font-mono font-bold">SQL</span>
                      </div>
                    )}
                  </motion.button>
                )
              })
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          FULLSCREEN RESPONSE VIEWER — the showcase for booth demos
          Click any response to open this. Shows:
          - Agent name + Snowflake Cortex branding
          - SQL query (collapsed by default, click to expand)
          - Full formatted markdown response
         ═══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {fullscreenTrace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[180] flex items-center justify-center bg-black/85 backdrop-blur-lg"
            onClick={() => { setFullscreenTrace(null); setSqlExpanded(false) }}
          >
            <motion.div
              initial={{ scale: 0.92, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-[95vw] h-[92vh] max-w-[1600px] rounded-3xl border border-white/[0.12] bg-[#080c18] overflow-hidden flex flex-col ${(AGENT_STYLES[fullscreenTrace.agentId] || DEFAULT_STYLE).glow}`}
            >
              {/* ─── Header ─── */}
              <div className="px-10 py-6 border-b border-white/[0.06] flex items-center gap-5 flex-shrink-0 bg-white/[0.01]">
                <div className={`w-6 h-6 rounded-full ${(AGENT_STYLES[fullscreenTrace.agentId] || DEFAULT_STYLE).badge}`} />
                <div className="flex-1">
                  <h2 className={`text-3xl font-bold ${(AGENT_STYLES[fullscreenTrace.agentId] || DEFAULT_STYLE).text}`}>
                    {AGENT_NAMES[fullscreenTrace.agentId] || fullscreenTrace.agentId}
                  </h2>
                  <div className="flex items-center gap-4 mt-2">
                    {fullscreenTrace.duration && (
                      <span className="text-sm text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {(fullscreenTrace.duration / 1000).toFixed(1)}s response time
                      </span>
                    )}
                    <span className="text-sm text-slate-600">
                      {new Date(fullscreenTrace.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
                {/* Snowflake branding */}
                <div className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-[#29B5E8]/[0.08] border border-[#29B5E8]/20">
                  <img src="/snowflake-logo.svg" alt="Snowflake" className="w-6 h-6" />
                  <div className="flex flex-col">
                    <span className="text-base font-bold text-[#29B5E8]">Snowflake Cortex</span>
                    <span className="text-xs text-[#29B5E8]/60">AI Agent Response</span>
                  </div>
                </div>
                <button
                  onClick={() => { setFullscreenTrace(null); setSqlExpanded(false) }}
                  className="p-3 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* ─── SQL Section (Collapsible) ─── */}
              {extractSql(fullscreenTrace) && (
                <div className="border-b border-white/[0.06] flex-shrink-0">
                  <button
                    onClick={() => setSqlExpanded(!sqlExpanded)}
                    className="w-full px-10 py-4 flex items-center gap-3 hover:bg-blue-500/[0.03] transition-colors text-left"
                  >
                    {sqlExpanded ? (
                      <ChevronDown className="w-4 h-4 text-blue-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-blue-400" />
                    )}
                    <Database className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-blue-400 uppercase tracking-wider font-bold">SQL Query Generated by Agent</span>
                    {!sqlExpanded && (
                      <span className="text-xs text-slate-600 ml-3 font-mono truncate max-w-[400px]">
                        {extractSql(fullscreenTrace)?.slice(0, 60)}...
                      </span>
                    )}
                  </button>
                  <AnimatePresence>
                    {sqlExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-10 pb-5">
                          <pre className="font-mono text-sm text-blue-200 bg-black/50 p-6 rounded-xl overflow-x-auto border border-blue-500/15 leading-relaxed whitespace-pre-wrap max-h-[40vh] overflow-y-auto">
                            {extractSql(fullscreenTrace)}
                          </pre>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* ─── Response Body ─── */}
              <div className="flex-1 overflow-y-auto px-10 py-8 min-h-0">
                <div className="flex items-center gap-2 mb-5">
                  <Sparkles className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-400 uppercase tracking-wider font-bold">Agent Analysis</span>
                </div>
                <div className="chat-markdown text-lg leading-relaxed">
                  <Markdown remarkPlugins={[remarkGfm]}>
                    {getCleanText(fullscreenTrace)}
                  </Markdown>
                </div>
              </div>

              {/* ─── Footer ─── */}
              <div className="px-10 py-4 border-t border-white/[0.06] bg-white/[0.01] flex items-center justify-between flex-shrink-0">
                <span className="text-xs text-slate-600">
                  Click outside or press Esc to close
                </span>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span>Powered by</span>
                  <img src="/snowflake-logo.svg" alt="" className="w-3.5 h-3.5" />
                  <span className="text-[#29B5E8]/70 font-semibold">Snowflake Cortex Agents</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
