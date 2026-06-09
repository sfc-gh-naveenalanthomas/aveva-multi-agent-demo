import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { useSwarmStore } from '../store'

interface AlertData {
  id: string
  title: string
  savings?: number
  severity: string
}

export function CriticalAlert() {
  const insights = useSwarmStore(s => s.insights)
  const [alert, setAlert] = useState<AlertData | null>(null)
  const [lastSeenCount, setLastSeenCount] = useState(0)

  useEffect(() => {
    if (insights.length > lastSeenCount) {
      // Check the newest insight
      const latest = insights[insights.length - 1]
      if (latest.costImpact && latest.costImpact.savings > 20000) {
        setAlert({
          id: latest.id,
          title: latest.title,
          savings: latest.costImpact.savings,
          severity: latest.costImpact.savings > 30000 ? 'critical' : 'warning',
        })
        // Auto-dismiss after 3s
        setTimeout(() => setAlert(null), 3000)
      }
      setLastSeenCount(insights.length)
    }
  }, [insights, lastSeenCount])

  const borderColor = alert?.severity === 'critical'
    ? 'border-red-500/60'
    : 'border-amber-500/60'

  const glowColor = alert?.severity === 'critical'
    ? 'shadow-[0_0_120px_rgba(239,68,68,0.2),0_0_60px_rgba(239,68,68,0.1)]'
    : 'shadow-[0_0_120px_rgba(245,158,11,0.2),0_0_60px_rgba(245,158,11,0.1)]'

  const iconColor = alert?.severity === 'critical' ? 'text-red-400' : 'text-amber-400'

  return (
    <AnimatePresence>
      {alert && (
        <motion.div
          key={alert.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[150] flex items-center justify-center pointer-events-none"
        >
          {/* Backdrop with edge glow */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

          {/* Alert card */}
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -10 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className={`relative max-w-2xl w-full mx-8 p-8 rounded-3xl border-2 ${borderColor} bg-black/80 backdrop-blur-xl ${glowColor}`}
          >
            {/* Animated edge glow */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent,rgba(239,68,68,0.15),transparent,transparent)]"
              />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center gap-4">
              {/* Icon */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <AlertTriangle className={`w-14 h-14 ${iconColor}`} />
              </motion.div>

              {/* Title */}
              <h2 className="text-2xl font-black text-white tracking-tight">
                {alert.title}
              </h2>

              {/* Savings badge */}
              {alert.savings && (
                <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                  <span className="text-xl font-black text-emerald-400 tabular-nums">
                    +${alert.savings.toLocaleString()}
                  </span>
                  <span className="text-sm text-emerald-300 font-medium">value identified</span>
                </div>
              )}

              {/* Subtitle */}
              <p className="text-sm text-slate-400 font-mono uppercase tracking-wider">
                AI Swarm Detection
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
