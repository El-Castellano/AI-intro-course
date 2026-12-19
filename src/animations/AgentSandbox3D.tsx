import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useTheme } from '../i18n/ThemeContext'
import { Viz } from '../components/Viz'
import { inspectionPoints } from './data'
import type { AgentSandboxViewProps } from './AgentSandbox'

/**
 * G (3D): an inspection agent in a hangar environment.
 * Loaded lazily so Three.js is only fetched when the 3D view is actually shown.
 */
export function AgentSandbox3D({ state, done, advance, reset, bubble }: AgentSandboxViewProps) {
  const { t, lang } = useLang()
  const { theme } = useTheme()
  const mountRef = useRef<HTMLDivElement>(null)
  const droneRef = useRef<THREE.Group | null>(null)
  const targetRef = useRef(new THREE.Vector3(0, 0.5, 0))
  const pointMats = useRef<THREE.MeshStandardMaterial[]>([])
  // Latest loop state, read by the theme-dependent scene setup below so a
  // theme toggle rebuilds the scene in the current state instead of resetting it.
  const stateRef = useRef(state)
  stateRef.current = state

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
    inspectionPoints.forEach((p, i) => {
      const geo = new THREE.CylinderGeometry(0.55, 0.55, 0.08, 24)
      const checked = stateRef.current.checked.includes(i)
      const mat = new THREE.MeshStandardMaterial({
        color: checked ? 0x22c55e : 0xe0af68,
        emissive: checked ? 0x0a3d1a : 0x332400,
      })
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

    // Start the drone at the latest inspected point (survives a theme rebuild).
    const lastChecked = stateRef.current.checked[stateRef.current.checked.length - 1]
    const startPoint =
      lastChecked === undefined ? { x: 0, z: 0 } : inspectionPoints[lastChecked]
    targetRef.current.set(startPoint.x, 0.5, startPoint.z)
    drone.position.copy(targetRef.current)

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
