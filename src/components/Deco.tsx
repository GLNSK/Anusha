import type { CSSProperties } from 'react'
import { Butterfly, type Species } from './Butterfly'
import { Lily } from './Lily'
import type { LilyTint } from './Butterfly'

export function Sparkle({ size = 18, color = '#fff', className, style }: { size?: number; color?: string; className?: string; style?: CSSProperties }) {
  return <svg viewBox="-10 -10 20 20" width={size} height={size} className={`twinkle ${className ?? ''}`} style={{ filter: `drop-shadow(0 0 4px ${color})`, ...style }} aria-hidden><path d="M0 -9Q1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9Z" fill={color} /></svg>
}
export function Tape({ className, style }: { className?: string; style?: CSSProperties }) { return <span className={`tape absolute block h-5 w-16 ${className ?? ''}`} style={style} aria-hidden /> }
export function Clip({ className, style }: { className?: string; style?: CSSProperties }) {
  return <svg viewBox="0 0 24 60" width="22" height="54" className={`absolute drop-shadow ${className ?? ''}`} style={style} aria-hidden><path d="M8 40V12a5 5 0 0 1 10 0v34a8 8 0 0 1-16 0V16" fill="none" stroke="#b9c4d8" strokeWidth="2.2" strokeLinecap="round" /><path d="M8 40V12a5 5 0 0 1 10 0v34" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".8" /></svg>
}
export function Ribbon({ className, style, color = '#8fb2f5' }: { className?: string; style?: CSSProperties; color?: string }) {
  return <svg viewBox="0 0 80 50" width="64" height="40" className={`absolute drop-shadow ${className ?? ''}`} style={style} aria-hidden>
    <path d="M40 25C28 6 8 4 8 16s20 14 32 9Z" fill={color} /><path d="M40 25C52 6 72 4 72 16S52 30 40 25Z" fill={color} /><path d="M40 25 28 46M40 25l12 21" stroke={color} strokeWidth="6" strokeLinecap="round" /><circle cx="40" cy="25" r="5" fill="#fff" opacity=".7" />
    <path d="M12 14C20 8 30 12 36 22" stroke="#fff" strokeOpacity=".6" fill="none" /></svg>
}
export function Doodle({ kind = 'arrow', className, style, color = 'currentColor' }: { kind?: 'arrow' | 'cloud' | 'daisy' | 'swirl' | 'underline'; className?: string; style?: CSSProperties; color?: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return <svg viewBox="0 0 80 50" width="70" height="44" className={className} style={style} aria-hidden>
    {kind === 'arrow' && <g {...p}><path d="M6 36C22 6 52 8 70 22M70 22l-14-2M70 22l-6 12" /></g>}
    {kind === 'cloud' && <g {...p}><path d="M18 38a10 10 0 0 1 2-19 14 14 0 0 1 27-2 11 11 0 0 1 14 12 7 7 0 0 1-3 9Z" /></g>}
    {kind === 'daisy' && <g {...p}>{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <ellipse key={a} cx="40" cy="14" rx="4" ry="9" transform={`rotate(${a} 40 25)`} />)}<circle cx="40" cy="25" r="4" /></g>}
    {kind === 'swirl' && <g {...p}><path d="M8 30C20 4 40 44 52 18C60 2 72 20 72 30" /></g>}
    {kind === 'underline' && <g {...p}><path d="M4 30C20 18 36 40 52 26S70 30 76 24" /></g>}
  </svg>
}
export type DecoKind = 'butterfly' | 'clip' | 'star' | 'ribbon' | 'tape' | 'lily' | 'none'
export function Deco({ kind, i = 0, sp = 'morpho' }: { kind: DecoKind; i?: number; sp?: Species }) {
  const tints: LilyTint[] = ['white', 'blush', 'blue', 'lav']
  if (kind === 'butterfly') return <span className="pointer-events-none absolute -right-3 -top-5 z-10 rotate-12"><Butterfly size={34} species={sp} flap /></span>
  if (kind === 'clip') return <Clip className="-top-5 left-5 z-10 rotate-6" />
  if (kind === 'star') return <><Sparkle className="absolute -left-2 -top-2 z-10" size={20} /><Sparkle className="absolute -bottom-2 right-3 z-10" size={14} /></>
  if (kind === 'ribbon') return <Ribbon className="-top-6 left-1/2 z-10 -translate-x-1/2" />
  if (kind === 'tape') return <Tape className="-top-2 left-1/2 z-10 -translate-x-1/2 rotate-3" />
  if (kind === 'lily') return <span className="pointer-events-none absolute -bottom-6 -left-6 z-10"><Lily v={tints[i % 4]} size={54} spots={false} /></span>
  return null
}
export function Divider({ className = '' }: { className?: string }) {
  return <div className={`mx-auto mt-4 flex items-center justify-center gap-3 ${className}`} aria-hidden><span className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--gold)] md:w-28" /><Lily v="white" size={26} spots={false} /><span className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--gold)] md:w-28" /></div>
}
