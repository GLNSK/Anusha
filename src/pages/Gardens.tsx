import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Check, Flower, Undo2, Utensils } from 'lucide-react'
import { Page, R, Counter } from '../components/Page'
import { Frame } from '../components/Frames'
import { Secret } from '../components/Secret'
import { Butterfly, ButterflyField, type LilyTint } from '../components/Butterfly'
import { Bud, Lily, Spray } from '../components/Lily'
import { Sparkle } from '../components/Deco'
import { burst } from '../components/Glitter'
import { bflyMsgs, lilyMsgs, skyMsgs } from '../data/content'
import { useList } from '../lib/store'
import { useUI } from '../lib/ui'

/* -------- ice cream -------- */
const FLAVORS = [
  { n: "PAPA's Blueberry Dream", c: ['#c7d8ff', '#6f8fe8', '#3e5fc4'], d: 'Blueberry with a swirl of lavender.', m: "Warning: this flavour contains 100% PAPA energy. Side effects include laughing too loudly and agreeing with everything I say." },
  { n: 'PICHI PILLA Special', c: ['#fde7f1', '#d9b9ee', '#a98ee0'], d: 'Lavender-pink, with silly sprinkles.', m: "Ingredients: one serious face, two spoonfuls of silliness, and a pinch of dramatic sighing. Handle with affection." },
  { n: 'Midnight Chocolate Conversations', c: ['#8c6a78', '#5a3e55', '#2f2145'], d: 'Deep chocolate that lasts until 4 a.m.', m: "Tastes like 'five more minutes', and then three more hours. Best served over a very long phone call." },
  { n: 'Sweet Attitude Vanilla', c: ['#fffdf5', '#f3ecd8', '#ddd0aa'], d: 'Sweet vanilla, strict aftertaste.', m: "Sweet at first, then a firm 'hmph'. The strict aftertaste is part of the recipe. Do not argue with the recipe." },
  { n: 'Silly Sunshine Sundae', c: ['#fff6c7', '#ffe08a', '#f5bd57'], d: 'Sunshine yellow with a cherry-free finish.', m: "Contains laughing gas (not really), plus the exact amount of silliness required to ruin a serious conversation. Highly recommended." },
]
const TOPS = ['sprinkles', 'blueberries', 'stars', 'butterfly', 'petals'] as const
type Top = (typeof TOPS)[number]
export function IceCream() {
  const [scoops, setScoops] = useState<number[]>([]), [tops, setTops] = useState<Top[]>([]), [last, setLast] = useState<number | null>(null), [served, setServed] = useState(false)
  const add = (i: number, e: React.MouseEvent) => { setLast(i); setServed(false); setScoops(s => (s.length >= 3 ? [...s.slice(1), i] : [...s, i])); burst(e.clientX, e.clientY, 14) }
  const combo = scoops.length ? scoops.map(i => FLAVORS[i].n.split(' ')[0]).join(' + ') : ''
  const snow = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ l: (i * 61) % 100, d: 9 + (i % 5) * 2, dl: -i * 1.3, s: 4 + (i % 4) * 2 })), [])
  return (
    <Page id="icecream" title="Ice Cream Paradise" sub="a shop that only serves Anusha">
      <div className="pointer-events-none fixed inset-0 z-[2]" aria-hidden>{snow.map((s, i) => <span key={i} className="petal rounded-full bg-white" style={{ left: s.l + '%', width: s.s, height: s.s, animationDuration: s.d + 's', animationDelay: s.dl + 's', ['--dx' as string]: '30px', opacity: 0.8, boxShadow: '0 0 6px #fff' }} />)}</div>
      <div className="relative">
        <div className="mb-10 grid items-center gap-6 md:grid-cols-[1fr_1.4fr_1fr]">
          <Frame n={35} kind="gold" rotate={-3} className="mx-auto w-40 md:w-48" i={2} />
          <div className="glass gloss relative px-6 py-5 text-center" style={{ borderRadius: '2rem 2rem 1rem 1rem' }}>
            <div className="absolute -top-3 inset-x-6 h-6 rounded-t-3xl" style={{ background: 'repeating-linear-gradient(90deg,#fff 0 22px,#a9c4f7 22px 44px)' }} />
            <p className="script mt-3 text-3xl" style={{ color: 'var(--accent)' }}>welcome to</p><h2 className="serif text-4xl font-semibold">Anusha's Scoop Shop</h2><p className="text-sm opacity-70">open always · one customer · unlimited toppings</p>
            <Secret id="menu-icecream" kind="star" className="-right-3 -top-1" />
          </div>
          <Frame n={36} kind="vintage" rotate={3} className="mx-auto w-40 md:w-48" i={3} />
        </div>
        <div className="grid items-start gap-8 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <h3 className="serif mb-3 text-center text-3xl italic">Pick your flavours</h3>
            <div className="grid grid-cols-2 gap-4">
              {FLAVORS.map((f, i) => (
                <motion.button key={f.n} onClick={e => add(i, e)} whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }} whileTap={{ scale: 0.95 }} className={`glass gloss p-4 text-center ${i === 4 ? 'col-span-2' : ''}`} aria-label={`Add a scoop of ${f.n}`}>
                  <span className="mx-auto mb-2 block h-16 w-16 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%,${f.c[0]},${f.c[1]} 55%,${f.c[2]})`, boxShadow: '0 8px 14px -6px rgba(15,37,80,.5),inset 0 -6px 10px rgba(0,0,0,.12),inset 0 4px 6px rgba(255,255,255,.7)' }} />
                  <span className="serif block text-lg font-semibold leading-tight">{f.n}</span><span className="block text-xs opacity-70">{f.d}</span>
                </motion.button>))}
            </div>
            <div className="mt-5 text-center"><p className="mb-2 text-xs uppercase tracking-[.25em] opacity-60">toppings</p><div className="flex flex-wrap justify-center gap-2">{TOPS.map(t => <button key={t} className="chip" data-on={tops.includes(t)} onClick={() => setTops(a => (a.includes(t) ? a.filter(x => x !== t) : [...a, t]))}>{t}</button>)}</div></div>
          </div>
          <div className="glass sticky top-20 p-6 text-center">
            <div className="relative mx-auto h-[320px] w-[190px]">
              <svg viewBox="0 0 190 320" className="absolute inset-0" aria-label="Your ice cream">
                <defs><linearGradient id="cone" x1="0" x2="1"><stop offset="0" stopColor="#e9c88c" /><stop offset=".5" stopColor="#f6dfae" /><stop offset="1" stopColor="#d8b074" /></linearGradient></defs>
                <path d="M45 180L95 318 145 180Z" fill="url(#cone)" stroke="#c49a5c" />
                <g stroke="#c49a5c" strokeOpacity=".6">{[0, 1, 2, 3, 4, 5].map(k => <g key={k}><path d={`M${58 + k * 14} ${186 + k * 2}L${95 + (k - 3) * 3} 318`} /><path d={`M${132 - k * 14} ${186 + k * 2}L${95 - (k - 3) * 3} 318`} /></g>)}</g>
              </svg>
              <AnimatePresence>
                {scoops.map((s, k) => { const f = FLAVORS[s]; return (
                  <motion.div key={k + '-' + s} initial={{ y: -160, scale: 0.4, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ opacity: 0, y: -30 }} transition={{ type: 'spring', damping: 11 }} className="absolute left-1/2 h-[96px] w-[112px] -translate-x-1/2" style={{ top: 130 - k * 62, zIndex: k + 1, borderRadius: '50% 50% 46% 46%', background: `radial-gradient(circle at 35% 28%,${f.c[0]},${f.c[1]} 55%,${f.c[2]})`, boxShadow: 'inset 0 -10px 16px rgba(0,0,0,.14),inset 0 6px 8px rgba(255,255,255,.75),0 6px 10px rgba(15,37,80,.25)' }}>
                    <span className="absolute -bottom-2 inset-x-1 h-5 rounded-b-full" style={{ background: f.c[1], opacity: 0.9, clipPath: 'polygon(0 0,100% 0,95% 60%,80% 100%,65% 55%,50% 90%,35% 50%,20% 100%,5% 60%)' }} />
                  </motion.div>) })}
              </AnimatePresence>
              {scoops.length > 0 && <div className="pointer-events-none absolute left-1/2 z-20 w-[110px] -translate-x-1/2" style={{ top: 130 - (scoops.length - 1) * 62 - 6 }}>
                {tops.includes('sprinkles') && [0, 1, 2, 3, 4, 5, 6].map(k => <motion.span key={k} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: k * 0.05 }} className="absolute h-[3px] w-3 rounded" style={{ left: 12 + k * 13, top: 14 + (k % 3) * 9, rotate: k * 40, background: ['#fff', '#f6c9da', '#8fb2f5', '#e5c981'][k % 4] }} />)}
                {tops.includes('blueberries') && [0, 1, 2].map(k => <motion.span key={k} initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: k * 0.1, type: 'spring' }} className="absolute h-4 w-4 rounded-full" style={{ left: 22 + k * 26, top: 2 + (k % 2) * 8, background: 'radial-gradient(circle at 35% 30%,#8ea6ff,#2b3f9a)' }} />)}
                {tops.includes('stars') && [0, 1, 2].map(k => <Sparkle key={k} size={16} color="#f0dba0" className="absolute" style={{ left: 14 + k * 34, top: 20 + (k % 2) * 8 }} />)}
                {tops.includes('butterfly') && <motion.span initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute -top-8 left-8"><Butterfly size={44} species="lilac" /></motion.span>}
                {tops.includes('petals') && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -right-6 -top-4"><Lily v="blush" size={40} spots={false} /></motion.span>}
              </div>}
            </div>
            <div className="mt-2 flex justify-center gap-2"><button className="btn" disabled={!scoops.length} onClick={() => { setServed(true); burst(window.innerWidth / 2, 400, 40) }}><Utensils size={16} />Serve it</button><button className="btn btn-ghost" disabled={!scoops.length} onClick={() => { setScoops(s => s.slice(0, -1)); setServed(false) }}><Undo2 size={16} />Eat one</button></div>
            <AnimatePresence mode="wait">
              {last !== null && <motion.div key={(served ? 's' : 'l') + last + scoops.length} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4">
                {served && combo && <p className="script text-2xl" style={{ color: 'var(--accent)' }}>"{combo}" — served!</p>}
                <p className="serif mt-1 text-lg italic leading-snug">{FLAVORS[last].m}</p></motion.div>}
            </AnimatePresence>
            {last === null && <p className="hand mt-4 text-2xl" style={{ color: 'var(--accent)' }}>choose a flavour to start…</p>}
          </div>
        </div>
      </div>
    </Page>
  )
}

