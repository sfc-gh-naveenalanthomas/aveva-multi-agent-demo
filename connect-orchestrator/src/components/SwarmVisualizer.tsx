import { motion, AnimatePresence } from 'framer-motion'
import { BrainCircuit, Activity, CheckCircle, Database, FileText, Zap, CircleDollarSign, AlertCircle } from 'lucide-react'
import { useSwarmStore, AgentStatus } from '../store'
import { useRef, useEffect, useState } from 'react'

const AGENT_ICONS: Record<string, any> = {
  fleet: Activity,
  field: Database,
  knowledge: FileText,
  predictive: AlertCircle,
  energy: Zap,
  cost: CircleDollarSign,
}

const AGENT_COLORS: Record<string, { border: string; bg: string; text: string; icon: string; glow: string }> = {
  fleet: { border: 'border-cyan-500/50', bg: 'bg-cyan-500/[0.08]', text: 'text-cyan-100', icon: 'text-cyan-400', glow: 'rgba(34,211,238,0.25)' },
  field: { border: 'border-violet-500/50', bg: 'bg-violet-500/[0.08]', text: 'text-violet-100', icon: 'text-violet-400', glow: 'rgba(139,92,246,0.25)' },
  knowledge: { border: 'border-amber-500/50', bg: 'bg-amber-500/[0.08]', text: 'text-amber-100', icon: 'text-amber-400', glow: 'rgba(245,158,11,0.25)' },
  predictive: { border: 'border-rose-500/50', bg: 'bg-rose-500/[0.08]', text: 'text-rose-100', icon: 'text-rose-400', glow: 'rgba(244,63,94,0.25)' },
  energy: { border: 'border-emerald-500/50', bg: 'bg-emerald-500/[0.08]', text: 'text-emerald-100', icon: 'text-emerald-400', glow: 'rgba(52,211,153,0.25)' },
  cost: { border: 'border-orange-500/50', bg: 'bg-orange-500/[0.08]', text: 'text-orange-100', icon: 'text-orange-400', glow: 'rgba(251,146,60,0.25)' },
}

const DEFAULT_COLOR = { border: 'border-slate-500/50', bg: 'bg-slate-500/[0.08]', text: 'text-slate-200', icon: 'text-slate-400', glow: 'rgba(100,116,139,0.2)' }

