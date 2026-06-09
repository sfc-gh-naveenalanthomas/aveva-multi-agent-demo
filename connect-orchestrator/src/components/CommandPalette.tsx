import { useState, useEffect, useRef } from 'react'
import { Command } from 'cmdk'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Zap, Play, Pause, CheckCircle, Brain, Send } from 'lucide-react'
import { useSwarmStore } from '../store'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState<'commands' | 'agent'>('commands')
  const [agentResponse, setAgentResponse] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const approveAction = useSwarmStore(s => s.approveAction)
  const pendingActions = useSwarmStore(s => s.pendingActions)

  // Cmd+K toggle
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(prev => !prev)
        setMode('commands')
        setQuery('')
        setAgentResponse('')
      }
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  const askAgent = async (question: string) => {
    setMode('agent')
    setIsStreaming(true)
    setAgentResponse('')
    setQuery('')

    try {
      const res = await fetch('/api/agent/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
      })

      if (!res.ok) {
        setAgentResponse('Error: Agent unavailable.')
        setIsStreaming(false)
        return
      }

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      let full = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value, { stream: true })
          const lines = chunk.split('\n')
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6))
                if (data.text) {
                  full += data.text
                  setAgentResponse(full)
                }
              } catch {}
            }
          }
        }
      }

      if (!full) setAgentResponse('No response received.')
    } catch {
      setAgentResponse('Connection error.')
    } finally {
      setIsStreaming(false)
    }
  }

  const handleSubmit = () => {
    const q = query.trim()
    if (!q) return
    askAgent(q)
  }

  const triggerCycle = async () => {
    await fetch('/api/orchestrator/trigger', { method: 'POST' })
    setOpen(false)
  }

  const approveAll = () => {
    pendingActions.forEach(a => approveAction(a.id))
    setOpen(false)
  }

  const pauseOrchestrator = async () => {
    await fetch('/api/orchestrator/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: false }),
    })
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[100] w-[560px] max-w-[90vw]"
          >
            <div className="rounded-2xl border border-white/[0.12] bg-[#0d1117]/95 backdrop-blur-xl shadow-2xl shadow-blue-500/5 overflow-hidden">
              {/* Glow accent */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

              {mode === 'commands' ? (
                <Command className="w-full" shouldFilter={true}>
                  {/* Search Input */}
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]">
                    <Search className="w-4 h-4 text-slate-500 flex-shrink-0" />
                    <Command.Input
                      ref={inputRef}
                      value={query}
                      onValueChange={setQuery}
                      placeholder="Type a command or ask the AI swarm..."
                      className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && query.trim() && !query.startsWith('/')) {
                          e.preventDefault()
                          askAgent(query.trim())
                        }
                      }}
                    />
                    <kbd className="text-[10px] text-slate-600 bg-white/[0.05] border border-white/[0.08] px-1.5 py-0.5 rounded font-mono">
                      ESC
                    </kbd>
                  </div>

                  {/* Commands */}
                  <Command.List className="p-2 max-h-[300px] overflow-y-auto">
                    <Command.Empty className="text-sm text-slate-500 text-center py-6">
                      Press Enter to ask the AI swarm...
                    </Command.Empty>

                    <Command.Group heading="Quick Actions" className="text-[10px] uppercase tracking-wider text-slate-600 px-2 py-1.5 font-semibold">
                      <Command.Item
                        value="trigger cycle run now"
                        onSelect={triggerCycle}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 cursor-pointer data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-white transition-colors"
                      >
                        <Play className="w-4 h-4 text-emerald-400" />
                        <span>Trigger Orchestration Cycle</span>
                        <span className="ml-auto text-[10px] text-slate-600">Run now</span>
                      </Command.Item>

                      <Command.Item
                        value="approve all pending actions"
                        onSelect={approveAll}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 cursor-pointer data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-white transition-colors"
                      >
                        <CheckCircle className="w-4 h-4 text-yellow-400" />
                        <span>Approve All Pending Actions</span>
                        <span className="ml-auto text-[10px] text-slate-600">{pendingActions.length} pending</span>
                      </Command.Item>

                      <Command.Item
                        value="pause orchestrator stop"
                        onSelect={pauseOrchestrator}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 cursor-pointer data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-white transition-colors"
                      >
                        <Pause className="w-4 h-4 text-orange-400" />
                        <span>Pause Orchestrator</span>
                        <span className="ml-auto text-[10px] text-slate-600">Stop cycling</span>
                      </Command.Item>
                    </Command.Group>

                    <Command.Separator className="h-px bg-white/[0.04] my-1" />

                    <Command.Group heading="Ask AI Swarm" className="text-[10px] uppercase tracking-wider text-slate-600 px-2 py-1.5 font-semibold">
                      <Command.Item
                        value="which pumps are at risk of failure"
                        onSelect={() => askAgent("Which pumps are at risk of failure this week?")}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 cursor-pointer data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-white transition-colors"
                      >
                        <Brain className="w-4 h-4 text-blue-400" />
                        <span>Which pumps are at risk of failure?</span>
                      </Command.Item>

                      <Command.Item
                        value="what is our SLA compliance status contracts"
                        onSelect={() => askAgent("What is our current SLA compliance status across all contracts?")}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 cursor-pointer data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-white transition-colors"
                      >
                        <Brain className="w-4 h-4 text-blue-400" />
                        <span>What is our SLA compliance status?</span>
                      </Command.Item>

                      <Command.Item
                        value="energy cost savings optimization off-peak"
                        onSelect={() => askAgent("How much would we save shifting pumps to off-peak electricity hours?")}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 cursor-pointer data-[selected=true]:bg-white/[0.06] data-[selected=true]:text-white transition-colors"
                      >
                        <Brain className="w-4 h-4 text-blue-400" />
                        <span>How much can we save on energy costs?</span>
                      </Command.Item>
                    </Command.Group>
                  </Command.List>
                </Command>
              ) : (
                /* Agent Response Mode */
                <div className="flex flex-col">
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06]">
                    <Zap className="w-4 h-4 text-blue-400 flex-shrink-0" />
                    <span className="text-sm text-slate-300 font-medium">AI Swarm Response</span>
                    {isStreaming && (
                      <span className="ml-auto flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                        <span className="text-[10px] text-blue-400">Thinking...</span>
                      </span>
                    )}
                  </div>

                  <div className="p-4 max-h-[350px] overflow-y-auto">
                    <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-mono">
                      {agentResponse || (isStreaming ? '' : 'Waiting...')}
                      {isStreaming && <span className="inline-block w-1.5 h-4 bg-blue-400 ml-0.5 animate-pulse" />}
                    </p>
                  </div>

                  <div className="px-4 py-3 border-t border-white/[0.06] flex items-center gap-2">
                    <input
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') handleSubmit() }}
                      placeholder="Ask a follow-up..."
                      disabled={isStreaming}
                      className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 outline-none focus:border-blue-500/40"
                    />
                    <button
                      onClick={handleSubmit}
                      disabled={isStreaming || !query.trim()}
                      className="p-2 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-400 hover:bg-blue-500/30 disabled:opacity-30 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => { setMode('commands'); setAgentResponse('') }}
                      className="text-[10px] text-slate-500 hover:text-slate-300 px-2 py-1"
                    >
                      Back
                    </button>
                  </div>
                </div>
              )}

              {/* Footer hint */}
              {mode === 'commands' && (
                <div className="px-4 py-2 border-t border-white/[0.04] flex items-center gap-4 text-[10px] text-slate-600">
                  <span>↑↓ Navigate</span>
                  <span>↵ Select</span>
                  <span>Type freely to ask AI</span>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
