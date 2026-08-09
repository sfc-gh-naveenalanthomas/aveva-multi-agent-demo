import { useSwarmStore } from '../store'
import { Cpu, Zap, Coins, TrendingUp } from 'lucide-react'

export function TelemetryHUD() {
  const telemetry = useSwarmStore(s => s.telemetry)
  const totalSavings = useSwarmStore(s => s.totalSavings)

  // Agent Value = savings / compute cost (ROI multiplier, capped at 500x)
  const agentROI = telemetry.computeCost > 0
    ? Math.min(Math.round(totalSavings / telemetry.computeCost), 500)
    : 0

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-4 glass-panel">
      <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-3 font-semibold">Live Telemetry</h3>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <Cpu className="w-4 h-4 text-blue-400 mb-1" />
          <span className="text-xs text-slate-500">Tokens</span>
          <span className="text-sm font-mono font-bold text-white tabular-nums">
            {telemetry.tokensProcessed > 1000
              ? `${(telemetry.tokensProcessed / 1000).toFixed(1)}k`
              : telemetry.tokensProcessed}
          </span>
        </div>

        {/* Latency */}
        <div className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <Zap className="w-4 h-4 text-yellow-400 mb-1" />
          <span className="text-xs text-slate-500">Avg Latency</span>
          <span className="text-sm font-mono font-bold text-white tabular-nums">{telemetry.avgLatencyMs}ms</span>
        </div>

        {/* Compute Cost */}
        <div className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <Coins className="w-4 h-4 text-slate-400 mb-1" />
          <span className="text-xs text-slate-500">Compute</span>
          <span className="text-sm font-mono font-bold text-white tabular-nums">${telemetry.computeCost.toFixed(3)}</span>
        </div>

        {/* Agent ROI — the value metric */}
        <div className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-emerald-500/[0.08] border border-emerald-500/20 shadow-[0_0_15px_rgba(52,211,153,0.08)]">
          <TrendingUp className="w-4 h-4 text-emerald-400 mb-1" />
          <span className="text-xs text-emerald-400/70">Agent ROI</span>
          <span className="text-sm font-mono font-black text-emerald-400 tabular-nums">
            {agentROI > 0 ? `${agentROI.toLocaleString()}x` : '—'}
          </span>
        </div>
      </div>

      {/* Value summary */}
      {totalSavings > 0 && telemetry.computeCost > 0 && (
        <div className="mt-3 pt-2.5 border-t border-white/[0.04] text-center">
          <p className="text-[10px] text-slate-500">
            <span className="text-emerald-400 font-semibold">${totalSavings.toLocaleString()}</span> saved for
            <span className="text-slate-300 font-semibold"> ${telemetry.computeCost.toFixed(2)}</span> compute
          </p>
          <p className="text-[10px] text-slate-600 mt-0.5">
            Every $1 spent → <span className="text-emerald-400 font-bold">${agentROI.toLocaleString()}</span> value generated
          </p>
        </div>
      )}
    </div>
  )
}
