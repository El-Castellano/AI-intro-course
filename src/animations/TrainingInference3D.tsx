import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useTheme } from '../i18n/ThemeContext'
import { Viz } from '../components/Viz'
import { inferencePath, scatterTiming, spaceDotColors, spaceDots } from './data'
import type { TrainingInferenceViewProps } from './TrainingInference'

/**
 * I (3D): dots on a coordinate system move from scattered starts to clustered
 * positions as training runs; inference then draws a chosen path between them.
 * Loaded lazily so Three.js is only fetched when the 3D view is shown.
 */
export function TrainingInference3D({
  phase,
  phaseStart,
  phaseText,
  controls,
}: TrainingInferenceViewProps) {
  const { t, lang } = useLang()
  const { theme } = useTheme()
  const mountRef = useRef<HTMLDivElement>(null)
  // Latest animation props, read by the tick loop so a theme rebuild continues
  // the current phase instead of restarting it.
  const phaseRef = useRef(phase)
  const startRef = useRef(phaseStart)
  phaseRef.current = phase
  startRef.current = phaseStart

  useEffect(() => {
    const mountRaw = mountRef.current
    if (!mountRaw) return
    const mount: HTMLDivElement = mountRaw

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(theme === 'dark' ? 0x0e131d : 0xf6f7fb)

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(8.5, 7.5, 10.5)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const orbit = new OrbitControls(camera, renderer.domElement)
    orbit.target.set(0, 1.6, 0)
    orbit.enableDamping = true
    orbit.minDistance = 6
    orbit.maxDistance = 28
    orbit.maxPolarAngle = Math.PI * 0.58

    scene.add(new THREE.AmbientLight(0xffffff, 0.85))
    const sun = new THREE.DirectionalLight(0xffffff, 1.15)
    sun.position.set(6, 12, 8)
    scene.add(sun)

    const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = []

    const axisColor = theme === 'dark' ? 0x94a3b8 : 0x64748b
    const textColor = theme === 'dark' ? '#e8edf7' : '#17202f'

    function makeLabel(text: string): THREE.Sprite {
      const canvas = document.createElement('canvas')
      canvas.width = 64
      canvas.height = 64
      const ctx = canvas.getContext('2d')!
      ctx.clearRect(0, 0, 64, 64)
      ctx.font = '700 42px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = textColor
      ctx.fillText(text, 32, 34)
      const tex = new THREE.CanvasTexture(canvas)
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
      const sprite = new THREE.Sprite(mat)
      sprite.scale.set(0.85, 0.85, 1)
      disposables.push(tex, mat)
      return sprite
    }

    // Floor grid + axes of the coordinate system.
    const gridColor = theme === 'dark' ? 0x334155 : 0xcbd5e1
    const grid = new THREE.GridHelper(12, 12, gridColor, gridColor)
    ;(grid.material as THREE.Material).opacity = 0.4
    ;(grid.material as THREE.Material).transparent = true
    scene.add(grid)
    disposables.push(grid.geometry, grid.material as THREE.Material)

    const axes: { dir: THREE.Vector3; len: number; label: string; at: THREE.Vector3 }[] = [
      { dir: new THREE.Vector3(1, 0, 0), len: 6.2, label: 'X', at: new THREE.Vector3(6.65, 0, 0) },
      { dir: new THREE.Vector3(0, 1, 0), len: 5.4, label: 'Y', at: new THREE.Vector3(0, 5.8, 0) },
      { dir: new THREE.Vector3(0, 0, 1), len: 6.2, label: 'Z', at: new THREE.Vector3(0, 0, 6.65) },
    ]
    axes.forEach((a) => {
      const arrow = new THREE.ArrowHelper(a.dir, new THREE.Vector3(0, 0, 0), a.len, axisColor, 0.45, 0.28)
      scene.add(arrow)
      disposables.push(
        arrow.line.geometry,
        arrow.line.material as THREE.Material,
        arrow.cone.geometry,
        arrow.cone.material as THREE.Material,
      )
      const label = makeLabel(a.label)
      label.position.copy(a.at)
      scene.add(label)
    })

    const originGeo = new THREE.SphereGeometry(0.09, 10, 8)
    const originMat = new THREE.MeshBasicMaterial({ color: axisColor })
    scene.add(new THREE.Mesh(originGeo, originMat))
    disposables.push(originGeo, originMat)

    // Dots: one shared geometry, one material per cluster group.
    const dotGeo = new THREE.SphereGeometry(0.24, 20, 16)
    const dotMats = spaceDotColors.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(hex),
          emissive: new THREE.Color(hex),
          emissiveIntensity: 0.12,
          roughness: 0.35,
          metalness: 0.1,
        }),
    )
    disposables.push(dotGeo, ...dotMats)
    const dotMeshes = spaceDots.map((d) => {
      const mesh = new THREE.Mesh(dotGeo, dotMats[d.group])
      mesh.position.set(...d.start)
      scene.add(mesh)
      return mesh
    })
    const pathSet = new Set(inferencePath)

    // Inference path: one tube segment per hop, revealed along its length.
    const pathColor = theme === 'dark' ? 0xfbbf24 : 0xd97706
    const pathMat = new THREE.MeshBasicMaterial({ color: pathColor })
    const hopGeo = new THREE.CylinderGeometry(0.06, 0.06, 1, 10)
    const markerGeo = new THREE.SphereGeometry(0.17, 16, 12)
    const markerMat = new THREE.MeshBasicMaterial({ color: pathColor })
    disposables.push(pathMat, hopGeo, markerGeo, markerMat)

    const pathPoints = inferencePath.map((id) => {
      const dot = spaceDots.find((d) => d.id === id)!
      return new THREE.Vector3(...dot.end)
    })
    const hopLens = pathPoints.slice(1).map((p, i) => p.distanceTo(pathPoints[i]))
    const totalLen = hopLens.reduce((sum, n) => sum + n, 0)
    let acc = 0
    const hops = pathPoints.slice(1).map((b, i) => {
      const a = pathPoints[i]
      const delta = b.clone().sub(a)
      const len = delta.length()
      const dir = delta.clone().normalize()
      const mesh = new THREE.Mesh(hopGeo, pathMat)
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
      mesh.visible = false
      scene.add(mesh)
      const startFrac = totalLen > 0 ? acc / totalLen : 0
      acc += len
      const endFrac = totalLen > 0 ? acc / totalLen : 1
      return { a, dir, len, startFrac, endFrac, mesh }
    })
    const marker = new THREE.Mesh(markerGeo, markerMat)
    marker.visible = false
    scene.add(marker)

    function pointAt(u: number): THREE.Vector3 {
      const target = u * totalLen
      let before = 0
      for (let i = 0; i < hops.length; i++) {
        const h = hops[i]
        if (target <= before + h.len || i === hops.length - 1) {
          return h.a.clone().addScaledVector(h.dir, Math.min(h.len, Math.max(0, target - before)))
        }
        before += h.len
      }
      return pathPoints[pathPoints.length - 1]?.clone() ?? new THREE.Vector3()
    }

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

    // Pause rendering when off-screen.
    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(mount)

    let raf = 0
    function tick() {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const now = performance.now()
      const ph = phaseRef.current
      const elapsed = Math.max(0, now - startRef.current)

      const n = spaceDots.length
      const stagger = scatterTiming.staggerMs
      const motionMs = Math.max(1, scatterTiming.trainMs - (n - 1) * stagger)
      for (let i = 0; i < n; i++) {
        const d = spaceDots[i]
        let e = 0
        if (ph === 'training') {
          const raw = Math.min(1, Math.max(0, (elapsed - i * stagger) / motionMs))
          e = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2
        } else if (ph !== 'idle') {
          e = 1
        }
        let x = d.start[0] + (d.end[0] - d.start[0]) * e
        let y = d.start[1] + (d.end[1] - d.start[1]) * e
        let z = d.start[2] + (d.end[2] - d.start[2]) * e
        if (ph === 'training' && e > 0 && e < 1) {
          // A small settling wobble that vanishes exactly at start/end.
          const wobble = Math.sin(Math.PI * e) * Math.sin(e * Math.PI * 5 + i * 1.37) * 0.35
          x += wobble
          z -= wobble * 0.6
          y += Math.sin(Math.PI * e) * 0.12
        }
        const mesh = dotMeshes[i]
        mesh.position.set(x, y, z)
        const onPath = pathSet.has(d.id) && (ph === 'inference' || ph === 'done')
        mesh.scale.setScalar(onPath ? 1.35 : 1)
      }

      let u = 0
      if (ph === 'inference') u = Math.min(1, Math.max(0, elapsed / scatterTiming.inferMs))
      else if (ph === 'done') u = 1
      hops.forEach((h) => {
        const span = h.endFrac - h.startFrac
        const p = span > 0 ? Math.min(1, Math.max(0, (u - h.startFrac) / span)) : 1
        h.mesh.visible = p > 0.001
        if (p > 0.001) {
          h.mesh.scale.set(1, h.len * p, 1)
          h.mesh.position.copy(h.a).addScaledVector(h.dir, (h.len * p) / 2)
        }
      })
      if (u > 0.001) {
        marker.visible = true
        marker.position.copy(pointAt(u))
      } else {
        marker.visible = false
      }

      orbit.update()
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      orbit.dispose()
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [theme])

  return (
    <Viz
      title={t(ui.anim.iTitle)}
      caption={t(ui.anim.iCaption)}
      hint={t(ui.anim.iHint)}
      controls={controls}
    >
      <div ref={mountRef} className="canvas3d" role="img" aria-label={t(ui.anim.iTitle)} />
      <p className="viz-note" lang={lang} aria-live="polite">
        {phaseText}
      </p>
    </Viz>
  )
}
