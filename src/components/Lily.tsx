import { useMemo, type CSSProperties } from 'react'
import { LILY_TINT, type LilyTint } from './Butterfly'

const PETAL = 'M0 0C-20 -26 -27 -64 0 -98C27 -64 20 -26 0 0Z'
const PETAL_IN = 'M0 0C-24 -26 -30 -62 0 -92C30 -62 24 -26 0 0Z'
/** top-view lily, centred at 0,0, radius ~100 */
export function LilyG({ v = 'white', spots = true }: { v?: LilyTint; spots?: boolean }) {
  const t = LILY_TINT[v]
  const spotPts = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ a: (i * 137.5) % 360, r: 10 + ((i * 29) % 36) })), [])
  return (
    <g>
      {[0, 120, 240].map(a => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={PETAL} fill={`url(#lg-${v})`} stroke={t[3]} strokeOpacity=".25" strokeWidth=".8" />
          <path d={PETAL} fill={`url(#ls-${v})`} opacity=".55" />
          <path d="M0 -4C0 -30 0 -60 0 -88" stroke={t[2]} strokeOpacity=".55" strokeWidth="1.2" fill="none" />
          <path d="M-10 -40C-12 -60 -6 -78 0 -90M10 -40C12 -60 6 -78 0 -90" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" fill="none" />
        </g>
      ))}
      {[60, 180, 300].map(a => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={PETAL_IN} fill={`url(#lg-${v})`} stroke={t[3]} strokeOpacity=".3" strokeWidth=".8" />
          <path d={PETAL_IN} fill={`url(#ls-${v})`} opacity=".45" />
          <path d="M0 -4C0 -30 0 -58 0 -84" stroke={t[2]} strokeOpacity=".6" strokeWidth="1.2" fill="none" />
          {spots && spotPts.slice(0, 16).map((p, i) => <circle key={i} cx={Math.sin((i * 2.3) % 6.28) * (4 + p.r / 8)} cy={-12 - p.r * 1.3} r={1.1 + (i % 3) * 0.4} fill={t[3]} opacity=".55" />)}
          <path d="M-7 -30C-6 -50 -3 -66 0 -80" stroke="#fff" strokeOpacity=".7" strokeWidth="1.1" fill="none" />
        </g>
      ))}
      <circle r="9" fill="#e6e3a0" opacity=".9" /><circle r="5" fill="#9bbd7f" />
      {[10, 70, 130, 190, 250, 310].map((a, i) => (
        <g key={a} transform={`rotate(${a + 10})`}>
          <path d={`M0 -4Q${i % 2 ? 7 : -7} -30 ${i % 2 ? 4 : -4} -${52 + (i % 3) * 4}`} stroke="#d8d8b8" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <ellipse cx={i % 2 ? 4 : -4} cy={-(54 + (i % 3) * 4)} rx="2.6" ry="7" transform={`rotate(${i % 2 ? 18 : -18} ${i % 2 ? 4 : -4} ${-(54 + (i % 3) * 4)})`} fill="#a2561b" />
          <ellipse cx={i % 2 ? 4 : -4} cy={-(55 + (i % 3) * 4)} rx="1.2" ry="4" fill="#e29a4a" opacity=".8" />
        </g>
      ))}
      <path d="M0 0Q4 -30 2 -64" stroke="#f1f0c8" strokeWidth="2" fill="none" /><circle cx="2" cy="-65" r="2.6" fill="#8fb36f" />
    </g>
  )
}
export function Lily({ v = 'white', size = 120, className, style, spots = true }: { v?: LilyTint; size?: number; className?: string; style?: CSSProperties; spots?: boolean }) {
  return <svg viewBox="-104 -104 208 208" width={size} height={size} className={className} style={{ overflow: 'visible', filter: 'drop-shadow(0 8px 10px rgba(30,60,120,.22))', ...style }} aria-hidden><LilyG v={v} spots={spots} /></svg>
}
export function Bud({ size = 60, className, style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 60 120" width={size} height={size * 2} className={className} style={{ overflow: 'visible', ...style }} aria-hidden>
      <path d="M30 118C29 90 29 70 30 56" stroke="url(#stem)" strokeWidth="3" fill="none" />
      <path d="M30 8C14 26 12 52 30 66C48 52 46 26 30 8Z" fill="url(#lg-blue)" stroke="#9db9e8" strokeWidth=".8" />
      <path d="M30 8C20 28 22 50 30 66M30 8C40 28 38 50 30 66" stroke="#fff" strokeOpacity=".7" fill="none" /><path d="M30 8C24 16 20 28 22 44" stroke="#fff" strokeOpacity=".6" fill="none" />
      <path d="M30 62C20 60 14 54 12 46C22 48 28 54 30 62Z" fill="url(#leaf)" /><path d="M30 62C40 60 46 54 48 46C38 48 32 54 30 62Z" fill="url(#leaf)" />
    </svg>
  )
}
const LEAF = 'M0 0C14 -22 34 -48 70 -66C58 -40 36 -14 0 0Z'
/** a spray of lilies on a stem: viewBox 0 0 320 440 */
export function Spray({ v = ['white', 'blush', 'blue'], className, style, flip = false }: { v?: LilyTint[]; className?: string; style?: CSSProperties; flip?: boolean }) {
  return (
    <svg viewBox="0 0 320 440" className={className} style={{ overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined, ...style }} aria-hidden>
      <g stroke="url(#stem)" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M150 440C150 360 146 300 128 230" /><path d="M150 380C160 320 190 270 214 190" /><path d="M148 330C120 290 84 270 60 218" />
      </g>
      {[[150, 410, -30, 1], [150, 390, 205, .9], [150, 350, -55, .8], [150, 310, 230, .7], [148, 360, 160, .85]].map(([x, y, r, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d={LEAF} fill="url(#leaf)" /><path d="M0 0C20 -20 44 -40 68 -62" stroke="#fff" strokeOpacity=".35" fill="none" /></g>
      ))}
      <g transform="translate(120 205) rotate(-10) scale(.92)"><LilyG v={v[0]} /></g>
      <g transform="translate(220 160) rotate(24) scale(.72)"><LilyG v={v[1] ?? 'blush'} /></g>
      <g transform="translate(62 200) rotate(40) scale(.62)"><LilyG v={v[2] ?? 'blue'} /></g>
      <path d="M214 120C206 100 208 80 218 66C230 82 228 104 214 120Z" fill="url(#lg-blush)" stroke="#e9b6c6" strokeWidth=".7" />
    </svg>
  )
}

/** Ambient lily backdrop for a chapter (fixed, behind content) */
export function LilyBackdrop({ dusk = false, tints }: { dusk?: boolean; tints?: LilyTint[] }) {
  const t = tints ?? ['white', 'blush', 'blue']
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden style={{ filter: dusk ? 'brightness(.78) saturate(.85)' : undefined }}>
      <Spray v={t} className="sway absolute -bottom-10 -left-16 w-[320px] opacity-95 md:-left-8 md:w-[470px]" />
      <Spray v={[t[1], t[0], t[2]]} flip className="sway absolute -bottom-12 -right-20 w-[300px] opacity-95 md:-right-8 md:w-[430px]" style={{ animationDelay: '-3s' }} />
      <Spray v={[t[2], t[1], t[0]]} flip className="sway absolute -top-24 -right-24 hidden w-[260px] rotate-180 opacity-60 blur-[1.5px] md:block" style={{ animationDelay: '-5s' }} />
      <Spray v={[t[0], t[2], t[1]]} className="sway absolute -top-28 -left-24 hidden w-[240px] rotate-180 opacity-50 blur-[2px] md:block" style={{ animationDelay: '-1s' }} />
      <Lily v={t[0]} size={90} className="floaty absolute left-[8%] top-[20%] hidden opacity-70 md:block" style={{ ['--r' as string]: '10deg' }} />
      <Lily v={t[2]} size={70} className="floaty absolute right-[9%] top-[48%] hidden opacity-60 blur-[1px] md:block" style={{ ['--r' as string]: '-14deg', animationDelay: '-2s' }} />
    </div>
  )
}
/** drifting lily petals */
export function Petals({ n = 9 }: { n?: number }) {
  const ps = useMemo(() => Array.from({ length: n }, (_, i) => ({ l: (i * 97) % 100, d: 14 + (i % 5) * 3, dl: -(i * 2.7), s: 12 + (i % 4) * 5, dx: (i % 2 ? 1 : -1) * (40 + (i % 3) * 30), c: ['#ffffff', '#f7d7e1', '#cfe0f7', '#e1d9f8'][i % 4] })), [n])
  return <>{ps.map((p, i) => (
    <svg key={i} className="petal" viewBox="-12 -24 24 48" width={p.s} height={p.s * 2} style={{ left: p.l + '%', animationDuration: p.d + 's', animationDelay: p.dl + 's', ['--dx' as string]: p.dx + 'px', opacity: .85 }} aria-hidden>
      <path d="M0 22C-14 4 -10 -14 0 -22C10 -14 14 4 0 22Z" fill={p.c} stroke="#c9d6ee" strokeWidth=".6" />
    </svg>))}</>
}
