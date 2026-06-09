import { useEffect, useRef } from 'react'
import { useSwarmStore } from '../store'
import { useSound } from './useSound'

// This hook listens to store changes and plays sounds on key events
export function useSoundEffects() {
  const { play } = useSound()
  const activeAgent = useSwarmStore(s => s.activeAgent)
  const insights = useSwarmStore(s => s.insights)
  const pendingActions = useSwarmStore(s => s.pendingActions)

  const prevInsightCount = useRef(insights.length)
  const prevPendingCount = useRef(pendingActions.length)
  const prevActiveAgent = useRef(activeAgent)

  useEffect(() => {
    // Agent starts working — tick
    if (activeAgent && activeAgent !== prevActiveAgent.current) {
      play('tick')
    }
    prevActiveAgent.current = activeAgent
  }, [activeAgent, play])

  useEffect(() => {
    // New insight — ping or alert
    if (insights.length > prevInsightCount.current) {
      const latest = insights[insights.length - 1]
      if (latest.costImpact && latest.costImpact.savings > 30000) {
        play('alert')
      } else {
        play('ping')
      }
    }
    prevInsightCount.current = insights.length
  }, [insights, play])

  useEffect(() => {
    // Action approved (pending decreased)
    if (pendingActions.length < prevPendingCount.current && prevPendingCount.current > 0) {
      play('approve')
    }
    prevPendingCount.current = pendingActions.length
  }, [pendingActions, play])
}
