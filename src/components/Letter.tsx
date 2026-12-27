import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Photo } from './Photo'
import { Lily } from './Lily'
import { Butterfly } from './Butterfly'
import { Ribbon, Tape } from './Deco'
import { burst } from './Glitter'

export type LetterStyle = 'vintage' | 'parchment' | 'blue' | 'folded' | 'ribbon' | 'wax' | 'float' | 'notebook'
export type LetterData = { title: string; style: LetterStyle; lines: string[]; photo?: number }
const ENV: Record<LetterStyle, { a: string; b: string; seal: string }> = {
  vintage: { a: '#f1e3c0', b: '#dcc896', seal: '#2557a7' }, parchment: { a: '#e6d2a4', b: '#c9ad73', seal: '#7a2e2e' }, blue: { a: '#cfe0fa', b: '#9ab9ee', seal: '#2557a7' },
  folded: { a: '#f4f1ea', b: '#ddd8cb', seal: '#8fb2f5' }, ribbon: { a: '#eef3fc', b: '#c4d4f1', seal: '#c8a35a' }, wax: { a: '#e8eefb', b: '#b7c9ec', seal: '#1f4a94' },
  float: { a: '#e3dcfa', b: '#b9acec', seal: '#7e6bd0' }, notebook: { a: '#fbf0f3', b: '#efc9d6', seal: '#d98aa6' },
}
export function EnvelopeArt({ style, open = false, w = 240 }: { style: LetterStyle; open?: boolean; w?: number }) {
  const c = ENV[style], h = w * 0.68
  return (
    <div className="relative" style={{ width: w, height: h, perspective: 900 }}>
      <div className="absolute inset-0 rounded-md shadow-[0_18px_30px_-12px_rgba(15,37,80,.5)]" style={{ background: `linear-gradient(160deg,${c.a},${c.b})` }} />
      <motion.div className="absolute inset-x-3 top-2 rounded-sm bg-[#fffdf6]" style={{ height: h * 0.7 }} animate={{ y: open ? -h * 0.34 : 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}><div className="m-3 space-y-2 opacity-50">{[0, 1, 2].map(i => <div key={i} className="h-px bg-[#7d97c9]" />)}</div></motion.div>
      <div className="absolute inset-0 rounded-md" style={{ clipPath: 'polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)', background: `linear-gradient(170deg,${c.b},${c.a} 70%)`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,.7)' }} />
      <div className="absolute inset-0 rounded-md" style={{ clipPath: 'polygon(0 100%,50% 52%,100% 100%)', background: `linear-gradient(0deg,${c.a},${c.b})`, opacity: 0.9 }} />
      <motion.div className="absolute inset-x-0 top-0 origin-top rounded-t-md" style={{ height: h * 0.58, clipPath: 'polygon(0 0,100% 0,50% 100%)', background: `linear-gradient(180deg,${c.b},${c.a})`, transformStyle: 'preserve-3d', zIndex: open ? 0 : 4 }} animate={{ rotateX: open ? 180 : 0 }} transition={{ duration: 0.8 }} />
      {!open && <span className="absolute left-1/2 z-[5] grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full text-white shadow-lg" style={{ top: h * 0.58 - 18, background: `radial-gradient(circle at 35% 30%,${c.seal}cc,${c.seal} 60%,#0b1d44)` }}><Butterfly size={20} species="pearl" flap={false} /></span>}
    </div>
  )
}
function Paper({ s, children, photo }: { s: LetterStyle; children: React.ReactNode; photo?: number }) {
  const common = 'relative mx-auto w-full max-w-[640px] px-6 py-9 md:px-12 md:py-12'
  const pic = photo ? <div className="relative float-right -mr-1 mb-3 ml-4 mt-1 w-28 rotate-3 bg-white p-1.5 pb-5 shadow-lg md:w-36"><Tape className="-top-2 left-8 -rotate-6" /><Photo n={photo} natural open={false} ratio="4/5" /></div> : null
  if (s === 'vintage') return <div className={`paper ${common} rounded-sm`}><div className="pointer-events-none absolute inset-3 rounded-sm border border-[#c8a35a]/70" /><div className="pointer-events-none absolute inset-5 rounded-sm border border-[#c8a35a]/30" /><Lily v="blush" size={54} spots={false} className="absolute -right-4 -top-5" />{pic}<div className="serif text-[1.18rem] italic leading-[1.7] md:text-[1.3rem]">{children}</div></div>
  if (s === 'parchment') return <div className={`paper-sepia ${common}`} style={{ clipPath: 'polygon(0 2%,3% 0,12% 1.5%,25% 0,40% 1.2%,58% 0,74% 1.4%,90% 0,100% 2%,99% 18%,100% 40%,98.5% 62%,100% 85%,99% 100%,84% 98.6%,66% 100%,45% 98.4%,24% 100%,8% 98.6%,0 100%,1.4% 70%,0 48%,1.2% 24%)' }}>{pic}<div className="serif text-[1.15rem] leading-[1.7] md:text-[1.28rem]" style={{ fontVariant: 'small-caps' }}>{children}</div></div>
  if (s === 'blue') return <div className={`paper lined ${common}`} style={{ backgroundColor: '#fdfdf9' }}><div className="pointer-events-none absolute inset-y-0 left-10 w-px bg-[#f0a5b8]/70" />{pic}<div className="hand pl-6 text-[1.55rem] leading-[34px] text-[#1f46a8] md:text-[1.75rem]">{children}</div></div>
  if (s === 'folded') return <div className={`paper ${common} overflow-hidden`}><div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg,transparent 33%,rgba(0,0,0,.07) 33.3%,rgba(255,255,255,.4) 33.8%,transparent 36%,transparent 66%,rgba(0,0,0,.08) 66.3%,rgba(255,255,255,.45) 66.8%,transparent 69%)' }} />{pic}<div className="hand relative text-[1.55rem] leading-snug md:text-[1.7rem]">{children}</div></div>
  if (s === 'ribbon') return <div className={`paper ${common}`}><div className="pointer-events-none absolute inset-y-0 left-6 w-6 bg-gradient-to-r from-[#6a97e0] via-[#a9c6f5] to-[#6a97e0] shadow" /><Ribbon className="!-left-1 !top-6" color="#6a97e0" />{pic}<div className="serif pl-8 text-[1.2rem] leading-[1.7] md:text-[1.3rem]">{children}</div></div>
  if (s === 'wax') return <div className={`paper ${common}`}>{pic}<div className="serif text-[1.2rem] leading-[1.7] md:text-[1.3rem]">{children}</div><div className="mt-6 flex justify-end"><span className="grid h-16 w-16 place-items-center rounded-full text-white shadow-[0_6px_14px_rgba(10,30,80,.5)]" style={{ background: 'radial-gradient(circle at 35% 30%,#4a7fd6,#1f4a94 60%,#0b1d44)' }}><Butterfly size={34} species="pearl" flap={false} /></span></div></div>
  if (s === 'notebook') return <div className={`paper lined ${common} !pl-14`} style={{ backgroundColor: '#fffdfd', borderRadius: 6 }}><div className="absolute inset-y-6 left-4 flex flex-col justify-between">{Array.from({ length: 8 }, (_, i) => <span key={i} className="h-4 w-4 rounded-full bg-[#dfe8f7] shadow-inner" />)}</div>{pic}<div className="hand text-[1.55rem] leading-[34px] text-[#27458f] md:text-[1.7rem]">{children}</div></div>
  return <div className={`glass ${common} !rounded-[2rem]`}>{pic}<div className="serif text-[1.2rem] leading-[1.7] md:text-[1.3rem]">{children}</div></div>
}
export function LetterViewer({ data, onClose }: { data: LetterData | null; onClose: () => void }) {
  const [stage, setStage] = useState<'env' | 'open' | 'paper'>('env')
  useEffect(() => {
    if (!data) return
    setStage('env'); const t1 = setTimeout(() => setStage('open'), 350), t2 = setTimeout(() => { setStage('paper'); burst(window.innerWidth / 2, window.innerHeight / 2, 22) }, 1500)
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k); const o = document.body.style.overflow; document.body.style.overflow = 'hidden'
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('keydown', k); document.body.style.overflow = o }
  }, [data]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <AnimatePresence>
      {data && (
        <motion.div className="fixed inset-0 z-[75] overflow-y-auto" role="dialog" aria-modal="true" aria-label={data.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
          style={{ background: 'radial-gradient(ellipse at 50% 20%,rgba(40,80,160,.72),rgba(8,18,46,.93))', backdropFilter: 'blur(8px)' }}>
          <button aria-label="Close letter" onClick={onClose} className="fixed right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur"><X size={22} /></button>
          <div className="flex min-h-full items-center justify-center p-4 py-16" onClick={e => e.stopPropagation()}>
            {stage !== 'paper' ? (
              <motion.div initial={{ scale: 0.7, opacity: 0, y: 40 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: 'spring', damping: 14 }} onClick={() => setStage('paper')} className="cursor-pointer"><EnvelopeArt style={data.style} open={stage === 'open'} w={Math.min(300, window.innerWidth - 60)} /><p className="script mt-6 text-center text-3xl text-white/90">opening…</p></motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 120, scale: 0.85, rotate: -2 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 16, stiffness: 90 }} className="w-full">
                <Paper s={data.style} photo={data.photo}>
                  <motion.h3 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 text-[.78em] uppercase not-italic tracking-[.28em] opacity-60" style={{ fontVariant: 'normal', fontFamily: 'Jost, sans-serif', lineHeight: 1.4, fontSize: '.72rem' }}>{data.title}</motion.h3>
                  {data.lines.map((l, i) => <motion.p key={i} initial={{ opacity: 0, filter: 'blur(5px)', y: 8 }} animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }} transition={{ delay: 0.35 + i * 0.55, duration: 0.8 }} className="mb-3">{l}</motion.p>)}
                </Paper>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
