import { motion } from 'framer-motion'
import { photoCaption } from '../data/photos'
import { Photo } from './Photo'
import { Deco, type DecoKind } from './Deco'
import type { Species } from './Butterfly'

export type FrameKind = 'polaroid' | 'glass' | 'film' | 'arch' | 'vintage' | 'oval' | 'editorial' | 'stamp' | 'round' | 'tape' | 'gold'
export const FRAME_KINDS: FrameKind[] = ['polaroid', 'glass', 'arch', 'vintage', 'film', 'oval', 'tape', 'gold', 'stamp', 'editorial']
const DECOS: DecoKind[] = ['tape', 'butterfly', 'none', 'clip', 'star', 'ribbon', 'none', 'lily']
const SP: Species[] = ['morpho', 'pearl', 'lilac', 'blush', 'gold']

export function Frame({ n, kind = 'polaroid', caption, rotate = 0, deco, i = 0, className = '', list, eager = false, delay = 0, hideCaption = false }: {
  n: number; kind?: FrameKind; caption?: string; rotate?: number; deco?: DecoKind; i?: number; className?: string; list?: number[]; eager?: boolean; delay?: number; hideCaption?: boolean
}) {
  const cap = caption ?? photoCaption(n)
  const d = deco ?? DECOS[(n + i) % DECOS.length]
  const sp = SP[n % SP.length]
  let shell = '', ph = '', ratio: string | undefined, capCls = 'hand text-xl text-[#27458f]'
  let natural = true
  switch (kind) {
    case 'polaroid': shell = 'bg-white p-2.5 pb-3 shadow-[0_18px_34px_-14px_rgba(15,37,80,.5)]'; break
    case 'glass': shell = 'glass p-2 !rounded-[1.8rem]'; ph = 'rounded-[1.4rem]'; break
    case 'film': shell = 'bg-[#0f2147] px-3 py-5 shadow-xl'; capCls = 'hand text-lg text-[#cfe0f7]'; break
    case 'arch': shell = 'bg-white/70 p-2 shadow-xl rounded-t-[999px] rounded-b-2xl border border-[var(--gold)]/60'; ph = 'rounded-t-[999px] rounded-b-xl'; natural = false; ratio = '3/4'; break
    case 'vintage': shell = 'bg-[#f6ecd5] p-3 shadow-xl outline outline-1 -outline-offset-6 outline-[#c8a35a]'; capCls = 'serif italic text-lg text-[#5b4620]'; break
    case 'oval': shell = 'rounded-[50%] p-1.5 bg-gradient-to-br from-[#f2dfa8] via-[#c8a35a] to-[#f2dfa8] shadow-xl'; ph = 'rounded-[50%]'; natural = false; ratio = '4/5'; break
    case 'editorial': shell = 'bg-transparent'; capCls = 'serif italic text-base text-[var(--muted)] tracking-wide'; break
    case 'stamp': shell = 'bg-white p-2.5 shadow-lg [mask:radial-gradient(circle_5px_at_5px_5px,transparent_98%,#000)_-5px_-5px/10px_10px]'; natural = false; ratio = '4/5'; capCls = 'serif text-sm uppercase tracking-widest text-[#5d6f99]'; break
    case 'round': shell = 'rounded-full p-1.5 bg-white shadow-xl'; ph = 'rounded-full'; natural = false; ratio = '1/1'; break
    case 'tape': shell = 'bg-white p-1.5 shadow-lg'; break
    case 'gold': shell = 'bg-gradient-to-br from-[#f5e6b8] via-[#c8a35a] to-[#f5e6b8] p-[6px] shadow-xl'; ph = 'border-[5px] border-white'; capCls = 'hand text-lg text-[#27458f]'; break
  }
  return (
    <motion.figure initial={{ opacity: 0, y: 30, rotate: rotate - 4 }} whileInView={{ opacity: 1, y: 0, rotate }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
      whileHover={{ rotate: rotate / 3, y: -6, scale: 1.025, zIndex: 5 }} className={`relative m-0 ${shell} ${className}`}>
      {kind === 'film' && <span className="absolute inset-x-0 top-1 h-2 opacity-70" style={{ background: 'repeating-linear-gradient(90deg,#cfe0f7 0 8px,transparent 8px 16px)' }} />}
      {kind === 'film' && <span className="absolute inset-x-0 bottom-1 h-2 opacity-70" style={{ background: 'repeating-linear-gradient(90deg,#cfe0f7 0 8px,transparent 8px 16px)' }} />}
      <div className={`group relative overflow-hidden ${ph}`}>
        <Photo n={n} natural={natural} ratio={ratio ?? '4/5'} list={list} eager={eager} className={`${ph} transition-transform duration-700 [&_img]:group-hover:scale-[1.06]`} />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/25 to-white/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      {!hideCaption && kind !== 'oval' && kind !== 'round' && <figcaption className={`mt-2 text-center leading-tight ${capCls}`}>{cap}</figcaption>}
      <Deco kind={d} i={i} sp={sp} />
    </motion.figure>
  )
}
