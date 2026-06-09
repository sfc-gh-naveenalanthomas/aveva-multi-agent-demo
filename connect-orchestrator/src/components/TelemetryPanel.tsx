import { motion, AnimatePresence } from 'framer-motion'
import { Cpu, Clock, DollarSign, Terminal } from 'lucide-react'
import { useSwarmStore } from '../store'

export function TelemetryPanel() {
  const telemetry = useSwarmStore(s => s.telemetry)
  const connected = useSwarmStore(s => s.connected)

  const stats = [
    {
      icon: Cpu,
      label: 'Tokens',
      value: telemetry.tokensProcessed > 1000
        ? `${(telemetry.tokensProcessed / 1000).toFixed(1)}k`
        : String(telemetry.tokensProcessed),
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
    },
    {
      icon: Clock,
      label: 'Avg Latency',
      value: `${telemetry.avgLatencyMs}ms`,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
    },
    {
      icon: DollarSign,
      label: 'Compute',
      value: `$${telemetry.computeCost.toFixed(3)}`,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
  ]

  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <Terminal className="w-3.5 h-3.5 text-slate-500" />
        <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">LLM Telemetry</span>
        {connected && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-auto" />}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-lg ${stat.bg} px-2 py-2 text-center`}>
            <stat.icon className={`w-3.5 h-3.5 ${stat.color} mx-auto mb-1`} />
            <p className={`text-sm font-bold tabular-nums ${stat.color}`}>{stat.value}</p>
            <p className="text-[9px] text-slate-500 uppercase tracking-wider mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tool Calls Log */}
      {telemetry.toolCalls.length > 0 && (
        <div className="mt-3 pt-2 border-t border-white/[0.04]">
          <div className="space-y-0.5 max-h-[80px] overflow-y-auto">
            <AnimatePresence mode="popLayout">
              {telemetry.toolCalls.slice(-5).map((call, i) => (
                <motion.div
                  key={`${call.timestamp}-${i}`}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-1.5 text-[10px] font-mono"
                >
                  <span className={`px-1 py-0.5 rounded text-[9px] font-bold ${
                    call.status === 200 ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
                  }`}>
                    {call.status}
                  </span>
                  <span className="text-blue-400/70">{call.method}</span>
                  <span className="text-slate-500 truncate flex-1">{call.endpoint}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  )
}
