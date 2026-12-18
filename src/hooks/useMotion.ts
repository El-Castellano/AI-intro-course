import { useEffect, useState } from 'react'

/**
 * Tracks `prefers-reduced-motion`. Animations must branch on this:
 * 2D animations advance step-by-step without transitions,
 * 3D animations render a static frame (or fall back to a 2D view).
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  )

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

/**
 * True when 3D should be skipped: reduced motion, very low device memory,
 * or no WebGL. Components should then show their static fallback.
 */
export function useLowPower3D(): boolean {
  const reduced = useReducedMotion()
  const [noWebGL, setNoWebGL] = useState(false)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
      if (!gl) setNoWebGL(true)
    } catch {
      setNoWebGL(true)
    }
  }, [])

  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  const lowMemory = typeof deviceMemory === 'number' && deviceMemory < 4

  return reduced || noWebGL || lowMemory
}
