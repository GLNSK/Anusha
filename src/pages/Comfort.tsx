import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Dices, Plus, Shuffle, Star } from 'lucide-react'
import { Page, R, Counter } from '../components/Page'
import { EnvelopeArt } from '../components/Letter'
import { Secret } from '../components/Secret'
import { Sparkle } from '../components/Deco'
import { burst } from '../components/Glitter'
import { compliments, openWhen, remember, wishes } from '../data/content'
import { letters } from '../data/letters'
import { useList, useStore } from '../lib/store'
import { pick, useUI } from '../lib/ui'
import type { PageProps } from './types'

const OW_PHOTOS: Record<number, number> = { 0: 27, 4: 31, 8: 37, 12: 43, 16: 49, 20: 39 }
export function OpenWhen({ openLetter }: PageProps) {
  const opened = useList<number>('openwhen')
  const [only, setOnly] = useState(false)
  return (
    <Page id="openwhen" title="Open When…" sub="twenty-five envelopes for twenty-five moods">
      <div className="mb-3 text-center"><Counter label="opened" n={opened.list.length} total={openWhen.length} /></div>
      <div className="mb-8 flex justify-center gap-2"><button className="chip" data-on={!only} onClick={() => setOnly(false)}>all envelopes</button><button className="chip" data-on={only} onClick={() => setOnly(true)}>still sealed</button></div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {openWhen.map((o, i) => (!only || !opened.has(i)) && (
          <R key={i} delay={(i % 4) * 0.05}>
            <motion.button whileHover={{ y: -8, rotate: i % 2 ? 2 : -2 }} whileTap={{ scale: 0.96 }} onClick={() => { opened.add(i); openLetter({ title: `Open when ${o.t}`, style: o.s, photo: OW_PHOTOS[i], lines: ['Dear PAPA,', o.m, 'Always here,', 'Your favourite troublemaker'] }) }} className="relative mx-auto block" aria-label={`Open when ${o.t}`}>
              <div className="mx-auto w-fit"><EnvelopeArt style={o.s} w={150} /></div>
              <p className="hand mt-3 text-[1.35rem] leading-tight" style={{ color: 'var(--accent)' }}>open when {o.t}…</p>
              {opened.has(i) && <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-[#c8a35a] text-white shadow"><Check size={15} /></span>}
            </motion.button>
          </R>))}
      </div>
    </Page>
  )
}

export function Letters({ openLetter }: PageProps) {
  const read = useList<number>('letters')
  return (
    <Page id="letters" title="Letters From My Side" sub="fifteen letters, fifteen papers">
      <div className="mb-3 text-center"><Counter label="read" n={read.list.length} total={letters.length} /></div>
      <p className="mx-auto mb-10 max-w-lg text-center opacity-80">Every letter is on a different kind of paper. Some have wax seals, some have ribbons, and one smells (metaphorically) of old books.</p>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {letters.map((l, i) => (
          <R key={l.title} delay={(i % 3) * 0.08}>
            <motion.button onClick={() => { read.add(i); openLetter(l) }} whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }} className="glass gloss relative flex w-full flex-col items-center gap-4 p-6 text-center" aria-label={`Open letter: ${l.title}`}>
              <span className="serif absolute left-4 top-2 text-3xl text-[var(--gold)]/80">{i + 1}</span>
              <EnvelopeArt style={l.style} w={190} />
              <span className="serif text-xl font-semibold leading-tight">{l.title}</span>
              <span className="text-[.65rem] uppercase tracking-[.3em] opacity-60">{l.style === 'float' ? 'message card' : l.style + ' paper'}</span>
              {read.has(i) && <Check className="absolute right-3 top-3 text-[var(--gold)]" size={18} />}
            </motion.button>
          </R>))}
      </div>
    </Page>
  )
}

