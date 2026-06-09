import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldAlert, Check, X, ShieldCheck, Timer } from 'lucide-react'
import { useSwarmStore } from '../store'

const AUTO_APPROVE_SECONDS = 30

export function ApprovalCard() {
  const pendingActions = useSwarmStore(s => s.pendingActions)
  const approveAction = useSwarmStore(s => s.approveAction)
  const dismissAction = useSwarmStore(s => s.dismissAction)

  const hasPending = pendingActions.length > 0
  const action = pendingActions[0]

  // Auto-approve countdown — only for the currently displayed action
  const [countdown, setCountdown] = useState(AUTO_APPROVE_SECONDS)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const actionIdRef = useRef<string | null>(null)
  const mountedRef = useRef(false)

  // Track that we've mounted — skip auto-approve for pre-existing actions on first render
  useEffect(() => {
    const timer = setTimeout(() => { mountedRef.current = true }, 5000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (action && action.id !== actionIdRef.current) {
      // New action appeared — reset countdown
      actionIdRef.current = action.id
      setCountdown(AUTO_APPROVE_SECONDS)

      // Only start auto-approve timer if we've been mounted for a bit (not pre-loaded actions)
      if (!mountedRef.current) return

      if (timerRef.current) clearInterval(timerRef.current)
      timerRef.current = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!)
            timerRef.current = null
            approveAction(action.id)
            return AUTO_APPROVE_SECONDS
          }
          return prev - 1
        })
      }, 1000)
    }

    if (!action) {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      actionIdRef.current = null
      setCountdown(AUTO_APPROVE_SECONDS)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [action?.id])

  const progressPct = ((AUTO_APPROVE_SECONDS - countdown) / AUTO_APPROVE_SECONDS) * 100

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-5 glass-panel relative overflow-hidden min-h-[160px] flex flex-col justify-center">
      <AnimatePresence mode="wait">

        {hasPending && action ? (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="rounded-xl border border-yellow-500/40 bg-gradient-to-br from-yellow-500/[0.08] to-transparent p-4 flex flex-col animate-glow-pulse relative overflow-hidden"
          >
            {/* Auto-approve progress bar */}
            <div className="absolute top-0 left-0 h-[3px] bg-yellow-500/30 w-full">
              <motion.div
                className="h-full bg-yellow-400"
                initial={{ width: '0%' }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.5, ease: 'linear' }}
              />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-yellow-400">
                <ShieldAlert className="w-5 h-5" />
                <h3 className="text-sm font-bold">Approval Required</h3>
              </div>
              <div className="flex items-center gap-2">
                {pendingActions.length > 1 && (
                  <span className="text-[10px] bg-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded-full font-medium">
                    1 of {pendingActions.length}
                  </span>
                )}
                {/* Countdown badge */}
                <span className="flex items-center gap-1 text-[10px] bg-yellow-500/15 text-yellow-300 px-2 py-0.5 rounded-full font-mono font-bold">
                  <Timer className="w-3 h-3" />
                  {countdown}s
                </span>
              </div>
            </div>

            {/* Content */}
            <p className="text-sm text-slate-200 leading-relaxed mb-1 line-clamp-2">
              {action.recommendation || action.title}
            </p>

            {action.savings && (
              <div className="mt-1 inline-flex items-center gap-1 text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-md font-semibold">
                +${action.savings.toLocaleString()} savings
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => approveAction(action.id)}
                className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-yellow-950 text-sm font-bold py-2.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(234,179,8,0.3)]"
              >
                <Check className="w-4 h-4" /> Approve
              </button>
              <button
                onClick={() => dismissAction(action.id)}
                className="flex-1 bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10 text-sm py-2.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5"
              >
                <X className="w-4 h-4" /> Dismiss
              </button>
            </div>

            {/* Auto-approve label */}
            <p className="text-[10px] text-yellow-400/50 text-center mt-2">
              Auto-approving in {countdown}s if no action taken
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center py-4"
          >
            <ShieldCheck className="w-9 h-9 text-slate-600 mb-3" />
            <h3 className="text-sm font-semibold text-slate-300">Swarm Autonomous</h3>
            <p className="text-xs text-slate-500 mt-1">No human interventions required</p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
