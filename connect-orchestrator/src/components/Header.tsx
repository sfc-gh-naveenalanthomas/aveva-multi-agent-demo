import { useSwarmStore } from '../store'
import { useState } from 'react'
import { useSound } from '../hooks/useSound'

export function Header({ onSettingsClick }: { onSettingsClick: () => void }) {
  const connected = useSwarmStore(s => s.connected)
  const cycle = useSwarmStore(s => s.cycle)
  const totalSavings = useSwarmStore(s => s.totalSavings)
  const presentationMode = useSwarmStore(s => s.presentationMode)
  const togglePresentationMode = useSwarmStore(s => s.togglePresentationMode)
  const { setMuted, isMuted } = useSound()
  const [muted, setMutedState] = useState(isMuted())

  const resetDemo = async () => {
    await fetch('/api/orchestrator/reset', { method: 'POST' })
    window.location.reload()
  }

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-white/[0.05] bg-white/[0.02] backdrop-blur-md flex-shrink-0 relative z-10">
      {/* Left: Brand */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <img src="/connect-logo.svg" alt="Connect" className="w-9 h-9 rounded-md object-contain flex-shrink-0" />
        <div className="flex flex-col">
          <h1 className="text-xl font-semibold tracking-wide text-slate-100 whitespace-nowrap leading-tight">
            Glencore<span className="font-light text-blue-400">OpIntel</span>
          </h1>
          <span className="text-xs uppercase tracking-[0.15em] text-slate-500 font-medium flex items-center gap-1">
            Powered by
            <img src="/snowflake-logo.svg" alt="Snowflake" className="w-3.5 h-3.5 inline-block" />
            <span className="text-[#29B5E8] font-semibold">Snowflake Cortex Agents</span>
          </span>
        </div>
      </div>

      {/* Center: Snowflake branding badge — prominent for stage */}
      <div className="flex items-center gap-3 px-5 py-2 rounded-xl bg-[#29B5E8]/[0.08] border border-[#29B5E8]/25">
        <img src="/snowflake-logo.svg" alt="Snowflake" className="w-6 h-6" />
        <div className="flex flex-col">
          <span className="text-sm font-bold text-[#29B5E8]">Snowflake Cortex</span>
          <span className="text-[10px] text-[#29B5E8]/60 font-medium">KCC — Copper & Cobalt Operations</span>
        </div>
      </div>

      {/* Right: Status indicators */}
      <div className="flex items-center gap-5 text-sm text-slate-400">
        {connected && (
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-300">Live Swarm Active</span>
          </div>
        )}
        {cycle > 0 && (
          <>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-xs">Cycle <span className="text-slate-100 font-bold">{cycle}</span></span>
          </>
        )}
        {totalSavings > 0 && (
          <>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-xs text-emerald-400 font-bold">${totalSavings.toLocaleString()} saved</span>
          </>
        )}
        <div className="h-4 w-px bg-white/10" />
        <button
          onClick={() => { const next = !muted; setMuted(next); setMutedState(next) }}
          className="text-xs hover:text-white transition-colors"
          title={muted ? 'Unmute sounds' : 'Mute sounds'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
        <button
          onClick={togglePresentationMode}
          className={`text-xs px-2.5 py-1 rounded-md border transition-all ${
            presentationMode
              ? 'bg-blue-500/20 border-blue-500/40 text-blue-300 font-bold'
              : 'border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          Stage
        </button>
        <button
          onClick={resetDemo}
          className="text-xs px-2.5 py-1 rounded-md border border-red-500/20 text-red-400/70 hover:text-red-300 hover:border-red-500/40 hover:bg-red-500/10 transition-all"
        >
          Reset
        </button>
        <button onClick={onSettingsClick} className="text-xs hover:text-white transition-colors">Settings</button>
      </div>
    </header>
  )
}
