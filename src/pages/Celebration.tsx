import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Flame, Mic, Play, RotateCcw, Trophy, Wind } from 'lucide-react'
import { Page, R, Counter } from '../components/Page'
import { Frame } from '../components/Frames'
import { Secret } from '../components/Secret'
import { Photo } from '../components/Photo'
import { Butterfly, ButterflyField } from '../components/Butterfly'
import { Sparkle, Tape } from '../components/Deco'
import { Celebration, burst, type CelebHandle } from '../components/Glitter'
import { awards } from '../data/content'
import { finalLetter, finale } from '../data/letters'
import { useList, useStore } from '../lib/store'
import { useUI } from '../lib/ui'

/* ---------------- awards ---------------- */
export function Awards() {
  const got = useList<number>('awards')
  const [idx, setIdx] = useState(-1), [phase, setPhase] = useState<'idle' | 'drum' | 'show'>('idle'), [open, setOpen] = useState(false)
  const next = (e: React.MouseEvent) => {
    const n = got.list.length < awards.length ? awards.findIndex((_, i) => !got.has(i)) : (idx + 1) % awards.length
    setPhase('drum'); setIdx(n); const x = e.clientX, y = e.clientY
    setTimeout(() => { setPhase('show'); got.add(n); burst(x, Math.min(y, 420), 60); burst(window.innerWidth / 2, 260, 40) }, 1400)
  }
  return (
    <Page id="awards" title="The Little Awards Ceremony" sub="and the award goes to…">
      <div className="relative mx-auto max-w-3xl">
        <Secret id="sticker-award" kind="sticker" className="-right-4 top-2" />
        <div className="relative h-[470px] overflow-hidden rounded-[2rem] border border-[var(--gold)]/50 shadow-2xl" style={{ background: 'linear-gradient(180deg,#16346b,#0f2550 70%,#091a3c)' }}>
          <div className="absolute left-1/2 top-0 h-full w-[70%] -translate-x-1/2" style={{ background: 'conic-gradient(from 160deg at 50% -5%,transparent 0 6%,rgba(255,240,200,.35) 10%,transparent 14%)', clipPath: 'polygon(40% 0,60% 0,100% 100%,0 100%)' }} />
          <div className="absolute inset-x-0 bottom-0 h-16" style={{ background: 'linear-gradient(180deg,#e9cf8f,#b8913f)' }} />
          <AnimatePresence mode="wait">
            {phase === 'idle' && <motion.div key="i" exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center p-6 text-center text-white"><div><Trophy className="mx-auto mb-3" size={54} color="#f0dba0" /><p className="script text-4xl text-[#f0dba0]">tonight, ladies and gentlemen…</p><p className="serif mt-2 text-2xl">twenty-five awards. one winner.</p></div></motion.div>}
            {phase === 'drum' && <motion.div key="d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 grid place-items-center text-center text-white"><div><motion.p animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 0.4 }} className="serif text-4xl italic text-[#f0dba0]">drumroll…</motion.p><p className="mt-2 text-sm tracking-[.4em] opacity-70">AND THE AWARD GOES TO</p></div></motion.div>}
            {phase === 'show' && idx >= 0 && (
              <motion.div key={'s' + idx} initial={{ opacity: 0, scale: 0.6, y: 60 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', damping: 11 }} className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 pb-14 text-center text-white">
                <div className="w-28 rotate-3 bg-white p-1.5 pb-4 shadow-xl"><Photo n={31 + (idx % 3)} open={false} ratio="4/5" /></div>
                <Trophy size={34} color="#f0dba0" />
                <p className="text-[.65rem] uppercase tracking-[.35em] text-[#f0dba0]">award {idx + 1} of {awards.length}</p>
                <h3 className="serif text-3xl font-semibold leading-tight md:text-4xl" style={{ color: '#fbf3d6' }}>{awards[idx].t}</h3>
                <p className="serif max-w-md text-lg italic opacity-90">{awards[idx].c}</p>
                <p className="script text-2xl text-[#f0dba0]">Winner: Anusha (obviously)</p>
              </motion.div>)}
          </AnimatePresence>
          {/* curtains */}
          <motion.div className="absolute inset-y-0 left-0 z-10 w-1/2" initial={false} animate={{ x: open ? '-92%' : 0 }} transition={{ duration: 1.6, ease: [0.6, 0, 0.2, 1] }} style={{ background: 'repeating-linear-gradient(90deg,#1d4590 0 22px,#143373 22px 44px)', boxShadow: '4px 0 30px rgba(0,0,0,.4)' }} />
          <motion.div className="absolute inset-y-0 right-0 z-10 w-1/2" initial={false} animate={{ x: open ? '92%' : 0 }} transition={{ duration: 1.6, ease: [0.6, 0, 0.2, 1] }} style={{ background: 'repeating-linear-gradient(90deg,#1d4590 0 22px,#143373 22px 44px)', boxShadow: '-4px 0 30px rgba(0,0,0,.4)' }} />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {!open ? <button className="btn btn-gold text-lg" onClick={() => setOpen(true)}><Play size={18} />Open the curtains</button> : <button className="btn text-lg" disabled={phase === 'drum'} onClick={next}><Trophy size={18} />{phase === 'idle' ? 'And the award goes to…' : 'Next award'}</button>}
        </div>
        <div className="mt-8 text-center"><Counter label="awards presented" n={got.list.length} total={awards.length} /></div>
      </div>
      <h3 className="serif mb-5 mt-14 text-center text-3xl italic">Hall of Fame</h3>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {awards.map((a, i) => { const on = got.has(i); return <button key={i} disabled={!on} onClick={() => { setOpen(true); setIdx(i); setPhase('show') ; window.scrollTo({ top: 120, behavior: 'smooth' }) }} className="glass flex min-h-[110px] flex-col items-center justify-center p-3 text-center disabled:opacity-60" aria-label={on ? a.t : 'Locked award'}><Trophy size={22} color={on ? '#c8a35a' : '#9db9f5'} /><span className="serif mt-1 text-[.95rem] font-semibold leading-tight">{on ? a.t : '???'}</span></button> })}
      </div>
    </Page>
  )
}

/* ---------------- cake ---------------- */
const CANDLES = [150, 175, 200, 225, 250]
const ellY = (cx: number, rx: number, ry: number, yTop: number, x: number) => yTop + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2))
function Tier({ cx, rx, ry, yTop, h, delay, pearls = true }: { cx: number; rx: number; ry: number; yTop: number; h: number; delay: number; pearls?: boolean }) {
  const nd = Math.round(rx / 16), drips = Array.from({ length: nd }, (_, k) => { const x = cx - rx + 14 + ((2 * rx - 28) * k) / (nd - 1); return { x, y: ellY(cx, rx, ry, yTop, x), l: 8 + ((k * 7) % 5) * 4 } })
  const ps = Array.from({ length: 15 }, (_, k) => { const a = Math.PI * (0.04 + (0.92 * k) / 14), x = cx - Math.cos(a) * rx; return { x, y: yTop + h + Math.sin(a) * ry } })
  return (
    <motion.g initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', damping: 14, delay }}>
      <path d={`M${cx - rx} ${yTop}V${yTop + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${yTop + h}V${yTop}Z`} fill="url(#cakeBody)" />
      <path d={`M${cx - rx} ${yTop}V${yTop + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${yTop + h}V${yTop}`} fill="none" stroke="#3f6fc4" strokeOpacity=".35" />
      <path d={`M${cx - rx + 14} ${yTop + 10}V${yTop + h - 4}`} stroke="#fff" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" />
      {drips.map((d, i) => <path key={i} d={`M${d.x - 6} ${d.y - 6}v${d.l + 6}a6 6 0 0 0 12 0v-${d.l + 6}z`} fill="url(#icing)" />)}
      <ellipse cx={cx} cy={yTop} rx={rx} ry={ry} fill="url(#icingTop)" stroke="#fff" strokeOpacity=".9" />
      <ellipse cx={cx} cy={yTop} rx={rx - 10} ry={ry - 3} fill="none" stroke="#c9d9f5" strokeOpacity=".8" strokeDasharray="2 5" />
      {pearls && ps.map((p, i) => <circle key={i} cx={p.x} cy={p.y - 3} r="3.6" fill="url(#pearl)" />)}
    </motion.g>
  )
}
function Cake({ lit, toggle, out }: { lit: boolean[]; toggle: (i: number) => void; out: boolean }) {
  return (
    <svg viewBox="0 0 400 440" className="mx-auto w-full max-w-[460px] overflow-visible" role="img" aria-label="A three-tier blue and white birthday cake with five candles">
      <defs>
        <linearGradient id="cakeBody" x1="0" x2="1"><stop offset="0" stopColor="#5f90e6" /><stop offset=".3" stopColor="#a9c6f7" /><stop offset=".55" stopColor="#7ba5ee" /><stop offset="1" stopColor="#3d69c4" /></linearGradient>
        <linearGradient id="icing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#e1ebfb" /></linearGradient>
        <radialGradient id="icingTop" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#d6e3f9" /></radialGradient>
        <radialGradient id="pearl" cx=".35" cy=".3"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#d7dfee" /><stop offset="1" stopColor="#8f9bb5" /></radialGradient>
        <linearGradient id="plate" x1="0" x2="1"><stop offset="0" stopColor="#b9c5da" /><stop offset=".5" stopColor="#f4f7fc" /><stop offset="1" stopColor="#a5b2cb" /></linearGradient>
        <radialGradient id="fO" cx=".5" cy=".75" r=".7"><stop offset="0" stopColor="#fff2a8" /><stop offset=".5" stopColor="#ffb347" /><stop offset="1" stopColor="#ff7a2a" /></radialGradient>
        <radialGradient id="fG"><stop offset="0" stopColor="#ffe9a0" stopOpacity=".95" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient>
        <radialGradient id="warm"><stop offset="0" stopColor="#ffe6a8" stopOpacity=".8" /><stop offset="1" stopColor="#ffe6a8" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="200" cy="402" rx="188" ry="26" fill="url(#plate)" stroke="#fff" /><ellipse cx="200" cy="396" rx="170" ry="21" fill="none" stroke="#fff" strokeOpacity=".8" strokeDasharray="1 7" strokeLinecap="round" strokeWidth="3" />
      <Tier cx={200} rx={150} ry={28} yTop={300} h={78} delay={0.1} />
      <Tier cx={200} rx={112} ry={22} yTop={225} h={74} delay={0.4} />
      <Tier cx={200} rx={76} ry={16} yTop={160} h={64} delay={0.7} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        <text x="200" y="285" textAnchor="middle" fontFamily="Cormorant Garamond,serif" fontWeight="600" fontSize="16" letterSpacing="3.5" fill="#fff" stroke="#2c58b0" strokeOpacity=".5" strokeWidth=".6">HAPPY BIRTHDAY</text>
        <text x="200" y="313" textAnchor="middle" fontFamily="Pinyon Script,cursive" fontSize="30" fill="#fff" stroke="#2c58b0" strokeOpacity=".4" strokeWidth=".5">Anusha</text>
        {[[110, 345], [150, 360], [250, 360], [290, 345], [200, 352]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${0.9 + (i % 2) * 0.3})`} d="M0 -6L1.8 -1.8 6 0 1.8 1.8 0 6 -1.8 1.8 -6 0 -1.8 -1.8Z" fill="#fff" opacity=".95" />)}
      </motion.g>
      {lit.some(Boolean) && <ellipse cx="200" cy="165" rx="90" ry="26" fill="url(#warm)" />}
      {CANDLES.map((x, i) => {
        const base = ellY(200, 76, 16, 160, x) - 2, on = lit[i]
        return (
          <motion.g key={x} initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 + i * 0.1 }}>
            {on && <ellipse cx={x + 12} cy={base + 2} rx="16" ry="3.4" fill="#5b4a80" opacity=".22" transform={`rotate(8 ${x} ${base})`} />}
            <rect x={x - 4} y={base - 36} width="8" height="36" rx="2" fill="#fff" stroke="#b9cdee" />
            {[0, 1, 2, 3].map(k => <path key={k} d={`M${x - 4} ${base - 32 + k * 9}l8 4`} stroke="#6f9be6" strokeWidth="3" />)}
            <path d={`M${x} ${base - 36}v-5`} stroke="#3a2f40" strokeWidth="1.3" />
            <g transform={`translate(${x} ${base - 41})`}>
              {on && <><motion.circle r="18" fill="url(#fG)" animate={{ opacity: [0.7, 1, 0.75], r: [17, 21, 18] }} transition={{ repeat: Infinity, duration: 0.5 + i * 0.07 }} />
                <g className="flame-g" style={{ animationDuration: 0.55 + i * 0.09 + 's', animationDelay: -i * 0.17 + 's' }}>
                  <path d="M0 -24C-9 -12 -8 -3 0 2C8 -3 9 -12 0 -24Z" fill="url(#fO)" /><path d="M0 -13C-4 -7 -3.5 -1.5 0 1C3.5 -1.5 4 -7 0 -13Z" fill="#fffbe0" /><ellipse cy="-1" rx="2" ry="3.4" fill="#79b4ff" opacity=".85" />
                </g></>}
              {out && !on && [0, 1, 2].map(k => <motion.circle key={k} cx={(k - 1) * 3} r="2.5" fill="#cfd6e6" initial={{ cy: 0, opacity: 0.5 }} animate={{ cy: -46 - k * 12, opacity: 0, r: 7 }} transition={{ duration: 2.2, delay: k * 0.25 }} />)}
            </g>
            <rect x={x - 14} y={base - 60} width="28" height="62" fill="transparent" style={{ cursor: 'pointer' }} onClick={() => toggle(i)} role="button" aria-label={`${on ? 'Blow out' : 'Light'} candle ${i + 1}`} tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') toggle(i) }} />
          </motion.g>)
      })}
    </svg>
  )
}
export function CakePage() {
  const [lit, setLit] = useState<boolean[]>([false, false, false, false, false])
  const [out, setOut] = useState(false), [msg, setMsg] = useState(0), [mic, setMic] = useState<'off' | 'listening'>('off')
  const fx = useRef<CelebHandle>(null), stop = useRef<() => void>(() => {})
  const { toast } = useUI()
  const any = lit.some(Boolean), all = lit.every(Boolean)
  const toggle = (i: number) => { setOut(false); setMsg(0); setLit(l => l.map((v, k) => (k === i ? !v : v))); const e = document.querySelector('svg[aria-label^="A three-tier"]')?.getBoundingClientRect(); if (e) burst(e.left + e.width * 0.5, e.top + e.height * 0.3, 8) }
  const lightAll = () => { setOut(false); setMsg(0); CANDLES.forEach((_, i) => setTimeout(() => setLit(l => l.map((v, k) => (k === i ? true : v))), i * 380)) }
  const blow = useCallback(() => {
    stop.current(); setMic('off'); setLit([false, false, false, false, false]); setOut(true); setMsg(1)
    const e = document.querySelector('svg[aria-label^="A three-tier"]')?.getBoundingClientRect(); if (e) burst(e.left + e.width / 2, e.top + e.height * 0.28, 80)
    fx.current?.confetti(140); setTimeout(() => fx.current?.fireworks(4), 500); setTimeout(() => setMsg(2), 2800); setTimeout(() => { fx.current?.fireworks(3); fx.current?.confetti(90) }, 3300)
  }, [])
  const listen = async () => {
    if (!any) { toast('Light a candle first'); return }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }), AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext, ctx = new AC(), an = ctx.createAnalyser(); an.fftSize = 512
      ctx.createMediaStreamSource(st).connect(an); const buf = new Uint8Array(an.fftSize); let n = 0, raf = 0, alive = true
      const loop = () => { if (!alive) return; an.getByteTimeDomainData(buf); let s = 0; for (const b of buf) s += ((b - 128) / 128) ** 2; n = Math.sqrt(s / buf.length) > 0.12 ? n + 1 : Math.max(0, n - 1); if (n > 10) { blow(); return } raf = requestAnimationFrame(loop) }
      stop.current = () => { alive = false; cancelAnimationFrame(raf); st.getTracks().forEach(t => t.stop()); void ctx.close() }; setMic('listening'); loop()
    } catch { toast('Microphone unavailable — use the blow-out button instead') }
  }
  useEffect(() => () => stop.current(), [])
  const photos = [39, 40, 41, 42, 43]
  return (
    <Page id="cake" title="The Grand Birthday Cake" sub="light it. wish. blow.">
      <Celebration ref={fx} />
      <div className="relative">
        <p className="mx-auto mb-4 max-w-md text-center opacity-80">Tap each candle to light it, or let me do it. Close your eyes, make a wish, then blow, with the button, or with your actual breath if you let the microphone listen.</p>
        <div className="relative mx-auto max-w-[480px]">
          <Cake lit={lit} toggle={toggle} out={out} />
          <div className="pointer-events-none absolute inset-0">
            <motion.span className="absolute left-[10%] top-[60%]" animate={{ y: [0, -8, 0], rotate: [-12, 0, -12] }} transition={{ repeat: Infinity, duration: 4 }}><Butterfly size={44} species="morpho" /></motion.span>
            <motion.span className="absolute right-[8%] top-[48%]" animate={{ y: [0, -10, 0], rotate: [14, 4, 14] }} transition={{ repeat: Infinity, duration: 5 }}><Butterfly size={38} species="pearl" /></motion.span>
            <motion.span className="absolute right-[26%] top-[74%]" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.4 }}><Butterfly size={26} species="lilac" /></motion.span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button className="btn btn-ghost" onClick={lightAll} disabled={all}><Flame size={16} />Light all candles</button>
          <button className="btn" onClick={blow} disabled={!any}><Wind size={16} />Blow them out</button>
          <button className="btn btn-ghost" onClick={mic === 'listening' ? () => { stop.current(); setMic('off') } : listen}><Mic size={16} />{mic === 'listening' ? 'Listening… tap to stop' : 'Blow with microphone'}</button>
          {out && <button className="btn btn-gold" onClick={() => { setOut(false); setMsg(0); lightAll() }}><RotateCcw size={16} />Relight</button>}
        </div>
        <div className="mx-auto mt-8 min-h-[190px] max-w-2xl text-center">
          <AnimatePresence mode="wait">
            {msg === 0 && any && <motion.p key="w" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="script text-4xl" style={{ color: 'var(--accent)' }}>close your eyes… make a wish, PICHI PILLA.</motion.p>}
            {msg === 1 && <motion.p key="a" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0)' }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }} className="serif text-3xl italic md:text-5xl">Another year of being wonderfully YOU.</motion.p>}
            {msg === 2 && <motion.div key="h" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', damping: 10 }}><h2 className="serif title-shine text-5xl font-semibold leading-tight md:text-8xl">{'HAPPY BIRTHDAY,'.split('').map((c, i) => <motion.span key={i} className="inline-block" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>{c === ' ' ? '\u00a0' : c}</motion.span>)}<br />{'ANUSHA!'.split('').map((c, i) => <motion.span key={i} className="inline-block" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 + i * 0.07 }}>{c}</motion.span>)}</h2></motion.div>}
          </AnimatePresence>
        </div>
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-5 md:grid-cols-5">
          {photos.map((n, i) => <Frame key={n} n={n} kind={(['polaroid', 'round', 'glass', 'oval', 'polaroid'] as const)[i]} rotate={[-5, 3, -2, 4, -3][i]} i={i} hideCaption={i % 2 === 1} className={i % 2 ? 'mt-6' : ''} list={photos} />)}
        </div>
      </div>
    </Page>
  )
}

/* ---------------- final letter ---------------- */
export function FinalLetter() {
  const [sky] = useStore<boolean>('skyUnlocked', false)
  const { go } = useUI()
  return (
    <Page id="final" title="One Last Letter" sub="for the end of the book" narrow>
      <div className="relative">
        <div className="absolute -left-6 top-10 hidden w-36 -rotate-6 md:block"><Frame n={44} kind="polaroid" i={1} /></div>
        <div className="absolute -right-8 top-40 hidden w-36 rotate-6 md:block"><Frame n={45} kind="vintage" i={2} /></div>
        <R className="paper relative mx-auto rounded-sm px-7 py-12 md:px-14">
          <Tape className="-top-3 left-12 -rotate-6" /><Tape className="-top-3 right-12 rotate-6" />
          <Secret id="moon-final" kind="moon" className="-right-3 -top-8" />
          <p className="hand mb-6 text-4xl text-[#1f46a8]">Dear Anusha,</p>
          {finalLetter.slice(0, 2).map((p, i) => <p key={i} className="serif mb-5 text-[1.3rem] leading-[1.85] md:text-[1.45rem]">{p}</p>)}
          <p className="serif mb-6 text-[1.3rem] font-semibold italic leading-[1.85] md:text-[1.45rem]">{finalLetter[2]}</p>
          <p className="script text-5xl" style={{ color: '#2557a7' }}>{finalLetter[3]}</p>
          <p className="hand mt-6 text-2xl text-[#27458f]">With lots of care,<br />Your favourite troublemaker</p>
          <div className="mt-8 flex justify-center gap-4"><Frame n={46} kind="round" className="w-24" hideCaption i={3} /><Frame n={47} kind="round" className="w-24" hideCaption i={4} /></div>
        </R>
        <div className="mt-10 text-center text-sm opacity-70">{sky ? <button className="btn btn-gold" onClick={() => go('surprise')}>Return to the secret sky</button> : 'Psst… the moon on this letter is not just a moon.'}</div>
      </div>
    </Page>
  )
}

/* ---------------- secret final surprise ---------------- */
function StarText({ run }: { run: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext('2d')!, W = c.clientWidth, H = c.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const off = document.createElement('canvas'); off.width = W; off.height = H; const o = off.getContext('2d')!
    const fs = Math.min(W / 8, 96); o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.font = `700 ${fs}px "Cormorant Garamond",serif`
    o.fillText('HAPPY BIRTHDAY', W / 2, H * 0.4); o.font = `${fs * 1.5}px "Pinyon Script",cursive`; o.fillText('Anusha', W / 2, H * 0.4 + fs * 1.35)
    const d = o.getImageData(0, 0, W, H).data, pts: { tx: number; ty: number; x: number; y: number; s: number; p: number }[] = [], step = W < 500 ? 5 : 4
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 140) pts.push({ tx: x, ty: y, x: Math.random() * W, y: Math.random() * H, s: 1 + Math.random() * 1.6, p: Math.random() * 6 })
    let raf = 0; const t0 = performance.now()
    const loop = (now: number) => {
      const t = (now - t0) / 1000, k = Math.min(1, Math.max(0, (t - 0.4) / 3.2)), e = 1 - Math.pow(1 - k, 3)
      ctx.clearRect(0, 0, W, H)
      for (const p of pts) { const x = p.x + (p.tx - p.x) * e, y = p.y + (p.ty - p.y) * e, tw = 0.6 + 0.4 * Math.sin(t * 3 + p.p); ctx.globalAlpha = tw; ctx.fillStyle = k > 0.95 ? '#fff3c9' : '#fff'; ctx.shadowColor = '#bcd3ff'; ctx.shadowBlur = 6; ctx.beginPath(); ctx.arc(x, y, p.s, 0, 6.28); ctx.fill() }
      ctx.globalAlpha = 1; raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf)
  }, [run])
  return <canvas ref={ref} className="h-[300px] w-full md:h-[380px]" aria-label="Stars gathering to spell: Happy Birthday Anusha" role="img" />
}
export function SurpriseSky() {
  const [run, setRun] = useState(0), [note, setNote] = useState(false), [end, setEnd] = useState(false)
  const target = useRef<HTMLDivElement>(null), fx = useRef<CelebHandle>(null)
  useEffect(() => { setNote(false); setEnd(false); const a = setTimeout(() => { setNote(true); fx.current?.fireworks(3) }, 4500), b = setTimeout(() => setEnd(true), 13000); return () => { clearTimeout(a); clearTimeout(b) } }, [run])
  const words = useMemo(() => finale.split(' '), [])
  return (
    <Page id="surprise" title="The Secret Final Surprise" sub="you found it" narrow noNext>
      <Celebration ref={fx} />
      <ButterflyField count={14} fixed gather={note} target={target} sizes={[40, 74]} species={['pearl', 'morpho', 'lilac', 'gold']} />
      <div key={run}><StarText run={run} />
        <div ref={target} className="mx-auto max-w-xl">
          <AnimatePresence>{note && <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.6 }} className="glass p-7 text-center md:p-9">
            <p className="hand text-[1.8rem] leading-[1.45] text-[#eaf1ff] md:text-[2.1rem]">{words.map((w, i) => <motion.span key={i} initial={{ opacity: 0, filter: 'blur(6px)' }} animate={{ opacity: 1, filter: 'blur(0)' }} transition={{ delay: 1 + i * 0.16 }} className="inline-block">{w}&nbsp;</motion.span>)}</p>
          </motion.div>}</AnimatePresence>
        </div>
        <div className="mx-auto mt-10 flex max-w-lg justify-center gap-4">{[48, 49, 50].map((n, i) => <motion.div key={n} initial={{ opacity: 0, y: 30 }} animate={{ opacity: note ? 1 : 0, y: 0 }} transition={{ delay: 3 + i * 0.4 }} className="w-24 md:w-32" style={{ rotate: [-6, 2, 6][i] }}><Frame n={n} kind="polaroid" hideCaption i={i} /></motion.div>)}</div>
        <AnimatePresence>{end && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} className="mt-14 text-center">
          <Sparkle className="mx-auto" size={34} color="#f0dba0" /><p className="script mt-2 text-5xl" style={{ color: 'var(--accent)' }}>the end… of this book.</p>
          <p className="serif mt-1 text-xl italic opacity-80">The friendship, however, has a lot of pages left.</p>
          <button className="btn mt-6" onClick={() => setRun(r => r + 1)}><RotateCcw size={16} />Replay the surprise</button>
        </motion.div>}</AnimatePresence>
      </div>
    </Page>
  )
}
