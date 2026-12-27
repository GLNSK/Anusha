import { useEffect, useMemo, useRef, type CSSProperties, type RefObject } from 'react'
import { useReduced } from '../lib/ui'

export type Species = 'morpho' | 'pearl' | 'lilac' | 'blush' | 'gold'
export const SPECIES: Species[] = ['morpho', 'pearl', 'lilac', 'morpho', 'blush', 'gold', 'pearl']
const PAL: Record<Species, { a: string; b: string; c: string; edge: string }> = {
  morpho: { a: '#c4e2ff', b: '#3f86e6', c: '#12388a', edge: '#08183f' },
  pearl: { a: '#ffffff', b: '#e1ebfb', c: '#a6bde6', edge: '#55699a' },
  lilac: { a: '#f3edff', b: '#a994ea', c: '#4f3fa8', edge: '#20195a' },
  blush: { a: '#fff2f6', b: '#f1b0c6', c: '#c2668a', edge: '#5a2840' },
  gold: { a: '#fff4d2', b: '#e8bd5f', c: '#9c6a20', edge: '#3a280b' },
}
export const LILY_TINT = {
  white: ['#fffefc', '#f6f2ff', '#e9e4a4', '#f1d4e0'],
  blush: ['#fff6f8', '#f7cfdc', '#efc27a', '#e58aa8'],
  blue: ['#f7faff', '#bcd2f6', '#f1e6a6', '#7ea6e6'],
  lav: ['#faf7ff', '#d4c8f2', '#efe0a0', '#a592e0'],
} as const
export type LilyTint = keyof typeof LILY_TINT

