import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useLang } from '../i18n/LangContext'
import { ui } from '../i18n/ui'
import { useLowPower3D } from '../hooks/useMotion'
import { useTheme } from '../i18n/ThemeContext'
import { Viz } from '../components/Viz'
import { districts } from './data'

/**
 * F: meaning-space as a 3D city (conceptual analogy, no math).
 * Low-power / reduced-motion devices get the static 2D district map instead.
 */
export function MeaningCity() {
  const lowPower = useLowPower3D()
  return lowPower ? <MeaningMap2D /> : <MeaningCity3D />
}

/* ---------------- 2D fallback ---------------- */

function MeaningMap2D() {
  const { t, lang } = useLang()
  const [sel, setSel] = useState<number | null>(null)

  return (
    <Viz
      title={t(ui.anim.fTitle)}
      caption={t(ui.anim.fCaption)}
      hint={t(ui.anim.fHint)}
      note={`${t(ui.fallback3d)} · ${t(ui.anim.fDistricts)}`}
    >
      <div className="district-map" lang={lang}>
        {districts.map((d, di) => (
          <div
            key={d.id}
            className="district-zone"
            style={{
              borderColor: d.color,
              opacity: sel === null || sel === di ? 1 : 0.4,
            }}
          >
            <span className="district-name" style={{ color: d.color }}>
              {t(d.name)}
            </span>
            <div className="district-words">
              {d.words.map((w) => (
                <button
                  key={w.en}
                  type="button"
                  className="chip"
                  onClick={() => setSel(di)}
                  aria-pressed={sel === di}
                  style={{ borderColor: d.color }}
                >
                  {t(w)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Viz>
  )
}

/* ---------------- 3D city ---------------- */

function MeaningCity3D() {
  const { t, lang } = useLang()
  const { theme } = useTheme()
  const mountRef = useRef<HTMLDivElement>(null)
  const [picked, setPicked] = useState<{ word: string; district: number } | null>(null)

  useEffect(() => {
    const mountRaw = mountRef.current
    if (!mountRaw) return
    const mount: HTMLDivElement = mountRaw

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(theme === 'dark' ? 0x0e131d : 0xf6f7fb)

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 11, 15)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(0, 1, 0)
    controls.enableDamping = true
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.7
    controls.minDistance = 8
    controls.maxDistance = 30

    scene.add(new THREE.AmbientLight(0xffffff, 0.75))
    const sun = new THREE.DirectionalLight(0xffffff, 1.1)
    sun.position.set(6, 14, 8)
    scene.add(sun)

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({
        color: theme === 'dark' ? 0x1e2739 : 0xdfe3ea,
        roughness: 1,
      }),
    )
    ground.rotation.x = -Math.PI / 2
    scene.add(ground)

    interface Building {
      mesh: THREE.Mesh
      district: number
      word: string
    }
    const buildings: Building[] = []
    const disposables: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = []

    function makeLabel(text: string, color: string): THREE.Sprite {
      const canvas = document.createElement('canvas')
      canvas.width = 256
      canvas.height = 64
      const ctx = canvas.getContext('2d')!
      ctx.clearRect(0, 0, 256, 64)
      ctx.font = '600 34px Vazirmatn, Segoe UI, Tahoma, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = color
      ctx.fillText(text, 128, 32, 244)
      const tex = new THREE.CanvasTexture(canvas)
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
      const sprite = new THREE.Sprite(mat)
      sprite.scale.set(3.4, 0.85, 1)
      disposables.push(tex, mat)
      return sprite
    }

    // Quadrant centres per district
    const centers = [
      new THREE.Vector3(-4.2, 0, -4.2),
      new THREE.Vector3(4.2, 0, -4.2),
      new THREE.Vector3(-4.2, 0, 4.2),
      new THREE.Vector3(4.2, 0, 4.2),
    ]

    districts.forEach((d, di) => {
      const c = centers[di]
      d.words.forEach((w, wi) => {
        const ox = (wi % 2 === 0 ? -1 : 1) * 1.15
        const oz = (wi < 2 ? -1 : 1) * 1.15
        const height = 1.4 + ((di * 4 + wi) % 4) * 0.8
        const geo = new THREE.BoxGeometry(1.4, height, 1.4)
        const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(d.color), roughness: 0.6 })
        const mesh = new THREE.Mesh(geo, mat)
        mesh.position.set(c.x + ox, height / 2, c.z + oz)
        mesh.userData = { district: di, word: w[lang] }
        scene.add(mesh)
        buildings.push({ mesh, district: di, word: w[lang] })
        disposables.push(geo, mat)

        const label = makeLabel(w[lang], theme === 'dark' ? '#e8edf7' : '#17202f')
        label.position.set(c.x + ox, height + 0.6, c.z + oz)
        scene.add(label)
      })

      const dLabel = makeLabel(t(d.name), d.color)
      dLabel.position.set(c.x, 5.4, c.z)
      dLabel.scale.set(4.4, 1.1, 1)
      scene.add(dLabel)
    })

    function highlight(district: number | null) {
      buildings.forEach((b) => {
        const mat = b.mesh.material as THREE.MeshStandardMaterial
        if (district === null) {
          mat.emissive.setHex(0x000000)
          mat.emissiveIntensity = 1
        } else if (b.district === district) {
          mat.emissive.setHex(0xffffff)
          mat.emissiveIntensity = 0.28
        } else {
          mat.emissive.setHex(0x000000)
          mat.emissiveIntensity = 1
        }
      })
    }

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let downAt: { x: number; y: number } | null = null

    function onPointerDown(e: PointerEvent) {
      downAt = { x: e.clientX, y: e.clientY }
    }
    function onPointerUp(e: PointerEvent) {
      if (!downAt) return
      const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y)
      downAt = null
      if (moved > 6) return // it was an orbit drag, not a click
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(buildings.map((b) => b.mesh))
      if (hits.length > 0) {
        const mesh = hits[0].object
        const di = mesh.userData.district as number
        highlight(di)
        setPicked({ word: mesh.userData.word as string, district: di })
      }
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointerup', onPointerUp)

    // Resize handling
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

    // Pause rendering when off-screen
    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(mount)

    let raf = 0
    function tick() {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      controls.update()
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      controls.dispose()
      disposables.forEach((d) => d.dispose())
      ground.geometry.dispose()
      ;(ground.material as THREE.Material).dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
    // Rebuild when language or theme changes (labels/background are baked in).
  }, [lang, theme, t])

  const pickedDistrict = picked ? districts[picked.district] : null

  return (
    <Viz
      title={t(ui.anim.fTitle)}
      caption={t(ui.anim.fCaption)}
      hint={t(ui.anim.fHint)}
      note={t(ui.anim.fDistricts)}
    >
      <div ref={mountRef} className="canvas3d" role="img" aria-label={t(ui.anim.fTitle)} />
      <p className="viz-note" lang={lang} aria-live="polite">
        {picked && pickedDistrict ? (
          <>
            <strong>{picked.word}</strong> → {t(ui.anim.fHint)}{' '}
            {pickedDistrict.words.map((w) => t(w)).join(lang === 'fa' ? '، ' : ', ')}
          </>
        ) : (
          t(ui.anim.fHint)
        )}
      </p>
    </Viz>
  )
}
