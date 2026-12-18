import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useLowPower3D } from '../hooks/useMotion'
import { useTheme } from '../i18n/ThemeContext'
import { Viz } from '../components/Viz'
import { inspectionPoints } from './data'

/**
 * G: an inspection agent in a hangar environment (aerospace case study).
 * Observe → think → act, one click per stage; points light up when inspected.
 * Low-power devices get the static top-down 2D floor plan.
 */
export function AgentSandbox() {
  const lowPower = useLowPower3D()
  return lowPower ? <AgentSandbox2D /> : <AgentSandbox3D />
}

interface LoopState {
  checked: number[]
  stage: 0 | 1
  feedback: string | null
}

const START: LoopState = { checked: [], stage: 0, feedback: null }

function useLoopLogic() {
  const { t } = useLang()
  const [state, setState] = useState<LoopState>(START)
  const done = state.checked.length === inspectionPoints.length
  const nextIdx = inspectionPoints.findIndex((_, i) => !state.checked.includes(i))

  function advance() {
    if (done) return
    if (state.stage === 0) {
      setState((s) => ({ ...s, stage: 1, feedback: null }))
    } else {
      setState((s) => ({
        checked: [...s.checked, nextIdx],
        stage: 0,
        feedback: `${t(ui.anim.gFeedback)}: ${inspectionPoints[nextIdx].id} ✓`,
      }))
    }
  }

  function reset() {
    setState(START)
  }

  // Bubble text for the current stage
  let bubble = t(ui.anim.gGoal)
  if (state.stage === 1 && nextIdx >= 0) {
    bubble = `${t(ui.anim.gThought)} → ${inspectionPoints[nextIdx].id}`
  } else if (state.feedback) {
    bubble = state.feedback
  } else if (done) {
    bubble = t(ui.anim.gDone)
  }

  return { state, done, nextIdx, advance, reset, bubble }
}

/* ---------------- 2D fallback ---------------- */

function svgX(x: number) {
  return 40 + (x + 4) * 45
}
function svgZ(z: number) {
  return 30 + (z + 3) * 45
}