/** Shared SVG gradients (rendered once in App). Referenced by id everywhere. */
export function GlobalDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
      <defs>
        {(Object.keys(PAL) as Species[]).map(s => (
          <radialGradient key={s} id={`bw-${s}`} cx=".06" cy=".72" r="1.05">
            <stop offset="0" stopColor={PAL[s].a} /><stop offset=".42" stopColor={PAL[s].b} /><stop offset="1" stopColor={PAL[s].c} />
          </radialGradient>
        ))}
        <linearGradient id="bs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset=".8" stopColor="#fff" stopOpacity=".18" /></linearGradient>
        <linearGradient id="bb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0a0f22" /><stop offset=".5" stopColor="#3a4468" /><stop offset="1" stopColor="#0a0f22" /></linearGradient>
        {(Object.keys(LILY_TINT) as LilyTint[]).map(t => (
          <g key={t}>
            <radialGradient id={`lg-${t}`} cx=".5" cy="1" r="1.02" fx=".5" fy=".98">
              <stop offset="0" stopColor={LILY_TINT[t][2]} /><stop offset=".22" stopColor={LILY_TINT[t][1]} /><stop offset=".7" stopColor={LILY_TINT[t][0]} /><stop offset="1" stopColor={LILY_TINT[t][1]} />
            </radialGradient>
            <linearGradient id={`ls-${t}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={LILY_TINT[t][3]} stopOpacity=".85" /><stop offset=".7" stopColor={LILY_TINT[t][3]} stopOpacity="0" /></linearGradient>
          </g>
        ))}
        <linearGradient id="leaf" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#3c6a58" /><stop offset=".6" stopColor="#6f9d86" /><stop offset="1" stopColor="#a9cdb3" /></linearGradient>
        <linearGradient id="stem" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4c7a63" /><stop offset="1" stopColor="#86b196" /></linearGradient>
        <radialGradient id="glowW"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
    </svg>
  )
}

const FORE = 'M50 48C52 30 62 10 84 4C94 2 99 12 96 25C93 39 82 49 68 54C60 57 54 54 50 50Z'
const HIND = 'M50 52C60 54 76 56 84 66C91 77 84 93 70 92C58 91 52 78 50 62Z'
function Wing({ s }: { s: Species }) {
  const e = PAL[s].edge
  return (
    <g>
      <path d={HIND} fill={`url(#bw-${s})`} />
      <path d={FORE} fill={`url(#bw-${s})`} />
      <path d={HIND} fill="url(#bs)" opacity=".55" /><path d={FORE} fill="url(#bs)" opacity=".6" />
      <g stroke={e} strokeOpacity=".32" strokeWidth=".55" fill="none" strokeLinecap="round">
        <path d="M50 48C62 36 78 22 92 11" /><path d="M50 49C64 40 82 34 95 24" /><path d="M50 50C64 46 80 44 90 36" /><path d="M50 50C60 52 70 52 76 49" />
        <path d="M50 54C62 58 76 64 83 70" /><path d="M50 56C60 66 70 78 74 88" /><path d="M50 58C56 70 60 80 62 87" /><path d="M50 54C66 58 82 76 79 86" />
      </g>
      <path d={FORE} fill="none" stroke={e} strokeWidth="2.3" strokeOpacity=".6" strokeLinejoin="round" strokeDasharray="0 0" />
      <path d={HIND} fill="none" stroke={e} strokeWidth="2.3" strokeOpacity=".6" strokeLinejoin="round" />
      <g fill="#fff" opacity=".88">{[[94.6, 14, 1.5], [95.2, 21, 1.3], [93, 29, 1.4], [89, 37, 1.2], [84, 4.6, 1], [87, 69, 1.5], [85.5, 78, 1.4], [80, 86, 1.4], [72, 90, 1.3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <circle cx="72" cy="30" r="4" fill="#fff" opacity=".22" /><circle cx="70" cy="73" r="3" fill="#fff" opacity=".2" />
    </g>
  )
}
export function Butterfly({ size = 60, species = 'morpho', flap = true, speed = 1, className, style }: { size?: number; species?: Species; flap?: boolean; speed?: number; className?: string; style?: CSSProperties }) {
  const dur = useMemo(() => (0.2 + Math.random() * 0.12) / speed, [speed])
  const delay = useMemo(() => -Math.random() * 0.3, [])
  const ws: CSSProperties = flap ? { animationDuration: dur + 's', animationDelay: delay + 's' } : { animation: 'none', transform: 'scaleX(.92)' }
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={{ overflow: 'visible', filter: 'drop-shadow(0 5px 5px rgba(15,37,80,.28))', ...style }} aria-hidden>
      <g className="bf-wing" style={ws}><Wing s={species} /></g>
      <g transform="translate(100 0) scale(-1 1)"><g className="bf-wing" style={ws}><Wing s={species} /></g></g>
      <path d="M49.2 34C45 24 40 17 35 12M50.8 34C55 24 60 17 65 12" stroke="#1a2038" strokeWidth=".9" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="11.5" r="1.4" fill="#1a2038" /><circle cx="65" cy="11.5" r="1.4" fill="#1a2038" />
      <ellipse cx="50" cy="64" rx="2.3" ry="14" fill="url(#bb)" />
      <ellipse cx="50" cy="43" rx="3.1" ry="6.2" fill="url(#bb)" /><circle cx="50" cy="34.5" r="2.7" fill="#161c33" />
      <g stroke="#fff" strokeOpacity=".25" strokeWidth=".5">{[56, 60, 64, 68, 72].map(y => <line key={y} x1="48" x2="52" y1={y} y2={y} />)}</g>
      <circle cx="49" cy="33.8" r=".7" fill="#fff" opacity=".8" />
    </svg>
  )
}

/* ---------------- flying field ---------------- */
type B = { x: number; y: number; a: number; sp: number; seed: number; orb: number; sz: number; sp2: Species }
export function ButterflyField({ count = 6, fixed = false, interactive = false, onPick, target, gather = false, sizes = [38, 62], className, species, zClass = 'z-[15]' }: {
  count?: number; fixed?: boolean; interactive?: boolean; onPick?: (i: number, e: { x: number; y: number }) => void
  target?: RefObject<HTMLElement | null>; gather?: boolean; sizes?: [number, number]; className?: string; species?: Species[]; zClass?: string
}) {
  const root = useRef<HTMLDivElement>(null)
  const els = useRef<(HTMLDivElement | null)[]>([])
  const reduced = useReduced()
  const gatherRef = useRef(gather); gatherRef.current = gather
  const list = useMemo<B[]>(() => Array.from({ length: count }, (_, i) => ({
    x: Math.random() * 900, y: Math.random() * 600, a: Math.random() * 6.28, sp: 0.55 + Math.random() * 0.8, seed: Math.random() * 100, orb: Math.random() * 6.28,
    sz: sizes[0] + Math.random() * (sizes[1] - sizes[0]), sp2: (species ?? SPECIES)[i % (species ?? SPECIES).length],
  })), [count]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const r = root.current; if (!r) return
    let raf = 0, last = performance.now(), t = 0
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt
      const W = r.clientWidth || window.innerWidth, H = r.clientHeight || window.innerHeight
      let cx = 0, cy = 0, R = 0
      const tg = target?.current
      if (gatherRef.current && tg) { const a = tg.getBoundingClientRect(), b = r.getBoundingClientRect(); cx = a.left + a.width / 2 - b.left; cy = a.top + a.height / 2 - b.top; R = Math.max(a.width, a.height) * 0.62 }
      list.forEach((b, i) => {
        const el = els.current[i]; if (!el) return
        let nx = b.x, ny = b.y, ang = b.a
        if (gatherRef.current && tg) {
          const w = 0.55 + (i % 4) * 0.12, rr = R + (i % 3) * 14 + 10
          const tx = cx + Math.cos(b.orb + t * w) * rr, ty = cy + Math.sin(b.orb + t * w) * rr * 0.72
          nx += (tx - b.x) * Math.min(1, dt * 2.2); ny += (ty - b.y) * Math.min(1, dt * 2.2)
          ang = Math.atan2(ny - b.y, nx - b.x) || b.a
        } else {
          ang += (Math.sin(t * 0.7 + b.seed) + Math.sin(t * 1.3 + b.seed * 2.1)) * 0.9 * dt
          const m = 70
          if (b.x < m) ang += (0 - ang) * 0.04 + 0.02; if (b.x > W - m) ang += (Math.PI - ang) * 0.04
          if (b.y < m) ang += (Math.PI / 2 - ang) * 0.04; if (b.y > H - m) ang += (-Math.PI / 2 - ang) * 0.04
          const v = 48 * b.sp * (1 + 0.5 * Math.sin(t * 3 + b.seed))
          nx += Math.cos(ang) * v * dt; ny += Math.sin(ang) * v * dt * 0.8 + Math.sin(t * 6 + b.seed) * 0.35
        }
        b.x = nx; b.y = ny; b.a = ang
        el.style.transform = `translate3d(${nx - b.sz / 2}px,${ny - b.sz / 2}px,0) rotate(${(ang * 180) / Math.PI + 90}deg)`
      })
      raf = requestAnimationFrame(step)
    }
    if (reduced) { list.forEach((b, i) => { const el = els.current[i]; if (el) el.style.transform = `translate3d(${(i * 173) % (r.clientWidth || 800)}px,${(i * 119) % (r.clientHeight || 500)}px,0) rotate(${i * 25 - 20}deg)` }); return }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [list, reduced, target])
  return (
    <div ref={root} className={`${fixed ? 'fixed' : 'absolute'} inset-0 overflow-hidden pointer-events-none ${zClass} ${className ?? ''}`} aria-hidden={!interactive}>
      {list.map((b, i) => (
        <div key={i} ref={el => { els.current[i] = el }} style={{ position: 'absolute', left: 0, top: 0, width: b.sz, height: b.sz, willChange: 'transform', pointerEvents: interactive ? 'auto' : 'none', cursor: interactive ? 'pointer' : undefined }}
          onClick={interactive ? e => onPick?.(i, { x: e.clientX, y: e.clientY }) : undefined} role={interactive ? 'button' : undefined} aria-label={interactive ? 'A butterfly with a message' : undefined}>
          <Butterfly size={b.sz} species={b.sp2} flap={!reduced} />
        </div>
      ))}
    </div>
  )
}