/* -------- butterfly garden -------- */
function Daisy({ size = 40, className = '', style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  return <svg viewBox="-20 -20 40 40" width={size} height={size} className={className} style={style} aria-hidden>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="0" cy="-11" rx="3.2" ry="8" fill="#fff" stroke="#d6e2f7" strokeWidth=".4" transform={`rotate(${i * 30})`} />)}<circle r="4.5" fill="#f2d27a" /><circle r="2" cx="-1" cy="-1" fill="#e6b84a" /></svg>
}
export function Garden() {
  const stage = useRef<HTMLDivElement>(null), target = useRef<HTMLDivElement>(null)
  const [gather, setGather] = useState(false), [msg, setMsg] = useState<string | null>(null)
  const mx = useMotionValue(0), my = useMotionValue(0), sx = useSpring(mx, { stiffness: 60, damping: 20 }), sy = useSpring(my, { stiffness: 60, damping: 20 })
  const bx = useTransform(sx, v => v * -14), fx = useTransform(sx, v => v * 22), by = useTransform(sy, v => v * -8), fy = useTransform(sy, v => v * 10)
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 5200); return () => clearTimeout(t) }, [msg])
  return (
    <Page id="garden" title="The Butterfly Garden" sub="follow the wings">
      <div ref={stage} className="relative mx-auto h-[74vh] min-h-[520px] w-full overflow-hidden rounded-[2rem] border border-white/80 shadow-[0_30px_70px_-25px_rgba(30,70,150,.6)]"
        onPointerMove={e => { const r = stage.current!.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width - 0.5) * 2); my.set(((e.clientY - r.top) / r.height - 0.5) * 2) }}
        style={{ background: 'linear-gradient(180deg,#a9c8f2 0%,#d9e8fa 45%,#eef3e6 75%,#c9dfc8 100%)' }}>
        <div className="pointer-events-none absolute inset-0" style={{ background: 'conic-gradient(from 200deg at 80% -10%,transparent 0 10%,rgba(255,255,255,.55) 14%,transparent 18% 24%,rgba(255,255,255,.4) 28%,transparent 32%)' }} />
        <motion.div style={{ x: bx, y: by }} className="pointer-events-none absolute inset-0"><Spray v={['white', 'lav', 'blue']} className="absolute -bottom-4 left-[2%] w-[48%] max-w-[360px] opacity-80 blur-[1.5px]" /><Spray v={['blush', 'white', 'blue']} flip className="absolute -bottom-4 right-[2%] w-[48%] max-w-[360px] opacity-80 blur-[1.5px]" /></motion.div>
        <motion.div style={{ x: fx, y: fy }} className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3">
          {[4, 14, 24, 36, 58, 70, 82, 92].map((l, i) => <Daisy key={l} size={30 + (i % 3) * 14} className="sway absolute" style={{ left: l + '%', bottom: (i % 4) * 8 + 2 + '%', animationDelay: -i + 's' }} />)}
          {[8, 30, 64, 88].map((l, i) => <Lily key={l} v={(['white', 'blush', 'blue', 'lav'] as LilyTint[])[i]} size={86 + (i % 2) * 30} className="sway absolute" style={{ left: l + '%', bottom: -10 + '%', animationDelay: -i * 1.7 + 's' }} />)}
        </motion.div>
        {Array.from({ length: 14 }, (_, i) => <motion.span key={i} className="pointer-events-none absolute h-2 w-2 rounded-full bg-white" style={{ left: (i * 37) % 100 + '%', top: (i * 53) % 90 + '%', boxShadow: '0 0 12px 4px rgba(255,255,255,.9)' }} animate={{ y: [0, -24, 0], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 4 + (i % 4), delay: i * 0.3 }} />)}
        <div ref={target} className="absolute left-1/2 top-1/2 z-[6] w-36 -translate-x-1/2 -translate-y-1/2 md:w-44"><Frame n={37} kind="oval" rotate={0} i={1} hideCaption /></div>
        <ButterflyField count={12} interactive sizes={[42, 70]} target={target} gather={gather} onPick={i => { setMsg(bflyMsgs[i % bflyMsgs.length]) }} />
        <motion.div className="absolute z-[16]" initial={{ left: '-10%', top: '20%' }} animate={{ left: ['-10%', '110%'], top: ['20%', '35%', '15%'] }} transition={{ repeat: Infinity, duration: 26, ease: 'linear' }}><Secret id="gold-garden" kind="butterfly" className="!relative" /></motion.div>
        <AnimatePresence>{msg && <motion.div key={msg} initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="glass absolute left-1/2 top-4 z-[25] w-[88%] max-w-md -translate-x-1/2 p-4 text-center" role="status"><p className="hand text-[1.7rem] leading-tight text-[#1f46a8]">{msg}</p></motion.div>}</AnimatePresence>
        <div className="absolute inset-x-0 bottom-3 z-[25] flex justify-center gap-2"><button className="btn" onClick={() => { setGather(g => !g); burst(window.innerWidth / 2, 350, 30) }}><Butterfly size={20} species="pearl" flap={false} />{gather ? 'Let them fly again' : 'Call the butterflies'}</button></div>
        {gather && <p className="hand absolute inset-x-0 bottom-16 z-[25] text-center text-2xl text-[#1f46a8]">…they like her too.</p>}
      </div>
      <p className="mt-5 text-center opacity-80">Tap a butterfly to read what it carries. Watch for the golden one.</p>
    </Page>
  )
}

