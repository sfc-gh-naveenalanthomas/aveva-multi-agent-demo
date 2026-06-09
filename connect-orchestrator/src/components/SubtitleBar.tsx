import { motion, AnimatePresence } from 'framer-motion'
import { useSwarmStore } from '../store'
import type { SubtitlePhase } from '../data/subtitles'

// Bold, high-contrast colored backgrounds for stage/booth TV visibility
const PHASE_STYLES: Record<SubtitlePhase, { barBg: string; badgeBg: string; badgeText: string; textColor: string; glow: string; dot: string }> = {
  IDLE: { barBg: 'bg-slate-900/95', badgeBg: 'bg-slate-600', badgeText: 'text-white', textColor: 'text-slate-200', glow: 'shadow-[0_0_30px_rgba(100,116,139,0.3)]', dot: 'bg-slate-400' },
  SCANNING: { barBg: 'bg-blue-950/95', badgeBg: 'bg-blue-600', badgeText: 'text-white', textColor: 'text-blue-100', glow: 'shadow-[0_0_40px_rgba(59,130,246,0.4)]', dot: 'bg-blue-400' },
  ANALYZING: { barBg: 'bg-cyan-950/95', badgeBg: 'bg-cyan-600', badgeText: 'text-white', textColor: 'text-cyan-100', glow: 'shadow-[0_0_40px_rgba(34,211,238,0.35)]', dot: 'bg-cyan-400' },
  RECOMMENDING: { barBg: 'bg-emerald-950/95', badgeBg: 'bg-emerald-600', badgeText: 'text-white', textColor: 'text-emerald-100', glow: 'shadow-[0_0_40px_rgba(52,211,153,0.35)]', dot: 'bg-emerald-400' },
  'AWAITING APPROVAL': { barBg: 'bg-yellow-950/95', badgeBg: 'bg-yellow-500', badgeText: 'text-yellow-950', textColor: 'text-yellow-100', glow: 'shadow-[0_0_50px_rgba(234,179,8,0.4)]', dot: 'bg-yellow-400' },
  EXECUTING: { barBg: 'bg-violet-950/95', badgeBg: 'bg-violet-600', badgeText: 'text-white', textColor: 'text-violet-100', glow: 'shadow-[0_0_40px_rgba(139,92,246,0.35)]', dot: 'bg-violet-400' },
  COMPLETE: { barBg: 'bg-emerald-950/95', badgeBg: 'bg-emerald-500', badgeText: 'text-emerald-950', textColor: 'text-emerald-100', glow: 'shadow-[0_0_40px_rgba(52,211,153,0.4)]', dot: 'bg-emerald-400' },
}

export function SubtitleBar() {
  const subtitle = useSwarmStore(s => s.subtitle)
  const subtitlePhase = useSwarmStore(s => s.subtitlePhase)
  const presentationMode = useSwarmStore(s => s.presentationMode)

  // Only show when presentation/stage mode is active
  if (!presentationMode || !subtitle) return null

  const phase = (subtitlePhase || 'IDLE') as SubtitlePhase
  const styles = PHASE_STYLES[phase] || PHASE_STYLES.IDLE

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] pointer-events-none">
      <div className="mx-auto max-w-6xl px-4 pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={subtitle}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`${styles.barBg} backdrop-blur-2xl border-2 border-white/[0.15] rounded-2xl px-7 py-5 ${styles.glow}`}
          >
            <div className="flex items-center gap-5">
              {/* Phase badge — solid color, highly visible */}
              <div className={`flex-shrink-0 px-4 py-1.5 rounded-lg ${styles.badgeBg} ${styles.badgeText} text-xs font-black uppercase tracking-wider`}>
                {phase}
              </div>

              {/* Animated pulse dot */}
              <div className="flex-shrink-0">
                <motion.div
                  animate={{ scale: [1, 1.4, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className={`w-3 h-3 rounded-full ${styles.dot}`}
                />
              </div>

              {/* Subtitle text — large and bold for booth TV */}
              <p className={`text-lg font-semibold leading-relaxed ${styles.textColor}`}>
                {subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
