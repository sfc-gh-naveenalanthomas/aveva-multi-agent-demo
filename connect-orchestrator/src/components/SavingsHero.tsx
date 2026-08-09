import { motion } from 'framer-motion'
import { TrendingUp, Target, Shield, Brain } from 'lucide-react'
import { useSwarmStore } from '../store'
import { useEffect, useRef, useState } from 'react'

// Animated number hook with smooth interpolation
function useAnimatedNumber(value: number, duration = 1500) {
  const [display, setDisplay] = useState(value)
  const prevRef = useRef(value)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const from = prevRef.current
    const to = value
    if (from === to) return
    prevRef.current = to
    const start = performance.now()

    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(from + (to - from) * eased))
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [value, duration])

  return display
}

export function SavingsHero() {
  const totalSavings = useSwarmStore(s => s.totalSavings)
  const cycle = useSwarmStore(s => s.cycle)
  const telemetry = useSwarmStore(s => s.telemetry)
  const animatedSavings = useAnimatedNumber(totalSavings)
  const [flash, setFlash] = useState(false)
  const prevSavingsRef = useRef(totalSavings)

  // Flash effect when savings increase
  useEffect(() => {
    if (totalSavings > prevSavingsRef.current) {
      setFlash(true)
      setTimeout(() => setFlash(false), 800)
    }
    prevSavingsRef.current = totalSavings
  }, [totalSavings])

  // Agent ROI multiplier (capped at 500x for display)
  const rawRoi = telemetry.computeCost > 0 ? Math.round(totalSavings / telemetry.computeCost) : 0
  const roi = Math.min(rawRoi, 500)

  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/[0.06] via-transparent to-blue-500/[0.04] backdrop-blur-xl px-5 py-4 glass-panel relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-[200px] h-[200px] bg-emerald-500/[0.06] blur-[60px] rounded-full pointer-events-none" />

      {/* Flash overlay when value increases */}
      {flash && (
        <motion.div
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-emerald-400/10 pointer-events-none rounded-2xl"
        />
      )}

      <div className="relative z-10 flex items-center justify-between gap-4">
        {/* Main savings metric */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <Target className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-emerald-400/70 uppercase tracking-widest font-semibold mb-0.5">Total Value Identified</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-white tabular-nums tracking-tight">
                ${animatedSavings.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Secondary metrics */}
        <div className="flex items-center gap-5">
          {/* Decisions */}
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-[11px] text-slate-500 uppercase">Decisions</p>
              <p className="text-base font-bold text-slate-200 tabular-nums">{cycle}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-8 w-px bg-white/[0.06]" />

          {/* ROI */}
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-[11px] text-slate-500 uppercase">Agent ROI</p>
              <p className="text-base font-black text-emerald-400 tabular-nums">
                {roi > 0 ? `${roi.toLocaleString()}x` : '—'}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-8 w-px bg-white/[0.06]" />

          {/* Status badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-400">Autonomous</span>
          </div>
        </div>
      </div>
    </div>
  )
}
