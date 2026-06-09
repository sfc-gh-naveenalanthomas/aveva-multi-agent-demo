import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { Activity } from 'lucide-react'
import { useSwarmStore } from '../store'

export function MetricsChart() {
  const cycle = useSwarmStore(s => s.cycle)
  const totalSavings = useSwarmStore(s => s.totalSavings)

  // Generate data points based on cycle count (simulates historical performance)
  const data = Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    output: Math.floor(40 + Math.random() * 50 + (i * 5)),
    baseline: 50,
  }))

  return (
    <div className="h-full w-full rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-5 glass-panel flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-slate-300">
          <Activity className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-medium">Operations Output</h3>
        </div>
        <div className="flex items-center gap-3">
          {totalSavings > 0 && (
            <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20 font-semibold">
              +${(totalSavings / 1000).toFixed(0)}k saved
            </span>
          )}
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-medium uppercase tracking-wider">
            Live
          </span>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              stroke="#475569"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                fontSize: '12px',
                padding: '8px 12px',
              }}
              labelStyle={{ color: '#94a3b8' }}
              itemStyle={{ color: '#22d3ee' }}
            />
            <Area
              type="monotone"
              dataKey="output"
              stroke="#06b6d4"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorOutput)"
              style={{ filter: 'drop-shadow(0 0 8px rgba(6,182,212,0.3))' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
