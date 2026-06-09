import { motion } from 'framer-motion'
import { useSwarmStore } from '../store'

export function ProgressStatus() {
  const progress = useSwarmStore(s => s.progress)
  const agents = useSwarmStore(s => s.agents)
  const activeCount = agents.filter(a => a.status === 'active').length
  const completeCount = agents.filter(a => a.status === 'complete').length

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-4 glass-panel">
      <p className="text-sm text-slate-300 font-medium mb-2">
        {progress > 0 && progress < 100 ? `Cycle ${progress}% Complete` : 'Autonomous Mode — Monitoring'}
      </p>
      <div className="w-full bg-white/[0.06] rounded-full h-2.5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          style={{ boxShadow: '0 0 12px rgba(59, 130, 246, 0.5)' }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <div className="flex justify-between mt-2 text-xs text-slate-500">
        <span>{activeCount} active</span>
        <span>{completeCount} completed</span>
      </div>
    </div>
  )
}
