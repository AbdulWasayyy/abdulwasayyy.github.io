import { useEffect, useRef } from 'react'

/**
 * Hero background: points that drift into loose clusters, like an embedding
 * space. A "query" point (your pointer, or a slow orbit when idle) draws lines
 * to its nearest neighbours — the core move of vector retrieval.
 *
 * Purely decorative (aria-hidden). Lightweight: one canvas, ~60 points,
 * paused when off-screen or in a background tab, and drawn once (static)
 * for visitors who prefer reduced motion.
 */

interface Point {
  x: number
  y: number
  vx: number
  vy: number
  c: number // cluster index
  r: number
}

const K = 4 // neighbours to connect

function readColors() {
  const s = getComputedStyle(document.documentElement)
  return {
    dot: s.getPropertyValue('--muted').trim() || '#9299a8',
    line: s.getPropertyValue('--line-strong').trim() || '#3a4252',
    accent: s.getPropertyValue('--accent').trim() || '#5b8cff',
    signal: s.getPropertyValue('--signal').trim() || '#45d6d0',
  }
}

export function EmbeddingField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let colors = readColors()
    let w = 0
    let h = 0
    let points: Point[] = []
    let centers: { x: number; y: number }[] = []
    let raf = 0
    let running = false
    let t = 0
    const pointer = { x: 0, y: 0, active: false }
    const query = { x: 0, y: 0 }
    const home = { x: 0, y: 0, rx: 0, ry: 0 } // idle orbit of the query point

    // Deterministic pseudo-random so the layout is stable between loads.
    let seed = 7
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

    function setup() {
      const rect = canvas!.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      seed = 7
      // Clusters sit in the gap between the headline and the portrait (and
      // around the portrait's edges) so they stay visible on wide screens.
      const wide = w >= 1024
      centers = (wide
        ? [
            { x: 0.53, y: 0.22 },
            { x: 0.56, y: 0.62 },
            { x: 0.97, y: 0.3 },
            { x: 0.78, y: 0.9 },
          ]
        : [
            { x: 0.25, y: 0.82 },
            { x: 0.7, y: 0.78 },
            { x: 0.85, y: 0.35 },
            { x: 0.5, y: 0.93 },
          ]
      ).map((c) => ({ x: c.x * w, y: c.y * h }))
      const count = w < 640 ? 34 : w < 1100 ? 48 : 64
      points = Array.from({ length: count }, (_, i) => {
        const c = i % centers.length
        const spread = Math.min(w, h) * 0.13
        return {
          x: centers[c].x + (rand() - 0.5) * spread * 2.2,
          y: centers[c].y + (rand() - 0.5) * spread * 2.2,
          vx: (rand() - 0.5) * 0.2,
          vy: (rand() - 0.5) * 0.2,
          c,
          r: 1.2 + rand() * 1.4,
        }
      })
      home.x = wide ? w * 0.55 : w * 0.5
      home.y = wide ? h * 0.44 : h * 0.84
      home.rx = wide ? w * 0.05 : w * 0.25
      home.ry = wide ? h * 0.2 : h * 0.06
      query.x = home.x
      query.y = home.y
    }

    function step() {
      t += 1
      for (const p of points) {
        const c = centers[p.c]
        // gentle pull to the cluster centre + slight random wander
        p.vx += (c.x - p.x) * 0.00012 + (rand() - 0.5) * 0.012
        p.vy += (c.y - p.y) * 0.00012 + (rand() - 0.5) * 0.012
        p.vx *= 0.985
        p.vy *= 0.985
        p.x += p.vx
        p.y += p.vy
      }
      // query point: follow the pointer, otherwise orbit slowly
      const tx = pointer.active ? pointer.x : home.x + Math.cos(t * 0.004) * home.rx
      const ty = pointer.active ? pointer.y : home.y + Math.sin(t * 0.006) * home.ry
      query.x += (tx - query.x) * 0.06
      query.y += (ty - query.y) * 0.06
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h)

      // nearest neighbours of the query
      const ranked = points
        .map((p, i) => ({ i, d: (p.x - query.x) ** 2 + (p.y - query.y) ** 2 }))
        .sort((a, b) => a.d - b.d)
      const near = new Set(ranked.slice(0, K).map((r) => r.i))

      // faint intra-cluster links
      ctx!.lineWidth = 1
      ctx!.strokeStyle = colors.line
      ctx!.globalAlpha = 0.55
      ctx!.beginPath()
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i]
          const b = points[j]
          if (a.c !== b.c) continue
          const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2
          if (d < 70 * 70) {
            ctx!.moveTo(a.x, a.y)
            ctx!.lineTo(b.x, b.y)
          }
        }
      }
      ctx!.stroke()

      // retrieval lines: query → nearest neighbours
      ctx!.globalAlpha = 0.9
      ctx!.strokeStyle = colors.signal
      ctx!.setLineDash([3, 4])
      ctx!.beginPath()
      for (const i of near) {
        ctx!.moveTo(query.x, query.y)
        ctx!.lineTo(points[i].x, points[i].y)
      }
      ctx!.stroke()
      ctx!.setLineDash([])

      // points
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        const isNear = near.has(i)
        ctx!.globalAlpha = isNear ? 1 : 0.7
        ctx!.fillStyle = isNear ? colors.signal : colors.dot
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, isNear ? p.r + 1.2 : p.r, 0, Math.PI * 2)
        ctx!.fill()
      }

      // the query point
      ctx!.globalAlpha = 0.18
      ctx!.fillStyle = colors.accent
      ctx!.beginPath()
      ctx!.arc(query.x, query.y, 12, 0, Math.PI * 2)
      ctx!.fill()
      ctx!.globalAlpha = 1
      ctx!.beginPath()
      ctx!.arc(query.x, query.y, 4, 0, Math.PI * 2)
      ctx!.fill()
    }

    function loop() {
      step()
      draw()
      raf = requestAnimationFrame(loop)
    }
    function start() {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    function stop() {
      running = false
      cancelAnimationFrame(raf)
    }

    setup()
    draw()

    // Pause when the hero is off-screen or the tab is hidden.
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    // Re-read colours when the theme changes.
    const mo = new MutationObserver(() => {
      colors = readColors()
      if (!running) draw()
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const ro = new ResizeObserver(() => {
      setup()
      draw()
    })
    ro.observe(canvas)

    // Pointer tracking on the hero section (the canvas itself ignores events).
    const host = canvas.parentElement!
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.active = true
    }
    const onLeave = () => (pointer.active = false)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)

    return () => {
      stop()
      io.disconnect()
      mo.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