/* -------- lily conservatory -------- */
const TINTS: LilyTint[] = ['white', 'blush', 'blue', 'lav']
export function Lilies() {
  const bloomed = useList<number>('lilies')
  const [cur, setCur] = useState<number | null>(null)
  const { find } = useUI()
  const open = (i: number, e: React.MouseEvent) => { bloomed.add(i); setCur(i); burst(e.clientX, e.clientY, 36) }
  return (
    <Page id="lilies" title="The Lily Conservatory" sub="every bud has something to say">
      <div className="mb-8 grid items-center gap-6 md:grid-cols-[.8fr_1.2fr]">
        <Frame n={38} kind="arch" rotate={0} className="mx-auto w-52 md:w-64" i={0} />
        <div className="glass gloss p-6"><h3 className="serif text-3xl font-semibold">A little about lilies</h3><p className="serif mt-2 text-xl italic leading-relaxed">Lilies stand for fresh starts and quiet grace. They bloom tall, they bloom slowly, and they never apologise for taking up the whole garden. Seemed like the right flower for you. Tap each bud to open it.</p></div>
      </div>
      <div className="mb-4 text-center"><Counter label="bloomed" n={bloomed.list.length} total={lilyMsgs.length} /></div>
      <div className="mb-6 text-center"><button className="btn btn-ghost" onClick={() => { bloomed.set([...lilyMsgs.keys()]); burst(window.innerWidth / 2, 400, 60) }}><Flower size={16} />Bloom them all</button></div>
      <div className="min-h-[104px] text-center"><AnimatePresence mode="wait">{cur !== null && <motion.p key={cur} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="serif mx-auto max-w-xl text-2xl italic leading-snug md:text-3xl">{lilyMsgs[cur]}</motion.p>}</AnimatePresence></div>
      <div className="mx-auto mt-4 grid max-w-4xl grid-cols-3 gap-3 md:grid-cols-4">
        {lilyMsgs.map((_, i) => { const b = bloomed.has(i); return (
          <div key={i} className="relative grid h-36 place-items-center md:h-44">
            <button aria-label={b ? `Lily ${i + 1}, bloomed. Read its message` : `Open lily bud ${i + 1}`} onClick={e => (b ? setCur(i) : open(i, e))} className="grid h-full w-full place-items-center">
              <AnimatePresence mode="wait">
                {!b ? <motion.span key="bud" exit={{ scale: 0.3, opacity: 0 }} whileHover={{ scale: 1.1, rotate: 4 }} className="sway block"><Bud size={44} /></motion.span>
                  : <motion.span key="bloom" initial={{ scale: 0.1, rotate: -80, opacity: 0 }} animate={{ scale: 1, rotate: i * 23 % 40 - 20, opacity: 1 }} transition={{ type: 'spring', damping: 9, stiffness: 70 }}><Lily v={TINTS[i % 4]} size={118} /></motion.span>}
              </AnimatePresence>
            </button>
            {b && i === 5 && <Secret id="pollen-lily" kind="firefly" className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />}
            {b && <Check size={14} className="absolute right-2 top-2 text-[var(--gold)]" />}
          </div>) })}
      </div>
    </Page>
  )
}

