import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Radio } from 'lucide-react'
import { useSwarmStore } from '../store'

// Simulated industrial data points (shows data flowing in even when agents are idle)
const ASSETS = ['PMP-DMA01A', 'PMP-DMA02B', 'PMP-DMA03C', 'PMP-DMA04D', 'COMP-B12', 'VLV-X9']
const METRICS = ['bearing_temp', 'vibration_x', 'efficiency', 'flow_rate', 'pressure']

function generateReading() {
  const asset = ASSETS[Math.floor(Math.random() * ASSETS.length)]
  const metric = METRICS[Math.floor(Math.random() * METRICS.length)]
  const value = (Math.random() * 80 + 20).toFixed(1)
  const isWarn = Math.random() > 0.85
  return { id: Math.random().toString(36).slice(2, 10), asset, metric, value, isWarn, time: Date.now() }
}

export function LiveDataStream() {
  const traces = useSwarmStore(s => s.traces)
  const activeAgent = useSwarmStore(s => s.activeAgent)
  const [readings, setReadings] = useState<ReturnType<typeof generateReading>[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  // Simulate incoming sensor data every 1.2s
  useEffect(() => {
    const interval = setInterval(() => {
      setReadings(prev => [generateReading(), ...prev].slice(0, 6))
    }, 1200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [traces, readings])

  return (
    <div className="h-full w-full rounded-2xl border border-white/[0.08] bg-black/30 backdrop-blur-xl glass-panel flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-3 py-2 border-b border-white/[0.05] flex items-center gap-2 flex-shrink-0">
        <Radio className={`w-3.5 h-3.5 ${activeAgent ? 'text-emerald-400 animate-pulse' : 'text-purple-400'}`} />
        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Live Stream</span>
        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
      </div>

      {/* Data stream */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-2 space-y-1 min-h-0 font-mono text-[9px]">
        <AnimatePresence initial={false}>
          {/* Simulated sensor readings */}
          {readings.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/[0.02] border border-white/[0.03]"
            >
              <span className="text-slate-600 w-[52px] flex-shrink-0">
                {new Date(r.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span className="text-blue-300 w-[68px] truncate flex-shrink-0">{r.asset}</span>
              <span className="text-slate-500 flex-1 truncate">{r.metric}</span>
              <span className="text-slate-200 w-[36px] text-right tabular-nums">{r.value}</span>
              <span className={`w-[10px] h-[10px] rounded-full flex-shrink-0 ${r.isWarn ? 'bg-yellow-500/60' : 'bg-emerald-500/40'}`} />
            </motion.div>
          ))}

          {/* Real agent traces */}
          {traces.slice(-4).map((trace, i) => (
            <motion.div
              key={`t-${trace.timestamp}-${i}`}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-1.5 px-2 py-1 rounded bg-blue-500/[0.04] border border-blue-500/10"
            >
              <span className="text-slate-600 w-[52px] flex-shrink-0">
                {new Date(trace.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span className={`flex-shrink-0 ${trace.type === 'response' ? 'text-emerald-400' : 'text-blue-400'}`}>
                {trace.type === 'calling' ? '→' : '✓'}
              </span>
              <span className="text-slate-400 truncate flex-1">
                {trace.type === 'calling' ? trace.text.slice(0, 35) : `${trace.agentId} ${trace.duration}ms`}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
