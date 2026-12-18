import { useEffect, useMemo, useRef, useState } from 'react'
import type { Diagram, DiagramEdge, DiagramNode, NodeTone } from '../../content/diagram-types'

/*
 * Renders an architecture diagram from plain data (see content/projects.ts).
 *
 *  - md and up: an SVG. Connectors "draw" themselves once when scrolled into
 *    view, then small packets travel along them. Hovering a node highlights
 *    what it connects to.
 *  - small screens: the same flow as a stacked list, which is also the
 *    accessible text version on every screen size.
 *  - reduced motion: everything is shown in its final, static state.
 */

const CW = 200 // cell width
const CH = 128 // cell height
const NW = 164 // node width
const NH = 64 // node height
const PAD = 20
const TOP = 0

type Pt = { x: number; y: number }

const toneStroke: Record<NodeTone, string> = {
  default: 'var(--line-strong)',
  muted: 'var(--line-strong)',
  store: 'var(--signal)',
  model: 'var(--accent)',
  output: 'var(--signal)',
  refuse: 'var(--warn)',
}

function center(n: DiagramNode): Pt {
  return { x: PAD + n.at[0] * CW + CW / 2, y: TOP + PAD + n.at[1] * CH + CH / 2 }
}

/** Build an orthogonal path between two nodes. Returns path, length and a label anchor. */
function route(a: DiagramNode, b: DiagramNode, e: DiagramEdge) {
  const A = center(a)
  const B = center(b)
  const pts: Pt[] = []
  const hx = NW / 2
  const hy = NH / 2
  const gap = 6 // breathing room between arrow and node

  if (a.at[1] === b.at[1]) {
    const dir = Math.sign(B.x - A.x)
    pts.push({ x: A.x + dir * (hx + 2), y: A.y }, { x: B.x - dir * (hx + gap), y: B.y })
  } else if (a.at[0] === b.at[0]) {
    const dir = Math.sign(B.y - A.y)
    pts.push({ x: A.x, y: A.y + dir * (hy + 2) }, { x: B.x, y: B.y - dir * (hy + gap) })
  } else if (e.route === 'v') {
    const dir = Math.sign(B.y - A.y)
    const y0 = A.y + dir * (hy + 2)
    const y1 = B.y - dir * (hy + gap)
    const my = (A.y + dir * hy + B.y - dir * hy) / 2
    pts.push({ x: A.x, y: y0 }, { x: A.x, y: my }, { x: B.x, y: my }, { x: B.x, y: y1 })
  } else {
    const dir = Math.sign(B.x - A.x)
    const x0 = A.x + dir * (hx + 2)
    const x1 = B.x - dir * (hx + gap)
    const mx = (A.x + dir * hx + B.x - dir * hx) / 2
    pts.push({ x: x0, y: A.y }, { x: mx, y: A.y }, { x: mx, y: B.y }, { x: x1, y: B.y })
  }

  // Shorten the start too when the edge has an arrow at both ends.
  if (e.both) {
    const [p0, p1] = pts
    const dx = Math.sign(p1.x - p0.x)
    const dy = Math.sign(p1.y - p0.y)
    pts[0] = { x: p0.x + dx * (gap - 2), y: p0.y + dy * (gap - 2) }
  }

  let length = 0
  let longest = { len: -1, mid: pts[0], horizontal: true }
  for (let i = 1; i < pts.length; i++) {
    const len = Math.abs(pts[i].x - pts[i - 1].x) + Math.abs(pts[i].y - pts[i - 1].y)
    length += len
    if (len > longest.len)
      longest = {
        len,
        mid: { x: (pts[i].x + pts[i - 1].x) / 2, y: (pts[i].y + pts[i - 1].y) / 2 },
        horizontal: pts[i].y === pts[i - 1].y,
      }
  }
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')
  return { d, length, anchor: longest }
}