export function SwarmVisualizer() {
  const agents = useSwarmStore(s => s.agents)
  const activeAgent = useSwarmStore(s => s.activeAgent)
  const traces = useSwarmStore(s => s.traces)

  const containerRef = useRef<HTMLDivElement>(null)
  const masterRef = useRef<HTMLDivElement>(null)
  const agentRefs = useRef<(HTMLDivElement | null)[]>([])
  const [lines, setLines] = useState<{ x1: number; y1: number; x2: number; y2: number; id: string }[]>([])

  useEffect(() => {
    const updateLines = () => {
      if (!containerRef.current || !masterRef.current) return
      const containerRect = containerRef.current.getBoundingClientRect()
      const masterRect = masterRef.current.getBoundingClientRect()

      const masterCenterX = masterRect.left + masterRect.width / 2 - containerRect.left
      const masterBottomY = masterRect.bottom - containerRect.top

      const newLines = agentRefs.current.map((ref, i) => {
        if (!ref) return null
        const agentRect = ref.getBoundingClientRect()
        const agentCenterX = agentRect.left + agentRect.width / 2 - containerRect.left
        const agentTopY = agentRect.top - containerRect.top
        return {
          x1: masterCenterX,
          y1: masterBottomY,
          x2: agentCenterX,
          y2: agentTopY,
          id: agents[i]?.id || `agent-${i}`,
        }
      }).filter(Boolean) as { x1: number; y1: number; x2: number; y2: number; id: string }[]

      setLines(newLines)
    }

    const timer = setTimeout(updateLines, 100)
    const observer = new ResizeObserver(updateLines)
    if (containerRef.current) observer.observe(containerRef.current)
    return () => { observer.disconnect(); clearTimeout(timer) }
  }, [agents])

  return (
    <div className="h-full flex flex-col p-4 overflow-hidden">
      {/* Header */}
      <h2 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-3 flex-shrink-0 flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        Orchestration Map
      </h2>

      {/* Swarm Tree — takes all available space, uses justify-between to spread content */}
      <div ref={containerRef} className="relative flex flex-col items-center flex-1 min-h-0 justify-between py-4">

        {/* Master Agent — top center */}
        <div className="z-10 flex flex-col items-center flex-shrink-0">
          <div ref={masterRef}>
            <motion.div
              className="p-4 rounded-2xl border-2 border-blue-500/50 bg-blue-500/[0.1]"
              animate={{
                boxShadow: activeAgent
                  ? '0 0 50px rgba(59,130,246,0.35), 0 0 100px rgba(59,130,246,0.12)'
                  : '0 0 20px rgba(59,130,246,0.15)',
              }}
              transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
            >
              <BrainCircuit className="w-9 h-9 text-blue-400" />
            </motion.div>
          </div>
          <span className="text-sm font-bold text-blue-200 mt-2 tracking-wide">Master Agent</span>
        </div>

        {/* SVG Lines — animated draw with glow */}
        <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-visible">
          <defs>
            <filter id="glow-strong">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glow-soft">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {lines.map((line) => {
            const agent = agents.find(a => a.id === line.id)
            const isAct = line.id === activeAgent
            const isDone = agent?.status === 'complete'
            const cpy1 = line.y1 + (line.y2 - line.y1) * 0.5
            const cpy2 = line.y1 + (line.y2 - line.y1) * 0.5
            const pathD = `M ${line.x1} ${line.y1} C ${line.x1} ${cpy1}, ${line.x2} ${cpy2}, ${line.x2} ${line.y2}`
            const pathDReverse = `M ${line.x2} ${line.y2} C ${line.x2} ${cpy2}, ${line.x1} ${cpy1}, ${line.x1} ${line.y1}`
            const fgStroke = isAct ? '#eab308' : isDone ? '#34d399' : 'rgba(100,116,139,0.3)'

            return (
              <g key={line.id}>
                <path d={pathD} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="6" strokeLinecap="round" />
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={fgStroke}
                  strokeWidth={isAct ? 2.5 : isDone ? 2 : 1.2}
                  strokeLinecap="round"
                  filter={isAct ? 'url(#glow-strong)' : isDone ? 'url(#glow-soft)' : undefined}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: isAct ? 1 : isDone ? 0.9 : 0.5 }}
                  transition={{ pathLength: { duration: 1.2, ease: 'easeInOut' }, opacity: { duration: 0.5 } }}
                  style={isAct ? { filter: 'drop-shadow(0 0 8px rgba(234,179,8,0.6))' } : isDone ? { filter: 'drop-shadow(0 0 6px rgba(52,211,153,0.4))' } : {}}
                />

                {/* Flowing data particles when active */}
                {isAct && [0, 1, 2].map(idx => (
                  <circle key={`particle-${line.id}-${idx}`} r="3.5" fill="#eab308" filter="url(#glow-strong)">
                    <animateMotion
                      path={pathD.replace(/^M /, '')}
                      dur="1.4s"
                      begin={`${idx * 0.4}s`}
                      repeatCount="indefinite"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1"
                      keyTimes="0;1"
                    />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.8;1" dur="1.4s" begin={`${idx * 0.4}s`} repeatCount="indefinite" />
                    <animate attributeName="r" values="2;3.5;2" dur="1.4s" begin={`${idx * 0.4}s`} repeatCount="indefinite" />
                  </circle>
                ))}

                {/* Return particle when complete */}
                {isDone && (
                  <circle r="3" fill="#34d399" filter="url(#glow-soft)">
                    <animateMotion
                      path={pathDReverse.replace(/^M /, '')}
                      dur="1.8s"
                      repeatCount="indefinite"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1"
                      keyTimes="0;1"
                    />
                    <animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.15;0.75;1" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            )
          })}
        </svg>

        {/* Sub-Agent Cards — 2-col grid, centered vertically */}
        <div className="z-10 grid grid-cols-2 gap-3 w-full px-2">
          {agents.map((agent, i) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              isActive={agent.id === activeAgent}
              refCallback={(el) => { agentRefs.current[i] = el }}
            />
          ))}
        </div>

        {/* Live Activity Feed — fills remaining space */}
        <div className="z-10 w-full mt-auto pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Activity Feed</span>
          </div>
          <div className="space-y-0.5 max-h-[140px] overflow-y-auto">
            <AnimatePresence mode="popLayout">
              {traces.slice(-10).map((trace, i) => (
                <motion.div
                  key={`${trace.timestamp}-${i}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs font-mono text-slate-400 py-0.5 truncate"
                >
                  <span className="text-slate-600">
                    [{new Date(trace.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}]
                  </span>{' '}
                  <span className={trace.type === 'response' ? 'text-emerald-400' : 'text-blue-400/80'}>
                    {trace.agentId}
                  </span>{' '}
                  <span className="text-slate-500">
                    {trace.type === 'calling' ? `→ ${trace.text.slice(0, 40)}...` : `✓ ${trace.duration || ''}ms`}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
            {traces.length === 0 && (
              <p className="text-[11px] text-slate-600 italic">Waiting for first orchestration cycle...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Agent Card ──────────────────────────────────────────────────────────────

function AgentCard({ agent, isActive, refCallback }: { agent: AgentStatus; isActive: boolean; refCallback: (el: HTMLDivElement | null) => void }) {
  const Icon = AGENT_ICONS[agent.id] || FileText
  const colors = AGENT_COLORS[agent.id] || DEFAULT_COLOR
  const isComplete = agent.status === 'complete'

  const borderClass = isActive ? 'border-yellow-400/60' : isComplete ? 'border-emerald-400/50' : colors.border
  const bgClass = isActive ? 'bg-yellow-500/[0.1]' : isComplete ? 'bg-emerald-500/[0.08]' : colors.bg
  const textClass = isActive ? 'text-yellow-100' : isComplete ? 'text-emerald-100' : colors.text
  const iconClass = isActive ? 'text-yellow-400' : isComplete ? 'text-emerald-400' : colors.icon

  return (
    <motion.div
      ref={refCallback}
      layout
      className={`px-3 py-3 rounded-xl border-2 transition-colors duration-300 overflow-hidden ${borderClass} ${bgClass}`}
      animate={isActive ? {
        boxShadow: ['0 0 12px rgba(234,179,8,0.2)', '0 0 30px rgba(234,179,8,0.4)', '0 0 12px rgba(234,179,8,0.2)'],
      } : isComplete ? {
        boxShadow: '0 0 15px rgba(52,211,153,0.15)',
      } : {
        boxShadow: `0 0 8px ${colors.glow}`,
      }}
      transition={isActive ? { duration: 1.5, repeat: Infinity } : { duration: 0.5 }}
    >
      <motion.div layout="position" className="flex items-center gap-2">
        {isComplete ? (
          <CheckCircle className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0" />
        ) : (
          <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${iconClass}`} />
        )}
        <span className={`text-sm font-bold leading-tight ${textClass}`}>
          {agent.name}
        </span>
        {isActive && (
          <span className="ml-auto flex gap-0.5 flex-shrink-0">
            {[0, 1, 2].map(j => (
              <motion.span key={j} className="w-1.5 h-1.5 rounded-full bg-yellow-400"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 0.8, delay: j * 0.15, repeat: Infinity }}
              />
            ))}
          </span>
        )}
      </motion.div>

      <AnimatePresence>
        {(isActive || isComplete) && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Data source badges */}
            <div className="flex flex-wrap gap-1 mb-1.5">
              {agent.tools.map((tool, idx) => (
                <span
                  key={idx}
                  className={`text-[8px] px-1.5 py-0.5 rounded border font-semibold uppercase tracking-wide ${
                    isActive
                      ? 'bg-yellow-500/15 border-yellow-500/30 text-yellow-300'
                      : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                  }`}
                >
                  {tool}
                </span>
              ))}
            </div>

            {isActive && agent.lastText && (
              <p className="text-[10px] text-yellow-400/80 font-mono truncate bg-black/20 px-2 py-1 rounded">
                → {agent.lastText}
              </p>
            )}
            {isComplete && (
              <p className="text-[10px] text-emerald-400/80 font-mono bg-black/20 px-2 py-1 rounded">
                ✓ Done{agent.lastDuration ? ` · ${agent.lastDuration}ms` : ''}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
