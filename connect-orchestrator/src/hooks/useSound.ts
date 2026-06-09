import { useCallback, useRef } from 'react'

// Minimal Web Audio API sound engine — no external files needed
// All sounds are synthesized in real-time

let audioCtx: AudioContext | null = null

function getAudioCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  return audioCtx
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08) {
  const ctx = getAudioCtx()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, ctx.currentTime)
  gain.gain.setValueAtTime(volume, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + duration)
}

export type SoundType = 'ping' | 'alert' | 'approve' | 'tick'

const SOUNDS: Record<SoundType, () => void> = {
  // Short blip — new insight arrived
  ping: () => {
    playTone(880, 0.15, 'sine', 0.06)
    setTimeout(() => playTone(1320, 0.1, 'sine', 0.04), 80)
  },

  // Two-tone descending — critical alert
  alert: () => {
    playTone(660, 0.2, 'triangle', 0.1)
    setTimeout(() => playTone(440, 0.3, 'triangle', 0.08), 150)
  },

  // Rising major chord — action approved
  approve: () => {
    playTone(523, 0.15, 'sine', 0.05)
    setTimeout(() => playTone(659, 0.15, 'sine', 0.05), 100)
    setTimeout(() => playTone(784, 0.2, 'sine', 0.04), 200)
  },

  // Soft click — agent starts
  tick: () => {
    playTone(1200, 0.04, 'square', 0.03)
  },
}

export function useSound() {
  const mutedRef = useRef(false)

  const play = useCallback((sound: SoundType) => {
    if (mutedRef.current) return
    try {
      SOUNDS[sound]()
    } catch {
      // AudioContext may not be allowed until user interaction
    }
  }, [])

  const setMuted = useCallback((muted: boolean) => {
    mutedRef.current = muted
    if (typeof window !== 'undefined') {
      localStorage.setItem('sound-muted', muted ? '1' : '0')
    }
  }, [])

  const isMuted = useCallback(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sound-muted') === '1'
    }
    return false
  }, [])

  // Initialize from localStorage
  mutedRef.current = typeof window !== 'undefined' && localStorage.getItem('sound-muted') === '1'

  return { play, setMuted, isMuted }
}