const flat = remember.flatMap((c, ci) => c.m.map((m, j) => ({ cat: c.cat, m, id: ci * 3 + j })))
export function Remember() {
  const seen = useList<number>('remember'), saved = useList<number>('saved')
  const { toast } = useUI()
  const [cat, setCat] = useState(-1), [cur, setCur] = useState<number | null>(null)
  const pool = flat.filter(f => cat < 0 || Math.floor(f.id / 3) === cat)
  const give = (e: React.MouseEvent) => { const un = pool.filter(p => !seen.has(p.id) && p.id !== cur), src = un.length ? un : pool.filter(p => p.id !== cur); const n = pick(src.length ? src : pool); setCur(n.id); seen.add(n.id); burst(e.clientX, e.clientY, 26) }
  const msg = cur !== null ? flat[cur] : null
  return (
    <Page id="remember" title="Things I Want You to Remember" sub="thirty messages for the heavy days" narrow>
      <div className="mb-6 flex flex-wrap justify-center gap-2"><button className="chip" data-on={cat < 0} onClick={() => setCat(-1)}>anything</button>{remember.map((c, i) => <button key={c.cat} className="chip" data-on={cat === i} onClick={() => setCat(i)}>{c.cat.replace('When you ', '').replace('When ', '')}</button>)}</div>
      <div className="glass gloss relative mx-auto min-h-[250px] p-7 text-center md:p-10">
        <Sparkle className="absolute left-5 top-5" size={22} color="#c8a35a" />
        <AnimatePresence mode="wait">
          {msg ? <motion.div key={msg.id} initial={{ opacity: 0, rotateX: -70, y: 20 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7 }}>
            <p className="text-[.7rem] uppercase tracking-[.3em] opacity-60">{msg.cat}</p>
            <p className="serif mt-3 text-[1.55rem] italic leading-[1.55] md:text-[1.8rem]">{msg.m}</p>
            <div className="mt-5 flex justify-center gap-2">
              <button className="btn btn-ghost" onClick={() => saved.toggle(msg.id)}><Star size={16} fill={saved.has(msg.id) ? '#c8a35a' : 'none'} />{saved.has(msg.id) ? 'Saved' : 'Save'}</button>
              <button className="btn btn-ghost" onClick={() => { void navigator.clipboard?.writeText(msg.m); toast('Copied') }}><Copy size={16} />Copy</button>
            </div></motion.div>
            : <motion.p key="empty" className="hand pt-8 text-3xl" style={{ color: 'var(--accent)' }}>press the button when you need it…</motion.p>}
        </AnimatePresence>
      </div>
      <div className="mt-6 text-center"><button className="btn text-lg" onClick={give}><Dices size={18} />Give me a message</button></div>
      <div className="mt-6 text-center"><Counter label="messages found" n={seen.list.length} total={flat.length} /></div>
      <div className="mt-12 space-y-3">
        <h3 className="serif text-center text-2xl italic">The collection</h3>
        {flat.map(f => { const s = seen.has(f.id); return <button key={f.id} disabled={!s} onClick={() => setCur(f.id)} className="glass block w-full p-4 text-left disabled:opacity-60" aria-label={s ? f.m : 'Not found yet'}><span className="text-[.65rem] uppercase tracking-[.25em] opacity-60">{f.id + 1}. {f.cat}</span><span className="serif mt-1 block text-lg italic" style={{ filter: s ? 'none' : 'blur(6px)' }}>{s ? f.m : 'a message you have not found yet'}</span></button> })}
      </div>
    </Page>
  )
}

export function Compliments() {
  const seen = useList<number>('compl')
  const { toast } = useUI()
  const [cur, setCur] = useState<number | null>(null), [flip, setFlip] = useState(0)
  const [on, setOn] = useState<number[]>([])
  const give = (e: React.MouseEvent) => { let n = Math.floor(Math.random() * compliments.length); if (n === cur) n = (n + 1) % compliments.length; setCur(n); setFlip(f => f + 1); seen.add(n); burst(e.clientX, e.clientY, 24) }
  const copy = (t: string) => { void navigator.clipboard?.writeText(t); toast('Copied to clipboard') }
  return (
    <Page id="compliments" title="The Compliment Library" sub="forty-five and counting">
      <div className="mx-auto mb-12 max-w-md text-center">
        <div className="relative mx-auto h-52 [perspective:1000px]">
          <motion.div key={flip} className="preserve3d absolute inset-0" initial={{ rotateY: -180 }} animate={{ rotateY: 0 }} transition={{ duration: 0.9, type: 'spring', damping: 14 }}>
            <div className="glass gloss absolute inset-0 grid place-items-center p-6 backface">{cur === null ? <p className="hand text-3xl" style={{ color: 'var(--accent)' }}>a compliment is waiting…</p> : <p className="serif text-[1.65rem] italic leading-snug">{compliments[cur]}</p>}</div>
          </motion.div>
        </div>
        <div className="mt-5 flex justify-center gap-3"><button className="btn" onClick={give}><Shuffle size={16} />Random compliment</button>{cur !== null && <button className="btn btn-ghost" onClick={() => copy(compliments[cur])}><Copy size={16} />Copy</button>}</div>
        <div className="mt-6"><Counter label="read" n={seen.list.length} total={compliments.length} /></div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
        {compliments.map((c, i) => { const f = on.includes(i); return (
          <div key={i} className="relative h-36 [perspective:800px]">
            <button className="relative h-full w-full" onClick={() => { setOn(o => (o.includes(i) ? o.filter(x => x !== i) : [...o, i])); seen.add(i) }} aria-label={f ? c : `Compliment ${i + 1}`}>
              <motion.div className="preserve3d relative h-full w-full" animate={{ rotateY: f ? 180 : 0 }} transition={{ duration: 0.7 }}>
                <div className="backface glass gloss absolute inset-0 grid place-items-center"><span className="serif text-4xl text-[var(--gold)]">{i + 1}</span></div>
                <div className="backface absolute inset-0 grid place-items-center rounded-3xl p-3 text-center text-white" style={{ transform: 'rotateY(180deg)', background: 'linear-gradient(145deg,#6ea2ee,#2557a7)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.6)' }}><span className="serif text-base italic leading-snug">{c}</span></div>
              </motion.div>
            </button>
            {f && <button aria-label="Copy compliment" onClick={() => copy(c)} className="absolute bottom-1 right-1 z-10 grid h-7 w-7 place-items-center rounded-full bg-white/80 text-[#2557a7]"><Copy size={13} /></button>}
          </div>) })}
      </div>
    </Page>
  )
}