export function SystemDiagram({ diagram, compact = false }: { diagram: Diagram; compact?: boolean }) {
  const figRef = useRef<HTMLElement>(null)
  const [drawn, setDrawn] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const uid = useMemo(() => diagram.title.replace(/\W+/g, '-').toLowerCase(), [diagram.title])

  const byId = useMemo(() => Object.fromEntries(diagram.nodes.map((n) => [n.id, n])), [diagram.nodes])
  const edges = useMemo(
    () => diagram.edges.map((e) => ({ ...e, ...route(byId[e.from], byId[e.to], e) })),
    [diagram.edges, byId],
  )

  // Draw-on when the figure scrolls into view (once).
  useEffect(() => {
    const el = figRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const linked = useMemo(() => {
    if (!hover) return null
    const s = new Set([hover])
    diagram.edges.forEach((e) => {
      if (e.from === hover) s.add(e.to)
      if (e.to === hover) s.add(e.from)
    })
    return s
  }, [hover, diagram.edges])

  const width = PAD * 2 + diagram.cols * CW
  const height = TOP + PAD * 2 + diagram.rows * CH
  const seqIndex = (id: string) =>
    diagram.sequence.findIndex((s) => (Array.isArray(s) ? s.includes(id) : s === id))

  return (
    <figure
      ref={figRef}
      className={`diagram rounded-xl border border-line bg-surface/60 ${compact ? 'p-3 sm:p-4' : 'p-4 sm:p-6'} ${
        drawn ? 'is-drawn' : ''
      }`}
      aria-labelledby={`${uid}-cap`}
    >
      {/* SVG version — decorative duplicate of the list below */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="hidden h-auto w-full lg:block"
        aria-hidden="true"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <marker id={`${uid}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 1 L9 5 L0 9 z" fill="var(--muted)" />
          </marker>
        </defs>

        {diagram.groups?.map((g) => {
          const x = PAD + g.from[0] * CW + 6
          const y = TOP + PAD + g.from[1] * CH + 8
          const w = (g.to[0] - g.from[0] + 1) * CW - 12
          const h = (g.to[1] - g.from[1] + 1) * CH - 16
          return (
            <g key={g.label}>
              <rect x={x} y={y} width={w} height={h} rx={12} fill="none" stroke="var(--line-strong)" strokeDasharray="4 5" />
              {/* label sits inside the frame, bottom-left, clear of the connectors */}
              <text x={x + 12} y={y + h - 9} className="fill-muted font-mono" fontSize="10.5" letterSpacing="0.06em">
                {g.label.toUpperCase()}
              </text>
            </g>
          )
        })}

        {edges.map((e, i) => {
          const dim = linked && !(linked.has(e.from) && linked.has(e.to))
          return (
            <g key={i} className="transition-opacity duration-200" opacity={dim ? 0.2 : 1}>
              <path
                id={`${uid}-e${i}`}
                d={e.d}
                fill="none"
                stroke={linked && !dim ? 'var(--accent)' : 'var(--muted)'}
                strokeWidth={1.4}
                strokeLinejoin="round"
                markerEnd={`url(#${uid}-arrow)`}
                markerStart={e.both ? `url(#${uid}-arrow)` : undefined}
                className={e.dashed ? 'edge edge-dashed' : 'edge'}
                style={{
                  ['--len' as string]: e.length,
                  ['--delay' as string]: `${200 + seqIndex(e.from) * 110}ms`,
                  strokeDasharray: e.dashed ? '4 4' : undefined,
                }}
              />
              {!e.dashed && (
                <circle r="3" className="packet" fill="var(--signal)" style={{ offsetPath: `path('${e.d}')`, ['--delay' as string]: `${1.6 + i * 0.37}s` }} />
              )}
              {e.label && (
                <text
                  x={e.anchor.mid.x}
                  y={e.anchor.horizontal ? e.anchor.mid.y - 8 : e.anchor.mid.y}
                  dx={e.anchor.horizontal ? 0 : 8}
                  textAnchor={e.anchor.horizontal ? 'middle' : 'start'}
                  dominantBaseline={e.anchor.horizontal ? 'auto' : 'middle'}
                  className="edge-label fill-muted font-mono"
                  fontSize="10.5"
                  style={{ ['--delay' as string]: `${400 + seqIndex(e.from) * 110}ms` }}
                >
                  {e.label}
                </text>
              )}
            </g>
          )
        })}

        {diagram.nodes.map((n) => {
          const c = center(n)
          const tone = n.tone ?? 'default'
          const dim = linked && !linked.has(n.id)
          const active = hover === n.id
          return (
            <g
              key={n.id}
              className="node"
              style={{ ['--delay' as string]: `${seqIndex(n.id) * 110}ms` }}
              onMouseEnter={() => setHover(n.id)}
            >
              <g className="transition-opacity duration-200" opacity={dim ? 0.3 : 1}>
                <rect
                  x={c.x - NW / 2}
                  y={c.y - NH / 2}
                  width={NW}
                  height={NH}
                  rx={10}
                  fill={tone === 'output' ? 'color-mix(in srgb, var(--signal) 10%, var(--surface))' : tone === 'refuse' ? 'color-mix(in srgb, var(--warn) 8%, var(--surface))' : 'var(--surface)'}
                  stroke={active ? 'var(--accent)' : toneStroke[tone]}
                  strokeWidth={active ? 1.8 : 1.2}
                  strokeDasharray={tone === 'muted' ? '3 3' : undefined}
                />
                <text x={c.x} y={c.y - 4} textAnchor="middle" className="fill-text font-sans" fontSize="15" fontWeight="600">
                  {n.label}
                </text>
                {n.sub && (
                  <text x={c.x} y={c.y + 16} textAnchor="middle" className="fill-muted font-mono" fontSize="11">
                    {n.sub}
                  </text>
                )}
              </g>
            </g>
          )
        })}
      </svg>

      {/* Stacked version: visible on small screens, screen-reader text everywhere */}
      <ol className="mx-auto max-w-md space-y-0 lg:sr-only" aria-label={diagram.title}>
        {diagram.sequence.map((step, i) => {
          const ids = Array.isArray(step) ? step : [step]
          return (
            <li key={i} className="flex flex-col items-stretch">
              {i > 0 && (
                <span aria-hidden="true" className="mx-auto h-5 w-px bg-line-strong" />
              )}
              <div className={`grid gap-2 ${ids.length > 1 ? 'grid-cols-2' : ''}`}>
                {ids.map((id, j) => {
                  const n = byId[id]
                  const tone = n.tone ?? 'default'
                  return (
                    <div
                      key={id}
                      className="rounded-lg border bg-surface px-4 py-3 text-center"
                      style={{ borderColor: toneStroke[tone], borderStyle: tone === 'muted' ? 'dashed' : 'solid' }}
                    >
                      {ids.length > 1 && <span className="sr-only">{j === 0 ? 'Either: ' : 'Or: '}</span>}
                      <span className="block text-sm font-semibold text-text">{n.label}</span>
                      {n.sub && <span className="block font-mono text-[0.7rem] text-muted">{n.sub}</span>}
                    </div>
                  )
                })}
              </div>
            </li>
          )
        })}
      </ol>

      <figcaption id={`${uid}-cap`} className="mt-4 flex gap-3 border-t border-line pt-4 text-sm text-muted">
        <span className="trace shrink-0 pt-0.5 text-accent">fig.</span>
        <span>
          <span className="sr-only">{diagram.title}. </span>
          {diagram.caption}
          <span className="hidden lg:inline"> Hover a component to trace its connections.</span>
        </span>
      </figcaption>
    </figure>
  )
}
