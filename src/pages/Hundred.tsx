import { useMemo, useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Shuffle } from 'lucide-react'
import { Page, Counter } from '../components/Page'
import { Photo } from '../components/Photo'
import { Lily } from '../components/Lily'
import { Butterfly } from '../components/Butterfly'
import { Sparkle, Doodle } from '../components/Deco'
import { Secret } from '../components/Secret'
import { burst } from '../components/Glitter'
import { collections } from '../data/reasons'
import { useList } from '../lib/store'
import { shuffle, useUI } from '../lib/ui'

const photoFor = (id: number) => ((id * 7 + 3) % 50) + 1
const SCATTER = [1, 3, 8, 5]
function Front({ v, no, id }: { v: number; no: number; id: number }) {
  const base = 'absolute inset-0 backface grid place-items-center overflow-hidden rounded-2xl'
  const num = String(no)
  switch (v) {
    case 0: return <div className={base} style={{ background: 'linear-gradient(145deg,#8db8ff,#3f7ad6 60%,#2c4fa8)', boxShadow: '0 14px 28px -10px rgba(37,87,167,.6),inset 0 0 0 5px rgba(255,255,255,.2),inset 0 1px 0 rgba(255,255,255,.7)' }}><Lily v="white" size={110} spots={false} className="absolute -bottom-6 -right-6 opacity-40" /><span className="serif text-5xl font-semibold text-white">{num}</span><Butterfly size={26} species="pearl" className="absolute bottom-2" flap={false} /></div>
    case 1: return <div className={base} style={{ background: 'radial-gradient(circle at 30% 20%,#2b4d96,#0f2550)', boxShadow: '0 14px 28px -10px rgba(10,25,70,.7),inset 0 0 0 2px #e5c981' }}>{[[20, 18], [78, 28], [30, 78], [72, 72], [50, 46]].map(([x, y], i) => <Sparkle key={i} size={10 + (i % 3) * 4} color="#f0dba0" className="absolute" style={{ left: x + '%', top: y + '%' }} />)}<span className="serif text-5xl font-semibold" style={{ color: '#f0dba0' }}>{num}</span></div>
    case 2: return <div className={`${base} paper`} style={{ boxShadow: '0 14px 28px -12px rgba(15,37,80,.5),inset 0 0 0 6px #fbf6ea,inset 0 0 0 7px #c8a35a' }}><span className="serif text-5xl italic text-[#16346b]">{num}</span></div>
    case 3: return <div className={base} style={{ background: 'linear-gradient(145deg,#f7d9ea,#cdc6f0 70%,#a9c4f7)', boxShadow: '0 14px 28px -10px rgba(120,100,200,.5),inset 0 0 0 3px #fff' }}><Doodle kind="daisy" className="absolute left-1 top-1 text-white" /><Doodle kind="cloud" className="absolute bottom-1 right-1 text-white" /><span className="hand text-6xl font-bold text-[#5a46b8]">{num}</span></div>
    case 4: return <div className={base} style={{ background: 'linear-gradient(145deg,#fbe9f0,#d6def8 70%)', boxShadow: '0 14px 28px -10px rgba(150,120,190,.45),inset 0 0 0 3px #fff' }}><Lily v="blush" size={120} className="absolute -left-6 -top-6 opacity-70" spots={false} /><span className="serif relative text-5xl font-semibold text-[#6a3b66]">{num}</span></div>
    case 5: return <div className={base} style={{ background: 'linear-gradient(160deg,#17356f,#0c1d46)', boxShadow: '0 14px 28px -10px rgba(10,25,70,.7)' }}><span className="absolute inset-3 rounded-xl border-2 border-double border-[#e5c981]" /><span className="stamp relative -rotate-6 px-3 py-1 text-3xl" style={{ color: '#f0dba0', mixBlendMode: 'normal' }}>{num}</span></div>
    case 6: return <div className={base} style={{ background: 'linear-gradient(160deg,#dbe8fb,#a7c1ee)', boxShadow: '0 14px 28px -10px rgba(37,87,167,.5)' }}><svg viewBox="0 0 100 70" className="absolute inset-0 h-full w-full" preserveAspectRatio="none"><path d="M0 0L50 40 100 0" fill="none" stroke="#fff" strokeWidth="1.5" /><path d="M0 70L38 32M100 70L62 32" stroke="#fff" strokeOpacity=".7" /></svg><span className="serif relative grid h-14 w-14 place-items-center rounded-full text-2xl font-semibold text-white shadow-lg" style={{ background: 'radial-gradient(circle at 35% 30%,#4a7fd6,#1f4a94 65%,#0b1d44)' }}>{num}</span></div>
    case 7: return <div className={`${base} paper`} style={{ background: 'linear-gradient(180deg,#fbf6ea 0 33%,#f1ead8 33% 34%,#fbf6ea 34% 66%,#ece3cd 66% 67%,#fbf6ea 67%)' }}><span className="serif text-5xl text-[#16346b]">{num}</span><span className="absolute right-0 top-0 h-8 w-8" style={{ background: 'linear-gradient(225deg,#cfe0f7 50%,#e8dfc6 50%)' }} /></div>
    case 8: return <div className={base} style={{ background: 'linear-gradient(145deg,rgba(255,255,255,.9),rgba(199,218,247,.75))', boxShadow: '0 14px 28px -12px rgba(37,87,167,.5),inset 0 0 0 1px #fff' }}><div className="relative rounded-3xl rounded-bl-md bg-gradient-to-b from-[#6ea2ee] to-[#2f64b8] px-6 py-4 text-white shadow-lg"><span className="serif text-4xl font-semibold">{num}</span><span className="absolute -bottom-3 left-3 flex gap-1">{[0, 1, 2].map(i => <span key={i} className="h-2 w-2 rounded-full bg-[#2f64b8]" style={{ opacity: 0.5 + i * 0.25 }} />)}</span></div></div>
    default: return <div className={`${base} !block`} style={{ boxShadow: '0 14px 28px -10px rgba(15,37,80,.6)' }}><Photo n={photoFor(id)} open={false} ratio="4/5" className="!absolute inset-0 !h-full" /><span className="absolute inset-0 bg-gradient-to-t from-[#0f2550]/70 via-transparent to-transparent" /><span className="serif absolute bottom-2 left-3 text-4xl font-semibold text-white">{num}</span></div>
  }
}
function Card({ id, v, text, on, toggle, scatter, i }: { id: number; v: number; text: string; on: boolean; toggle: (e: React.MouseEvent) => void; scatter: boolean; i: number }) {
  const rot = scatter ? ((i * 37) % 9) - 4 : 0
  const styleBack: CSSProperties = v === 1 ? { background: 'linear-gradient(160deg,#fbf6ea,#efe4c8)' } : v === 5 ? { background: 'linear-gradient(160deg,#f5f8ff,#dbe6fa)' } : {}
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className={scatter ? 'floaty' : ''} style={{ ['--r' as string]: rot + 'deg', animationDelay: -i * 0.6 + 's', marginTop: scatter ? ((i * 13) % 5) * 7 : 0 }}>
      <button onClick={toggle} aria-pressed={on} aria-label={on ? `Reason ${id + 1}: ${text}` : `Flip reason ${id + 1}`} className="relative block h-44 w-full [perspective:900px] md:h-52">
        <motion.div className="preserve3d relative h-full w-full" animate={{ rotateY: on ? 180 : 0 }} transition={{ duration: 0.8, type: 'spring', damping: 15, stiffness: 90 }} whileHover={on ? undefined : { y: -6, rotateY: 8 }}>
          <Front v={v} no={id + 1} id={id} />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#fbfdff] p-3 text-center shadow-[0_14px_28px_-10px_rgba(15,37,80,.45)] backface" style={{ transform: 'rotateY(180deg)', ...styleBack }}>
            <span className="pointer-events-none absolute inset-2 rounded-xl border border-[#c8a35a]/50" />
            {id % 10 === 9 && <Photo n={photoFor(id)} open={false} ratio="1/1" className="h-14 w-14 shrink-0 rounded-full border-2 border-white shadow" />}
            <span className="hand relative text-[1.35rem] leading-[1.15] text-[#1f46a8] md:text-[1.5rem]">{text}</span>
            {on && <Sparkle className="absolute right-3 top-3" size={14} color="#c8a35a" />}
            <span className="serif absolute bottom-2 text-xs tracking-widest text-[#7a8fb8]">№ {id + 1}</span>
          </div>
        </motion.div>
      </button>
    </motion.div>
  )
}
export function Reasons100() {
  const flipped = useList<number>('reasons')
  const { toast } = useUI()
  const [c, setC] = useState(0)
  const [order, setOrder] = useState<number[]>([...Array(10).keys()])
  const col = collections[c]
  const doneIn = (ci: number) => flipped.list.filter(x => Math.floor(x / 10) === ci).length
  const ids = useMemo(() => order.map(r => c * 10 + r), [order, c])
  const toggle = (id: number, e: React.MouseEvent) => {
    const was = flipped.has(id); flipped.toggle(id)
    if (!was) { burst(e.clientX, e.clientY, 22); if (doneIn(c) === 9) { toast(`Collection complete: ${col.name}`); setTimeout(() => burst(window.innerWidth / 2, window.innerHeight / 3, 70), 300) } }
  }
  return (
    <Page id="reasons" title="100 Reasons You Are Special" sub="ten collections, ten cards each">
      <div className="relative">
        <Secret id="butterfly-reasons" kind="butterfly" className="right-0 -top-8" />
        <div className="mb-6 text-center"><Counter label="revealed" n={flipped.list.length} total={100} /></div>
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center md:overflow-visible">
          {collections.map((k, ci) => { const n = doneIn(ci); return <button key={k.name} onClick={() => { setC(ci); setOrder([...Array(10).keys()]) }} className="chip shrink-0" data-on={ci === c}>{ci + 1}. {k.name} <span className="ml-1 opacity-80">{n === 10 ? '✓' : `${n}/10`}</span></button> })}
        </div>
        <div className="mb-6 text-center">
          <p className="text-[.7rem] uppercase tracking-[.35em] opacity-60">collection {c + 1} of 10</p>
          <h2 className="serif text-4xl font-semibold">{col.name}</h2><p className="script text-3xl" style={{ color: 'var(--accent)' }}>{col.line}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button className="btn btn-ghost" onClick={() => setOrder(o => shuffle(o))}><Shuffle size={15} />Shuffle</button>
            <button className="btn btn-ghost" onClick={() => flipped.set(l => [...new Set([...l, ...ids])])}><Eye size={15} />Reveal all ten</button>
            <button className="btn btn-ghost" onClick={() => flipped.set(l => l.filter(x => Math.floor(x / 10) !== c))}><EyeOff size={15} />Turn them back</button>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-5 md:gap-5">
          {ids.map((id, i) => <Card key={id} id={id} v={c} text={col.reasons[id % 10]} on={flipped.has(id)} toggle={e => toggle(id, e)} scatter={SCATTER.includes(c)} i={i} />)}
        </div>
        <div className="mt-10 flex justify-center gap-3"><button className="btn btn-ghost" disabled={c === 0} onClick={() => { setC(c - 1); setOrder([...Array(10).keys()]) }}>Previous collection</button><button className="btn" disabled={c === 9} onClick={() => { setC(c + 1); setOrder([...Array(10).keys()]) }}>Next collection</button></div>
      </div>
    </Page>
  )
}
