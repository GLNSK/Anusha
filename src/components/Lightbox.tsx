import { useEffect, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ALL, photoCaption, photoNote } from '../data/photos'
import { Photo } from './Photo'
import { Butterfly } from './Butterfly'
import { Sparkle } from './Deco'
import { burst } from './Glitter'

export function Lightbox({ n, list, onClose, onChange }: { n: number | null; list: number[]; onClose: () => void; onChange: (n: number) => void }) {
  const [dir, setDir] = useState(1)
  const L = list.length ? list : ALL
  const idx = n === null ? -1 : Math.max(0, L.indexOf(n))
  const go = (d: number) => { if (n === null) return; setDir(d); onChange(L[(idx + d + L.length) % L.length]); burst(window.innerWidth / 2, window.innerHeight / 2, 10) }
  useEffect(() => {
    if (n === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k); const o = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = o }
  }) // eslint-disable-line react-hooks/exhaustive-deps
  const drag = (_: unknown, i: PanInfo) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1) }
  return (
    <AnimatePresence>
      {n !== null && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center p-3" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
          style={{ background: 'radial-gradient(ellipse at center,rgba(20,40,90,.82),rgba(5,12,32,.95))', backdropFilter: 'blur(10px)' }}>
          <button aria-label="Close" className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur" onClick={onClose}><X size={22} /></button>
          <button aria-label="Previous photo" className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur md:left-8" onClick={e => { e.stopPropagation(); go(-1) }}><ChevronLeft size={26} /></button>
          <button aria-label="Next photo" className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur md:right-8" onClick={e => { e.stopPropagation(); go(1) }}><ChevronRight size={26} /></button>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={n} custom={dir} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4} onDragEnd={drag} onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, x: dir * 80, scale: 0.92, rotate: dir * 2 }} animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }} exit={{ opacity: 0, x: dir * -80, scale: 0.92 }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative w-full max-w-[min(92vw,460px)]">
              <div className="rounded-sm bg-white p-3 pb-4 shadow-[0_30px_80px_-10px_rgba(0,0,0,.7)]">
                <Photo n={n} natural open={false} eager className="max-h-[68vh]" style={{ maxHeight: '68vh' }} />
                <p className="hand mt-2 text-center text-[1.7rem] leading-tight text-[#1d3566]">{photoCaption(n)}</p>
                <p className="mx-auto mt-1 max-w-[34ch] text-center text-sm italic text-[#5d6f99]">{photoNote(n)}</p>
              </div>
              <Sparkle className="absolute -left-4 -top-4" size={26} /><Sparkle className="absolute -right-3 bottom-10" size={18} color="#f3d9a4" />
              <motion.span className="absolute -right-5 -top-8" animate={{ y: [0, -8, 0], rotate: [10, 20, 10] }} transition={{ repeat: Infinity, duration: 4 }}><Butterfly size={50} species="morpho" /></motion.span>
              <p className="mt-3 text-center text-xs tracking-[.25em] text-white/70">{idx + 1} OF {L.length} IN THIS COLLECTION</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
