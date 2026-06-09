import { motion, AnimatePresence } from 'framer-motion'
import { useSwarmStore } from '../store'

// Narration map — explains what each agent activity means to the audience
const NARRATIONS: Record<string, string> = {
  fleet: 'Fleet Agent is querying real-time telemetry from 10 mining haul trucks via AVEVA PI...',
  field: 'Field Operator Agent is analyzing pump health data and checking maintenance history...',
  knowledge: 'Knowledge Search is querying OEM technical documents and incident reports...',
  predictive: 'Predictive Agent is running bearing degradation forecasts using Cortex ML...',
  energy: 'Energy Optimizer is checking ERCOT electricity prices for cost-shift opportunities...',
  cost: 'Cost & SLA Agent is evaluating delivery compliance and penalty risk exposure...',
}

export function PresentationNarrator() {
  const presentationMode = useSwarmStore(s => s.presentationMode)
  const activeAgent = useSwarmStore(s => s.activeAgent)
  const insights = useSwarmStore(s => s.insights)
  const cycle = useSwarmStore(s => s.cycle)

  if (!presentationMode) return null

  const narrationText = activeAgent
    ? NARRATIONS[activeAgent] || `Agent ${activeAgent} is processing...`
    : insights.length > 0
    ? `Cycle ${cycle} complete — ${insights.length} insights generated. Total value identified: $${useSwarmStore.getState().totalSavings.toLocaleString()}`
    : `Orchestration cycle ${cycle} — agents scanning all connected systems...`

  return (
    <AnimatePresence>
      <motion.div
        key={narrationText}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-0 left-0 right-0 z-[100] pointer-events-none"
      >
        <div className="mx-auto max-w-4xl px-8 pb-6">
          <div className="bg-black/80 backdrop-blur-xl border border-white/[0.1] rounded-xl px-6 py-3 shadow-[0_0_40px_rgba(59,130,246,0.1)]">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse flex-shrink-0" />
              <p className="text-sm text-slate-300 font-medium">
                {narrationText}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