export function WishJar() {
  const pulled = useList<number>('wishPulled')
  const [mine, setMine] = useStore<string[]>('myWishes', [])
  const pool = useMemo(() => [...wishes, ...mine], [mine])
  const [cur, setCur] = useState<string | null>(null), [txt, setTxt] = useState(''), [key, setKey] = useState(0)
  const slips = useMemo(() => Array.from({ length: 16 }, (_, i) => ({ x: 8 + (i % 4) * 22 + (i * 7) % 8, y: 8 + Math.floor(i / 4) * 21 + ((i * 5) % 6), r: (i * 47) % 70 - 35, c: ['#fff7d6', '#ffe1ea', '#dde9ff', '#e8defc'][i % 4] })), [])
  const pull = (e: React.MouseEvent) => { const i = Math.floor(Math.random() * pool.length); setCur(pool[i]); setKey(k => k + 1); if (i < wishes.length) pulled.add(i); burst(e.clientX, e.clientY, 30) }
  return (
    <Page id="wishjar" title="The Wish Jar" sub="pull one out. make one up." narrow>
      <div className="flex flex-col items-center">
        <div className="relative h-[330px] w-[240px]">
          <div className="absolute left-1/2 top-0 z-10 h-9 w-40 -translate-x-1/2 rounded-md" style={{ background: 'linear-gradient(180deg,#f2dfa2,#c8a35a 60%,#9d7a30)', boxShadow: 'inset 0 2px 2px rgba(255,255,255,.7),0 4px 8px rgba(0,0,0,.25)' }} />
          <div className="absolute inset-x-0 bottom-0 top-8 overflow-hidden rounded-b-[70px] rounded-t-[34px] border border-white/90" style={{ background: 'linear-gradient(120deg,rgba(255,255,255,.7),rgba(210,226,252,.35) 40%,rgba(255,255,255,.55))', boxShadow: 'inset 0 0 40px rgba(120,160,230,.35),0 24px 40px -18px rgba(30,70,150,.5)' }}>
            {slips.map((s, i) => <motion.span key={i} className="absolute h-9 w-14 rounded-sm shadow" style={{ left: s.x + '%', top: s.y + '%', rotate: s.r, background: s.c }} animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 3 + (i % 3), delay: i * 0.2 }}><span className="absolute inset-x-1 top-2 h-px bg-[#9db9f5]" /><span className="absolute inset-x-1 top-4 h-px bg-[#9db9f5]" /></motion.span>)}
            {[[20, 30], [70, 55], [40, 78]].map(([x, y], i) => <motion.span key={i} className="absolute h-2.5 w-2.5 rounded-full bg-[#fff6b0] shadow-[0_0_14px_6px_rgba(255,240,150,.8)]" style={{ left: x + '%', top: y + '%' }} animate={{ x: [0, 20, -10, 0], y: [0, -16, 10, 0], opacity: [0.5, 1, 0.6, 1] }} transition={{ repeat: Infinity, duration: 6 + i * 2 }} />)}
            <span className="absolute inset-y-4 left-3 w-3 rounded-full bg-white/60 blur-[2px]" />
          </div>
          <Secret id="firefly-jar" kind="firefly" className="left-[52%] top-[48%]" />
        </div>
        <button className="btn mt-8 text-lg" onClick={pull}><Sparkle size={18} color="#fff" />Pull a wish</button>
        <div className="mt-6 min-h-[140px] w-full max-w-md"><AnimatePresence mode="wait">{cur && <motion.div key={key} initial={{ opacity: 0, y: 80, scale: 0.4, rotate: -20 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: -1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', damping: 12 }} className="paper rounded-sm p-6 text-center"><p className="hand text-[1.7rem] leading-snug text-[#1f46a8]">{cur}</p></motion.div>}</AnimatePresence></div>
        <div className="mt-4"><Counter label="wishes pulled" n={pulled.list.length} total={wishes.length} /></div>
        <R className="glass mt-12 w-full max-w-md p-6 text-center"><h3 className="serif text-2xl font-semibold">Drop in a wish of your own</h3><p className="mb-3 text-sm opacity-70">It stays in the jar on this device. You may pull it out again later.</p>
          <div className="flex gap-2"><input value={txt} onChange={e => setTxt(e.target.value)} maxLength={120} aria-label="Your wish" placeholder="I wish…" className="min-w-0 flex-1 rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-[#0f2550] outline-none focus:ring-2 focus:ring-[#6aa8ff]" /><button className="btn" disabled={!txt.trim()} onClick={() => { setMine(m => [...m, txt.trim()]); setTxt(''); burst(window.innerWidth / 2, 500, 20) }}><Plus size={16} />Add</button></div>
          {mine.length > 0 && <p className="mt-3 text-sm opacity-70">{mine.length} of your own wish{mine.length > 1 ? 'es are' : ' is'} in the jar.</p>}</R>
      </div>
    </Page>
  )
}