function AgentSandbox2D() {
  const { t, lang } = useLang()
  const { state, done, advance, reset, bubble } = useLoopLogic()
  const lastChecked = state.checked[state.checked.length - 1]
  const drone =
    lastChecked === undefined
      ? { x: 0, z: 0 }
      : inspectionPoints[lastChecked]

  return (
    <Viz
      title={t(ui.anim.gTitle)}
      caption={t(ui.anim.gCaption)}
      note={`${t(ui.fallback3d)} · ${t(ui.anim.gGoal)}`}
      controls={
        <>
          <button type="button" className="btn" onClick={advance} disabled={done}>
            {t(ui.anim.gStep)}
          </button>
          <button type="button" className="btn ghost" onClick={reset}>
            {t(ui.anim.gReset)}
          </button>
        </>
      }
    >
      <svg viewBox="0 0 440 300" role="img" aria-label={t(ui.anim.gTitle)}>
        <rect x="20" y="15" width="400" height="270" rx="10" fill="var(--surface-2)" stroke="var(--border)" />
        {inspectionPoints.map((p, i) => {
          const checked = state.checked.includes(i)
          return (
            <g key={p.id}>
              <circle
                cx={svgX(p.x)}
                cy={svgZ(p.z)}
                r="16"
                fill={checked ? 'var(--success)' : 'var(--warn-soft)'}
                stroke={checked ? 'var(--success)' : 'var(--warn-border)'}
                strokeWidth="3"
              />
              <text
                x={svgX(p.x)}
                y={svgZ(p.z) + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill={checked ? '#fff' : 'var(--warn-border)'}
              >
                {p.id}
              </text>
            </g>
          )
        })}
        <g
          className={state.stage === 1 ? 'drone thinking' : 'drone'}
          style={{ transform: `translate(${svgX(drone.x)}px, ${svgZ(drone.z)}px)` }}
        >
          <rect x="-14" y="-8" width="28" height="16" rx="5" fill="var(--accent)" />
          <circle cx="-14" cy="-8" r="5" fill="var(--muted)" />
          <circle cx="14" cy="-8" r="5" fill="var(--muted)" />
          <circle cx="-14" cy="8" r="5" fill="var(--muted)" />
          <circle cx="14" cy="8" r="5" fill="var(--muted)" />
        </g>
      </svg>

      <p className="viz-note" lang={lang} aria-live="polite">
        {bubble}
      </p>
    </Viz>
  )
}

/* ---------------- 3D sandbox ---------------- */

function AgentSandbox3D() {
  const { t, lang } = useLang()
  const { theme } = useTheme()
  const { state, done, advance, reset, bubble } = useLoopLogic()
  const mountRef = useRef<HTMLDivElement>(null)
  const droneRef = useRef<THREE.Group | null>(null)
  const targetRef = useRef(new THREE.Vector3(0, 0.5, 0))
  const pointMats = useRef<THREE.MeshStandardMaterial[]>([])

  // Scene setup (theme-dependent colours → rebuild on theme change)
  useEffect(() => {
    const mountRaw = mountRef.current
    if (!mountRaw) return
    const mount: HTMLDivElement = mountRaw

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(theme === 'dark' ? 0x0e131d : 0xf6f7fb)

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 9, 11)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(0, 0, 0)
    controls.enableDamping = true
    controls.minDistance = 6
    controls.maxDistance = 26

    scene.add(new THREE.AmbientLight(0xffffff, 0.8))
    const sun = new THREE.DirectionalLight(0xffffff, 1.0)
    sun.position.set(5, 12, 7)
    scene.add(sun)

    const floorColor = theme === 'dark' ? 0x1e2739 : 0xdfe3ea
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 14),
      new THREE.MeshStandardMaterial({ color: floorColor, roughness: 1 }),
    )
    floor.rotation.x = -Math.PI / 2
    scene.add(floor)

    const grid = new THREE.GridHelper(18, 18, 0x8892a8, 0x8892a8)
    grid.position.y = 0.01
    ;(grid.material as THREE.Material).opacity = 0.35
    ;(grid.material as THREE.Material).transparent = true
    scene.add(grid)

    // Inspection points (flat discs)
    const geoms: THREE.BufferGeometry[] = []
    const mats: THREE.Material[] = []
    pointMats.current = []
    inspectionPoints.forEach((p) => {
      const geo = new THREE.CylinderGeometry(0.55, 0.55, 0.08, 24)
      const mat = new THREE.MeshStandardMaterial({ color: 0xe0af68, emissive: 0x332400 })
      const disc = new THREE.Mesh(geo, mat)
      disc.position.set(p.x, 0.04, p.z)
      scene.add(disc)
      geoms.push(geo)
      mats.push(mat)
      pointMats.current.push(mat)
    })

    // Drone: body + four rotors
    const drone = new THREE.Group()
    const bodyGeo = new THREE.BoxGeometry(0.9, 0.22, 0.9)
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2563eb })
    const body = new THREE.Mesh(bodyGeo, bodyMat)
    drone.add(body)
    const rotorGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.05, 16)
    const rotorMat = new THREE.MeshStandardMaterial({ color: 0x9aa4bb })
    const arms: THREE.Vector3[] = [
      new THREE.Vector3(0.55, 0.1, 0.55),
      new THREE.Vector3(-0.55, 0.1, 0.55),
      new THREE.Vector3(0.55, 0.1, -0.55),
      new THREE.Vector3(-0.55, 0.1, -0.55),
    ]
    arms.forEach((a) => {
      const rotor = new THREE.Mesh(rotorGeo, rotorMat)
      rotor.position.copy(a)
      drone.add(rotor)
    })
    drone.position.set(0, 0.5, 0)
    scene.add(drone)
    droneRef.current = drone
    geoms.push(bodyGeo, rotorGeo)
    mats.push(bodyMat, rotorMat)

    function resize() {
      const w = mount.clientWidth
      const h = Math.max(300, Math.min(w * 0.62, 420))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(mount)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    function tick() {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      // Fly toward the current target (snap when reduced motion).
      const d = drone.position.distanceTo(targetRef.current)
      if (reduced || d < 0.05) {
        drone.position.copy(targetRef.current)
      } else {
        drone.position.lerp(targetRef.current, 0.06)
      }
      drone.lookAt(targetRef.current.x, drone.position.y, targetRef.current.z)
      controls.update()
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      controls.dispose()
      droneRef.current = null
      pointMats.current = []
      geoms.forEach((g) => g.dispose())
      mats.forEach((m) => m.dispose())
      floor.geometry.dispose()
      ;(floor.material as THREE.Material).dispose()
      grid.geometry.dispose()
      ;(grid.material as THREE.Material).dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [theme])

  // Sync state → scene
  useEffect(() => {
    const last = state.checked[state.checked.length - 1]
    const p = last === undefined ? { x: 0, z: 0 } : inspectionPoints[last]
    targetRef.current.set(p.x, 0.5, p.z)
    pointMats.current.forEach((mat, i) => {
      const checked = state.checked.includes(i)
      mat.color.setHex(checked ? 0x22c55e : 0xe0af68)
      mat.emissive.setHex(checked ? 0x0a3d1a : 0x332400)
    })
  }, [state])

  return (
    <Viz
      title={t(ui.anim.gTitle)}
      caption={t(ui.anim.gCaption)}
      controls={
        <>
          <button type="button" className="btn" onClick={advance} disabled={done}>
            {t(ui.anim.gStep)}
          </button>
          <button type="button" className="btn ghost" onClick={reset}>
            {t(ui.anim.gReset)}
          </button>
        </>
      }
    >
      <div ref={mountRef} className="canvas3d" role="img" aria-label={t(ui.anim.gTitle)} />
      <p className="viz-note" lang={lang} aria-live="polite">
        {bubble}
      </p>
    </Viz>
  )
}
