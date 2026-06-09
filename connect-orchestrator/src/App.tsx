import { useEffect, useState } from 'react'
import { useSwarmStore } from './store'
import { useSoundEffects } from './hooks/useSoundEffects'
import { Header } from './components/Header'
import { SwarmVisualizer } from './components/SwarmVisualizer'
import { MetricsChart } from './components/MetricsChart'
import { ApprovalCard } from './components/ApprovalCard'
import { InsightPanel } from './components/InsightPanel'
import { SavingsHero } from './components/SavingsHero'
import { LiveDataStream } from './components/LiveDataStream'
import { TelemetryHUD } from './components/TelemetryHUD'
import { AgentResponseFeed } from './components/AgentResponseFeed'
import { ChatBubble } from './components/ChatBubble'
import { CommandPalette } from './components/CommandPalette'
import { NeuralBackground } from './components/NeuralBackground'
import { BootSequence } from './components/BootSequence'
import { CriticalAlert } from './components/CriticalAlert'
import { SubtitleBar } from './components/SubtitleBar'
import { SettingsModal } from './components/SettingsModal'

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const handleMessage = useSwarmStore(s => s.handleMessage)
  const setConnected = useSwarmStore(s => s.setConnected)

  // Sound effects — reacts to store changes
  useSoundEffects()

  // WebSocket connection with SSE fallback → pipes directly to Zustand store
  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const wsUrl = `${protocol}//${window.location.host}/ws`
    let ws: WebSocket | null = null
    let eventSource: EventSource | null = null
    let reconnectTimer: ReturnType<typeof setTimeout>
    let useSSE = false

    function connectWS() {
      ws = new WebSocket(wsUrl)

      ws.onopen = () => setConnected(true)

      ws.onerror = () => {
        // WebSocket failed (e.g., App Runner 403), fall back to SSE
        ws?.close()
        ws = null
        if (!useSSE) {
          useSSE = true
          connectSSE()
        }
      }

      ws.onclose = () => {
        if (!useSSE) {
          setConnected(false)
          reconnectTimer = setTimeout(connectWS, 3000)
        }
      }

      ws.onmessage = (e) => {
        try { handleMessage(JSON.parse(e.data)) } catch {}
      }
    }

    function connectSSE() {
      eventSource = new EventSource('/api/events')
      eventSource.onopen = () => setConnected(true)
      eventSource.onmessage = (e) => {
        try { handleMessage(JSON.parse(e.data)) } catch {}
      }
      eventSource.onerror = () => {
        setConnected(false)
        eventSource?.close()
        reconnectTimer = setTimeout(connectSSE, 5000)
      }
    }

    connectWS()
    return () => {
      ws?.close()
      eventSource?.close()
      clearTimeout(reconnectTimer)
    }
  }, [handleMessage, setConnected])

  // Config change handler for settings modal
  const handleConfigChange = async (updates: any) => {
    await fetch('/api/orchestrator/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    })
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-[#06080F] overflow-hidden relative">
      <BootSequence />
      <CriticalAlert />
      <NeuralBackground />
      <Header onSettingsClick={() => setSettingsOpen(true)} />

      {/* 3-Pillar Command Center Layout */}
      <main className="flex-1 grid grid-cols-12 gap-3 p-4 min-h-0 relative z-10">

        {/* Left Pillar: The Brain (3 cols) */}
        <div className="col-span-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl overflow-hidden glass-panel relative min-h-0 flex flex-col">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500/60 via-cyan-400/30 to-transparent" />
          <SwarmVisualizer />
        </div>

        {/* Center Pillar: The Output (6 cols) */}
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          {/* Savings KPIs */}
          <div className="flex-shrink-0">
            <SavingsHero />
          </div>

          {/* Chart + Live Stream side by side */}
          <div className="grid grid-cols-5 gap-3 flex-shrink-0 h-[180px]">
            <div className="col-span-3">
              <MetricsChart />
            </div>
            <div className="col-span-2">
              <LiveDataStream />
            </div>
          </div>

          {/* Insight Panel — fills remaining */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <InsightPanel />
          </div>
        </div>

        {/* Right Pillar: Context panels (3 cols) */}
        <div className="col-span-3 flex flex-col gap-3 min-h-0">
          {/* Telemetry dials */}
          <div className="flex-shrink-0">
            <TelemetryHUD />
          </div>

          {/* Human-in-the-loop */}
          <div className="flex-shrink-0">
            <ApprovalCard />
          </div>

          {/* Agent Response Feed — expandable to fullscreen */}
          <div className="flex-1 min-h-0">
            <AgentResponseFeed />
          </div>
        </div>

      </main>

      {/* Overlays */}
      <ChatBubble />
      <CommandPalette />
      <SubtitleBar />
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        config={{ intervalMs: 30000, enabled: true, autoApprove: 'none', enabledAgents: ['fleet', 'field', 'knowledge', 'predictive', 'energy', 'cost'] }}
        onConfigChange={handleConfigChange}
      />
    </div>
  )
}

export default App
