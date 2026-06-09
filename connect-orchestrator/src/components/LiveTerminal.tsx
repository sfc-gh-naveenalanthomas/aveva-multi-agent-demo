import { useEffect, useRef, useState } from 'react'
import { useSwarmStore } from '../store'
import { Terminal, ChevronDown, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function LiveTerminal() {
  const toolCalls = useSwarmStore(s => s.telemetry.toolCalls)
  const traces = useSwarmStore(s => s.traces)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)

  // Auto-scroll to bottom when new logs arrive and expanded
  useEffect(() => {
    if (scrollRef.current && expanded) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [toolCalls, traces, expanded])

  const totalCalls = toolCalls.length + traces.length
  const latestCall = toolCalls.length > 0 ? toolCalls[toolCalls.length - 1] : null

  return (
    <div className="flex flex-col h-full relative rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl overflow-hidden glass-panel">
      {/* Header — always visible, clickable */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="px-4 py-2.5 border-b border-white/[0.05] bg-white/[0.02] flex items-center gap-2 flex-shrink-0 w-full text-left hover:bg-white/[0.04] transition-colors"
      >
        <Terminal className="w-3.5 h-3.5 text-slate-400" />
        <h3 className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Tool Execution</h3>

        {/* Count badge */}
        {totalCalls > 0 && (
          <span className="text-[9px] bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 px-1.5 py-0.5 rounded-full font-bold tabular-nums">
            {totalCalls}
          </span>
        )}

        {/* Latest call preview when collapsed */}
        {!expanded && latestCall && (
          <span className="ml-2 text-[9px] text-slate-500 font-mono truncate flex-1">
            {latestCall.method} {latestCall.endpoint.slice(0, 20)}…
          </span>
        )}

        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          )}
        </div>
      </button>

      {/* Expandable Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex-1 min-h-0 overflow-hidden"
          >
            <div ref={scrollRef} className="overflow-y-auto p-3 font-mono text-[10px] space-y-1.5 scroll-smooth max-h-[200px]">
              <AnimatePresence initial={false}>
                {/* Show tool calls */}
                {toolCalls.map((call, i) => (
                  <motion.div
                    key={`tool-${call.timestamp}-${i}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-1.5 py-0.5"
                  >
                    <span className="text-slate-600">
                      {new Date(call.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                    <span className={`px-1 py-0.5 rounded text-[9px] font-bold ${
                      call.method === 'SQL' ? 'bg-blue-500/20 text-blue-400' : 'bg-violet-500/20 text-violet-400'
                    }`}>
                      {call.method}
                    </span>
                    <span className="text-slate-400 truncate flex-1">{call.endpoint}</span>
                    <span className={`font-bold ${call.status === 200 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {call.status}
                    </span>
                  </motion.div>
                ))}

                {/* Show recent traces as additional context */}
                {traces.slice(-5).map((trace, i) => (
                  <motion.div
                    key={`trace-${trace.timestamp}-${i}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-start gap-1.5 py-0.5 border-l-2 border-slate-800 pl-2"
                  >
                    <span className="text-slate-600 flex-shrink-0">
                      {new Date(trace.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                    <span className={`flex-shrink-0 ${trace.type === 'response' ? 'text-emerald-500' : 'text-blue-500'}`}>
                      {trace.type === 'calling' ? '→' : '✓'}
                    </span>
                    <span className="text-slate-500 truncate">
                      {trace.type === 'calling'
                        ? trace.text.slice(0, 50)
                        : `${trace.agentId} (${trace.duration}ms)`
                      }
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Blinking Cursor */}
              <div className="flex items-center gap-1 pt-1">
                <span className="text-emerald-600">$</span>
                <div className="animate-pulse w-1.5 h-3 bg-slate-500" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
