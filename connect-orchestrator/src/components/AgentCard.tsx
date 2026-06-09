import { motion } from 'framer-motion'
import type { AgentStatus } from '../store'

interface Props {
  agent: AgentStatus
  isActive: boolean
}

export function AgentCard({ agent, isActive }: Props) {
  const isComplete = agent.status === 'complete'
  const isError = agent.status === 'error'
  const isIdle = agent.status === 'idle'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: isIdle ? 0.5 : 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`
        p-3.5 rounded-xl border backdrop-blur-md transition-colors duration-300
        ${isActive ? 'border-yellow-500/40 bg-yellow-500/[0.06]' :
          isComplete ? 'border-emerald-500/40 bg-emerald-500/[0.06]' :
          isError ? 'border-red-500/40 bg-red-500/[0.06]' :
          'border-white/[0.08] bg-white/[0.02]'}
      `}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-1.5">
        <span className="text-sm">{agent.icon}</span>
        <span className={`text-[11px] font-semibold tracking-wide ${
          isActive ? 'text-yellow-100' :
          isComplete ? 'text-emerald-100' :
          'text-slate-300'
        }`}>
          {agent.name}
        </span>
        {isComplete && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-auto text-emerald-400 text-[10px] font-bold"
          >
            ✓
          </motion.span>
        )}
        {isActive && (
          <span className="ml-auto flex gap-0.5">
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                className="w-1 h-1 rounded-full bg-yellow-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </span>
        )}
      </div>

      {/* Status text */}
      <p className={`text-[9px] font-mono leading-relaxed ${
        isActive ? 'text-yellow-400/70' :
        isComplete ? 'text-emerald-400/70' :
        isError ? 'text-red-400/70' :
        'text-slate-500'
      }`}>
        {isActive ? `Running: ${agent.lastText || 'Processing...'}` :
         isComplete ? `COMPLETED${agent.lastDuration ? ` · ${agent.lastDuration}ms` : ''}` :
         isError ? 'ERROR — retrying...' :
         'Standby'}
      </p>

      {/* Expanded content for active/complete */}
      <motion.div
        initial={false}
        animate={{ height: (isActive || isComplete) && agent.lastText ? 'auto' : 0, opacity: (isActive || isComplete) ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="overflow-hidden"
      >
        {agent.lastText && (
          <div className="mt-2 pt-2 border-t border-white/5">
            <p className="text-[8px] text-slate-500 font-mono truncate">
              {agent.lastText}
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
