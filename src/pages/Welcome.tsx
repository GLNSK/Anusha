import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music2 } from 'lucide-react'
import { Butterfly, ButterflyField } from '../components/Butterfly'
import { Clouds } from '../components/Backdrop'
import { Lily, Spray, Petals } from '../components/Lily'
import { Photo } from '../components/Photo'
import { burst } from '../components/Glitter'
import { Sparkle } from '../components/Deco'

const LINES = ['Every person has a little universe of their own…', 'And this one belongs to someone called ANUSHA.', 'Come on, PICHI PILLA. Your little world is waiting.']
export function Welcome({ returning, onEnter, onContinue }: { returning: boolean; onEnter: () => void; onContinue: () => void }) {
  const [line, setLine] = useState(0), [opening, setOpening] = useState(false), [music, setMusic] = useState(true), [flash, setFlash] = useState(false)
  const [gather, setGather] = useState(false)
  const bookRef = useRef<HTMLDivElement>(null)
  useEffect(() => { const t = [setTimeout(() => setLine(1), 700), setTimeout(() => setLine(2), 3800), setTimeout(() => setLine(3), 7000)]; return () => t.forEach(clearTimeout) }, [])
  const skip = () => setLine(3)
  const open = (cont: boolean) => {
    if (opening) return; setOpening(true); setGather(true)
    if (music) window.dispatchEvent(new CustomEvent('pp-music', { detail: { on: true } }))
    const r = bookRef.current?.getBoundingClientRect(); if (r) burst(r.left + r.width / 2, r.top + r.height / 2, 60)
    setTimeout(() => setFlash(true), 1500); setTimeout(() => (cont ? onContinue() : onEnter()), 2300)
  }
  return (
    <motion.div className="fixed inset-0 z-[90] overflow-hidden" exit={{ opacity: 0 }} transition={{ duration: 0.9 }} style={{ background: 'linear-gradient(180deg,#bfd5f3 0%,#dbe7f8 40%,#f3eef4 100%)' }} onClick={() => line < 3 && skip()}>
      <Clouds />
      <div className="absolute left-1/2 top-[-10%] h-[70%] w-[110%] -translate-x-1/2 rounded-full" style={{ background: 'radial-gradient(closest-side,rgba(255,255,255,.9),transparent)' }} />
      <Spray v={['white', 'blush', 'blue']} className="sway absolute -bottom-10 -left-14 w-[300px] md:w-[520px]" />
      <Spray v={['blush', 'white', 'lav']} flip className="sway absolute -bottom-12 -right-16 w-[290px] md:w-[500px]" style={{ animationDelay: '-3s' }} />
      <Lily v="white" size={110} className="floaty absolute left-[6%] top-[14%] hidden opacity-80 md:block" />
      <Lily v="blue" size={80} className="floaty absolute right-[8%] top-[18%] hidden opacity-70 md:block" style={{ animationDelay: '-2s' }} />
      <Petals n={8} />
      <ButterflyField count={9} sizes={[44, 78]} target={bookRef} gather={gather} zClass="z-[5]" />
      {/* floating photographs, softly out of focus */}
      {[[2, '8%', '34%', -9], [3, '84%', '40%', 8], [4, '14%', '62%', 6]].map(([n, l, t, r], i) => (
        <motion.div key={i} className="absolute hidden w-24 bg-white p-1.5 pb-5 shadow-xl md:block" style={{ left: l as string, top: t as string, rotate: r as number, filter: 'blur(1.5px)', opacity: 0.8 }} animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 6 + i, ease: 'easeInOut' }}>
          <Photo n={n as number} open={false} track={false} ratio="4/5" />
        </motion.div>))}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center">
        <div className="h-24 md:h-28">
          <AnimatePresence mode="wait">
            {line > 0 && line < 4 && <motion.p key={Math.min(line, 3)} initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0)' }} exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }} transition={{ duration: 1 }}
              className={`serif mx-auto max-w-2xl text-2xl italic text-[#16346b] md:text-4xl ${line === 2 ? 'font-semibold' : ''}`}>{LINES[Math.min(line, 3) - 1]}</motion.p>}
          </AnimatePresence>
        </div>
        <div ref={bookRef} className="relative my-3" style={{ perspective: 1400 }}>
          <motion.div className="relative h-[250px] w-[180px] md:h-[320px] md:w-[230px]" style={{ transformStyle: 'preserve-3d' }} animate={opening ? { rotateX: 0, scale: 1.12 } : { rotateY: [-6, 6, -6], y: [0, -8, 0] }} transition={opening ? { duration: 1.6 } : { repeat: Infinity, duration: 7, ease: 'easeInOut' }}>
            <div className="absolute inset-0 rounded-r-md bg-[#fbf6ea] shadow-2xl" style={{ boxShadow: '8px 12px 0 -2px #efe6d0,16px 22px 40px rgba(15,37,80,.45)' }}>
              <div className="flex h-full flex-col items-center justify-center gap-2 p-5"><Photo n={1} open={false} track={false} className="w-24 rounded-full border-4 border-white shadow-lg md:w-32" ratio="1/1" /><p className="script text-3xl text-[#2557a7]">Anusha</p><Sparkle size={20} color="#c8a35a" /></div>
            </div>
            <motion.div className="absolute inset-0 origin-left rounded-r-md" style={{ transformStyle: 'preserve-3d', background: 'linear-gradient(135deg,#2c5eb0,#16346b 55%,#0f2550)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18), 0 18px 40px rgba(10,25,70,.5)' }} animate={{ rotateY: opening ? -168 : 0 }} transition={{ duration: 1.5, ease: [0.5, 0, 0.2, 1] }}>
              <div className="absolute inset-3 rounded-r border border-[#e5c981]/80" /><div className="absolute inset-5 rounded-r border border-[#e5c981]/40" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />
              <div className="flex h-full flex-col items-center justify-center gap-3 px-3 text-center backface" style={{ backfaceVisibility: 'hidden' }}>
                <Butterfly size={64} species="morpho" />
                <p className="serif text-[1.65rem] font-semibold leading-none tracking-wide" style={{ color: '#f0dba0', textShadow: '0 1px 0 #7a5d1c' }}>PICHI<br />PILLA</p>
                <span className="h-px w-16 bg-[#e5c981]" /><p className="script text-xl text-[#d6e4ff]">the little world of Anusha</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <div className="h-28">
          <AnimatePresence>
            {line >= 3 && !opening && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3">
                <button className="btn text-lg" onClick={e => { e.stopPropagation(); open(returning) }}><Butterfly size={22} species="pearl" flap={false} />{returning ? 'Continue exploring' : 'Open the book'}</button>
                <div className="flex items-center gap-3 text-sm">
                  <button className="chip" data-on={music} onClick={e => { e.stopPropagation(); setMusic(m => !m) }}><Music2 className="mr-1 inline" size={14} />{music ? 'soft music: on' : 'soft music: off'}</button>
                  {returning && <button className="chip" onClick={e => { e.stopPropagation(); open(false) }}>start from the beginning</button>}
                </div>
              </motion.div>)}
          </AnimatePresence>
        </div>
        {line < 3 && <p className="absolute bottom-6 text-xs uppercase tracking-[.3em] text-[#4d6794]/70">tap anywhere to skip</p>}
      </div>
      <AnimatePresence>{flash && <motion.div className="absolute inset-0 z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'radial-gradient(circle,#fff 0%,#e4eefc 60%,#cfe0f7 100%)' }} transition={{ duration: 0.8 }} />}</AnimatePresence>
    </motion.div>
  )
}
