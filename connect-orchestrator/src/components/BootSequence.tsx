import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal } from 'lucide-react'

export function BootSequence() {
  const [isBooting, setIsBooting] = useState(true)
  const [text, setText] = useState('')

  const fullText = `> INITIALIZING GLENCORE OPINTEL...
> SITE: KCC — Katanga Copper Company (DRC)
> AUTHENTICATING SNOWFLAKE CORTEX SESSION... [OK]
> WAKING MASTER AGENT... [OK]
> LOADING SUB-AGENTS:
    Haul Fleet Agent (Pit Ops)...... [ONLINE]
    Flotation & Tailings Agent...... [ONLINE]
    Predictive Maintenance Agent.... [ONLINE]
    Energy & SAG Mill Optimizer..... [ONLINE]
    Logistics & SLA Agent........... [ONLINE]
    Knowledge Base Search........... [ONLINE]
> CONNECTING AVEVA DATA FABRIC... [OK]
> BINDING REAL-TIME SENSOR STREAMS:
    12 CAT 797F Haul Trucks......... [STREAMING]
    18 Flotation Circuit Pumps...... [STREAMING]
    6 Tailings Reclaim Pumps........ [STREAMING]
> AUTONOMOUS SWARM HANDOVER COMPLETE.`

  useEffect(() => {
    let idx = 0
    const interval = setInterval(() => {
      if (idx <= fullText.length) {
        setText(fullText.slice(0, idx))
        idx += 2
      } else {
        clearInterval(interval)
        setTimeout(() => setIsBooting(false), 800)
      }
    }, 18)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {isBooting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] bg-[#02040A] flex flex-col items-center justify-center"
        >
          <div className="w-full max-w-2xl p-8 rounded-2xl border border-white/[0.08] bg-black/60 shadow-[0_0_80px_rgba(59,130,246,0.08)]">
            <div className="flex items-center gap-3 mb-5 border-b border-white/[0.08] pb-4">
              <Terminal className="w-5 h-5 text-blue-500 animate-pulse" />
              <span className="text-xs font-mono tracking-[0.2em] text-slate-500 uppercase">
                Glencore OpIntel · Snowflake Cortex
              </span>
            </div>
            <pre className="font-mono text-base text-emerald-400 whitespace-pre-wrap leading-relaxed min-h-[200px]">
              {text}
              <span className="animate-pulse text-emerald-400">█</span>
            </pre>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