/* -------- wishing sky -------- */
const STARS: [number, number][] = [[50, 26], [50, 46], [50, 66], [28, 22], [20, 46], [32, 64], [72, 22], [80, 46], [68, 64], [50, 84]]
const EDGES: [number, number][] = [[0, 1], [1, 2], [2, 9], [1, 3], [3, 4], [4, 1], [2, 5], [5, 4], [1, 6], [6, 7], [7, 1], [2, 8], [8, 7]]
export function WishingSky() {
  const lit = useList<number>('stars')
  const [cur, setCur] = useState<number | null>(null), [shoot, setShoot] = useState(false)
  useEffect(() => {
    const ids: number[] = []; const go = () => { setShoot(true); ids.push(window.setTimeout(() => setShoot(false), 4200)); ids.push(window.setTimeout(go, 12000)) }
    ids.push(window.setTimeout(go, 5000)); return () => ids.forEach(clearTimeout)
  }, [])
  const complete = lit.list.length >= 10
  return (
    <Page id="sky" title="The Wishing Sky" sub="connect the stars">
      <div className="mb-4 text-center"><Counter label="stars lit" n={lit.list.length} total={10} /></div>
      <div className="relative mx-auto h-[62vh] min-h-[420px] max-w-3xl overflow-hidden rounded-[2rem] border border-white/20" style={{ background: 'radial-gradient(ellipse at 50% 100%,#3c5fb0,#1b3571 55%,#0d2048)', boxShadow: '0 30px 70px -20px rgba(0,0,30,.7)' }}>
        <div className="absolute right-[10%] top-[8%] h-14 w-14 rounded-full" style={{ background: 'radial-gradient(circle at 35% 35%,#fffbe8,#efe0ab)', boxShadow: '0 0 50px 14px rgba(255,245,200,.3)' }} />
        {Array.from({ length: 26 }, (_, i) => <span key={i} className="twinkle absolute h-[3px] w-[3px] rounded-full bg-white" style={{ left: (i * 41) % 100 + '%', top: (i * 29) % 90 + '%', animationDelay: -i * 0.4 + 's' }} />)}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>{EDGES.map(([a, b], i) => lit.has(a) && lit.has(b) && <motion.line key={i} x1={STARS[a][0] + '%'} y1={STARS[a][1] + '%'} x2={STARS[b][0] + '%'} y2={STARS[b][1] + '%'} stroke="#f0dba0" strokeWidth="1.5" strokeLinecap="round" initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ duration: 1 }} style={{ filter: 'drop-shadow(0 0 4px #f0dba0)' }} />)}</svg>
        {STARS.map(([x, y], i) => (
          <button key={i} aria-label={`Star ${i + 1}`} onClick={e => { lit.add(i); setCur(i); burst(e.clientX, e.clientY, 24) }} className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center transition hover:scale-125" style={{ left: x + '%', top: y + '%' }}>
            <Sparkle size={lit.has(i) ? 34 : 24} color={lit.has(i) ? '#f0dba0' : '#cfe0ff'} />
          </button>))}
        <AnimatePresence>{shoot && <motion.div className="absolute z-10" initial={{ right: '-5%', top: '5%' }} animate={{ right: '105%', top: '60%' }} exit={{ opacity: 0 }} transition={{ duration: 4, ease: 'linear' }}><span className="absolute left-0 top-1/2 h-px w-32 -translate-y-1/2 bg-gradient-to-l from-white to-transparent" style={{ left: 8 }} /><Secret id="shooting-sky" kind="star" className="!relative" /></motion.div>}</AnimatePresence>
        <Butterfly size={46} species="pearl" className="absolute bottom-6 left-8 opacity-90" />
      </div>
      <div className="mx-auto mt-8 min-h-[110px] max-w-xl text-center" style={{ color: 'var(--fg)' }}>
        <AnimatePresence mode="wait">{cur !== null && <motion.p key={cur} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="serif text-2xl italic leading-snug md:text-3xl">{skyMsgs[cur]}</motion.p>}</AnimatePresence>
        {cur === null && <p className="hand text-3xl">touch a star to read its wish…</p>}
        {complete && <p className="script mt-4 text-4xl" style={{ color: 'var(--accent)' }}>a butterfly, drawn in stars — just for you.</p>}
      </div>
    </Page>
  )
}
