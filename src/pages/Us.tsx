import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, CloudFog, CloudLightning, Drama, Leaf, Moon, Plus, RotateCcw, Sun, Utensils, Zap, type LucideIcon } from 'lucide-react'
import { Page, R, Counter } from '../components/Page'
import { Frame } from '../components/Frames'
import { Secret } from '../components/Secret'
import { Photo } from '../components/Photo'
import { Bud, Lily } from '../components/Lily'
import { Sparkle } from '../components/Deco'
import { burst } from '../components/Glitter'
import { timeline } from '../data/content'
import { rules } from '../data/content'
import { useStore } from '../lib/store'
import { useUI } from '../lib/ui'

const CHAT: { w: 'her' | 'me'; t: string; m: string }[] = [
  { w: 'her', t: '11:48 PM', m: 'Five minutes only, okay?' }, { w: 'me', t: '11:49 PM', m: 'Okay. Five minutes.' }, { w: 'her', t: '12:30 AM', m: 'Wait, one more thing…' }, { w: 'me', t: '1:15 AM', m: 'Did we just discuss ice cream, philosophy and the moon?' },
  { w: 'her', t: '2:02 AM', m: 'Yes. Anyway, as I was saying…' }, { w: 'me', t: '2:47 AM', m: 'How is it already almost 3?' }, { w: 'her', t: '3:10 AM', m: 'Time is fake. Continue.' }, { w: 'me', t: '3:41 AM', m: 'Your side of the story is always longer.' },
  { w: 'her', t: '4:05 AM', m: 'Because my side is better.' }, { w: 'me', t: '4:30 AM', m: 'Fair.' }, { w: 'her', t: '5:12 AM', m: 'Okay, actually sleeping now. Goodnight.' }, { w: 'me', t: '5:13 AM', m: 'Goodnight, PICHI PILLA.' }, { w: 'her', t: '5:14 AM', m: 'One more thing…' },
]
export function Convo() {
  const [plan, setPlan] = useState(5)
  const mins = plan * 37, h = Math.floor(mins / 60), m = mins % 60
  return (
    <Page id="convo" title="Our Endless Conversations" sub="five minutes, they said">
      <div className="relative">
        <div className="relative mx-auto mb-10 h-28 w-28"><div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 35% 35%,#fffbe8,#f2e4b6 70%,#d8c58a)', boxShadow: '0 0 60px 20px rgba(255,245,200,.35)' }} /><span className="absolute left-5 top-6 h-4 w-4 rounded-full bg-[#e0d09a]/70" /><span className="absolute bottom-6 right-7 h-6 w-6 rounded-full bg-[#e0d09a]/60" /><Secret id="moon-convo" kind="moon" className="inset-0 !p-0 opacity-0 !scale-[2.2]" /></div>
        <p className="mx-auto mb-10 max-w-xl text-center text-sm italic opacity-80">A dramatisation of every call we have ever had. Not real messages, just the shape of them.</p>
        <div className="mx-auto max-w-xl space-y-4">
          {CHAT.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: c.w === 'her' ? -40 : 40, scale: 0.9 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true, margin: '-30px' }} transition={{ type: 'spring', damping: 16 }} className={`flex flex-col ${c.w === 'her' ? 'items-start' : 'items-end'}`}>
              <span className="mb-1 text-[.68rem] tracking-widest opacity-60">{c.t}</span>
              <p className="max-w-[80%] rounded-3xl px-5 py-3 text-lg shadow-[0_0_24px_-4px_rgba(150,190,255,.55)]" style={{ background: c.w === 'her' ? 'linear-gradient(150deg,rgba(255,255,255,.95),rgba(214,228,252,.85))' : 'linear-gradient(150deg,#6ea2ee,#2f64b8)', color: c.w === 'her' ? '#0f2550' : '#fff', borderBottomLeftRadius: c.w === 'her' ? 6 : undefined, borderBottomRightRadius: c.w === 'me' ? 6 : undefined }}>{c.m}</p>
            </motion.div>))}
        </div>
        <div className="mx-auto mt-16 grid max-w-4xl items-center gap-8 md:grid-cols-2">
          <div className="glass p-6 text-center"><h3 className="serif text-2xl font-semibold">The Call-Length Calculator</h3><p className="mt-1 text-sm opacity-80">How long we planned to talk</p>
            <div className="my-4 flex justify-center gap-2">{[5, 10, 15, 30].map(v => <button key={v} className="chip" data-on={plan === v} onClick={() => setPlan(v)}>{v} min</button>)}</div>
            <p className="text-sm opacity-80">How long we actually talked</p><p className="serif text-5xl font-semibold">{h}h {m}m</p><p className="hand text-2xl" style={{ color: 'var(--accent)' }}>…plus one more thing.</p></div>
          <div className="flex justify-center"><Frame n={34} kind="glass" rotate={2} className="w-56" i={2} /></div>
        </div>
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-3">{['Never running out of topics is our only talent.', 'Silly discussions, serious discussions, and the sudden ones in between.', 'Hours pass like minutes, and nobody checks the clock.'].map(t => <R key={t}><div className="glass p-5 text-center"><Sparkle className="mx-auto mb-1" color="#f0dba0" /><p className="serif text-xl italic">{t}</p></div></R>)}</div>
      </div>
    </Page>
  )
}

const STAMPS = ['', 'approved', 'overruled', 'under review']
const STAMP_COL = ['', '#2a8a5a', '#c0394b', '#b8913f']
export function Rulebook() {
  const [st, setSt] = useStore<Record<number, number>>('rules', {})
  const [mine, setMine] = useStore<string[]>('amend', [])
  const [txt, setTxt] = useState('')
  const appr = Object.values(st).filter(v => v === 1).length
  return (
    <Page id="rules" title="PAPA's Rulebook" sub="twenty-five rules. officially.">
      <div className="relative">
        <div className="mb-8 flex items-center justify-center gap-5"><Frame n={29} kind="vintage" rotate={-3} className="w-28 md:w-36" i={1} /><Frame n={30} kind="stamp" rotate={3} className="w-28 md:w-36" i={2} /></div>
        <p className="mx-auto mb-4 max-w-xl text-center opacity-80">Tap a rule to stamp it. Approved, overruled, or under review. The decision is final, until it isn't.</p>
        <div className="mb-8 text-center"><Counter label="approved" n={appr} total={rules.length} /></div>
        <div className="grid gap-4 md:grid-cols-2">
          {rules.map((r, i) => { const s = st[i] ?? 0; return (
            <motion.button key={i} onClick={e => { setSt(p => ({ ...p, [i]: ((p[i] ?? 0) + 1) % 4 })); if (((st[i] ?? 0) + 1) % 4 === 1) burst(e.clientX, e.clientY, 14) }} whileHover={{ y: -3, rotate: i % 2 ? 0.6 : -0.6 }} className="paper relative overflow-hidden rounded-sm p-5 pl-16 text-left" aria-label={`Rule ${i + 1}: ${r}. Stamp: ${STAMPS[s] || 'none'}`}>
              <span className="serif absolute left-4 top-3 text-4xl font-semibold text-[var(--gold)]">{String(i + 1).padStart(2, '0')}</span>
              <span className="serif block text-[1.2rem] leading-snug">{r}</span>
              <AnimatePresence>{s > 0 && <motion.span key={s} initial={{ scale: 2.4, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 0.85, rotate: -12 }} exit={{ opacity: 0 }} transition={{ type: 'spring', damping: 10 }} className="stamp absolute bottom-2 right-3 px-2 py-0.5 text-sm" style={{ color: STAMP_COL[s] }}>{STAMPS[s]}</motion.span>}</AnimatePresence>
              <span className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#8fb2f5] to-transparent opacity-60" />
            </motion.button>) })}
          {mine.map((r, i) => <div key={i} className="paper relative rounded-sm p-5 pl-16"><span className="serif absolute left-4 top-3 text-4xl text-[#7e9ad6]">+{i + 1}</span><span className="serif block text-[1.2rem]">{r}</span><span className="stamp absolute bottom-2 right-3 -rotate-12 px-2 py-0.5 text-sm" style={{ color: '#c0394b' }}>overruled by papa</span></div>)}
        </div>
        <R className="glass mx-auto mt-10 max-w-xl p-6 text-center"><h3 className="serif text-2xl font-semibold">Propose an amendment</h3><p className="mb-3 text-sm opacity-70">All proposals are reviewed with great seriousness. They are then overruled.</p>
          <div className="flex gap-2"><input value={txt} onChange={e => setTxt(e.target.value)} aria-label="New rule" placeholder="Rule: Snacks are a human right" maxLength={90} className="min-w-0 flex-1 rounded-xl border border-white/80 bg-white/70 px-3 py-2 text-[#0f2550] outline-none focus:ring-2 focus:ring-[#6aa8ff]" /><button className="btn" disabled={!txt.trim()} onClick={() => { setMine(m => [...m, txt.trim()]); setTxt('') }}><Plus size={16} />Submit</button></div></R>
        <div className="relative mt-16 h-10"><Secret id="rule-26" kind="seal" className="left-1/2 -translate-x-1/2 !scale-75" /></div>
      </div>
    </Page>
  )
}

export function Timeline() {
  const { find } = useUI()
  return (
    <Page id="timeline" title="How It Happened" sub="a short friendship, a long timeline" narrow>
      <div className="relative">
        <div className="absolute bottom-0 left-4 top-0 w-[3px] rounded-full md:left-1/2 md:-translate-x-1/2" style={{ background: 'linear-gradient(180deg,#8fb2f5,#c8a35a,#cdc6f0)' }} />
        {timeline.map((t, i) => (
          <R key={t.t} x={i % 2 ? 40 : -40} className="relative mb-12 pl-12 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
            <span className="absolute left-4 top-3 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full text-white shadow-lg md:left-1/2" style={{ background: 'linear-gradient(160deg,#e5c981,#b8913f)' }}><Lily v="white" size={22} spots={false} /></span>
            <div className={`glass gloss p-5 ${i % 2 ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}`}><p className="text-[.65rem] uppercase tracking-[.3em] opacity-60">chapter {i + 1}</p><h3 className="serif text-2xl font-semibold">{t.t}</h3><p className="mt-1 opacity-85">{t.d}</p></div>
            <div className={`mt-4 w-40 md:mt-0 ${i % 2 ? 'md:col-start-1 md:row-start-1 md:ml-auto' : 'md:col-start-2'}`}><Frame n={t.p} kind={(['polaroid', 'glass', 'vintage', 'arch'] as const)[i % 4]} rotate={i % 2 ? 3 : -3} i={i} /></div>
          </R>))}
        <div className="relative z-10 mt-6 text-center"><button aria-label="A lily bud that has not bloomed yet" onClick={() => find('bud-timeline')} className="glow-pulse inline-block transition hover:scale-110"><Bud size={34} /></button><p className="script text-3xl" style={{ color: 'var(--accent)' }}>to be continued…</p></div>
      </div>
    </Page>
  )
}

type K = 'prof' | 'troub' | 'sweet' | 'cozy'
const Q: { q: string; o: [string, K][] }[] = [
  { q: "It's 11 PM. What are you doing?", o: [['Planning tomorrow in careful detail', 'prof'], ['Dramatically narrating my day to PAPA', 'troub'], ['Checking that everyone reached home safely', 'sweet'], ['In bed with snacks, listening to a long story', 'cozy']] },
  { q: 'Someone says something truly silly.', o: [['Politely correct them', 'prof'], ['Top it with something sillier', 'troub'], ['Laugh and encourage them', 'sweet'], ['Smile quietly and let it be', 'cozy']] },
  { q: 'Your ideal ice cream situation?', o: [['One refined scoop, perfect flavour', 'prof'], ['Three scoops. Extra toppings. No questions.', 'troub'], ['Share it with a friend', 'sweet'], ['In a blanket, with a movie', 'cozy']] },
  { q: 'Your "hmph" mostly means…', o: [['I have a point and I will prove it', 'prof'], ['I am winning and you know it', 'troub'], ['I am secretly worried', 'sweet'], ['I am tired but still listening', 'cozy']] },
  { q: 'A friend is feeling low. You…', o: [['Offer a clear plan', 'prof'], ['Distract them with chaos', 'troub'], ['Send the warmest message you can write', 'sweet'], ['Listen for as long as it takes', 'cozy']] },
  { q: 'Your secret superpower is…', o: [['Logic', 'prof'], ['Chaos, but charming', 'troub'], ['Kindness', 'sweet'], ['Patience', 'cozy']] },
]
const RES: Record<K, { t: string; d: string; n: number }> = {
  prof: { t: 'Professor PICHI PILLA', d: 'Today you are calm, composed and slightly too correct. You have a plan, a backup plan, and a raised eyebrow ready. Please remember to eat something.', n: 16 },
  troub: { t: 'The Cutest Troublemaker', d: 'Today you are chaos in a very nice outfit. Jokes at full power, rules negotiable, ice cream mandatory. Proceed with snacks and a sense of humour.', n: 19 },
  sweet: { t: 'The Sweet Storm', d: 'Today you are softer than you pretend. Gentle, caring, quietly checking on everyone. The attitude is still there, but it is wearing a cardigan.', n: 23 },
  cozy: { t: 'The Cozy Listener', d: 'Today you are a warm blanket with opinions. Patient, calm, ready for a three-hour phone call. Nobody leaves your company feeling worse.', n: 26 },
}
export function Quiz() {
  const [i, setI] = useState(0), [sc, setSc] = useState<Record<K, number>>({ prof: 0, troub: 0, sweet: 0, cozy: 0 })
  const done = i >= Q.length
  const top = (Object.entries(sc) as [K, number][]).sort((a, b) => b[1] - a[1])[0][0]
  return (
    <Page id="quiz" title="Which PICHI PILLA Are You Today?" sub="a very scientific quiz" narrow>
      <div className="glass relative min-h-[380px] p-6 md:p-9">
        <div className="mb-5 flex justify-center gap-2">{Q.map((_, k) => <span key={k} className={`h-2 w-8 rounded-full ${k < i ? 'bg-[#c8a35a]' : k === i ? 'bg-[#4a82d6]' : 'bg-[#9db9f5]/40'}`} />)}</div>
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
              <h2 className="serif mb-6 text-center text-3xl font-semibold">{Q[i].q}</h2>
              <div className="grid gap-3">{Q[i].o.map(([t, k]) => <button key={t} className="btn btn-ghost !justify-start !rounded-2xl text-left" onClick={e => { setSc(s => ({ ...s, [k]: s[k] + 1 })); setI(i + 1); burst(e.clientX, e.clientY, 12) }}>{t}</button>)}</div>
            </motion.div>
          ) : (
            <motion.div key="res" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center" onAnimationComplete={() => burst(window.innerWidth / 2, 300, 40)}>
              <p className="script text-3xl" style={{ color: 'var(--accent)' }}>today you are…</p>
              <h2 className="serif title-shine mb-4 text-4xl font-semibold md:text-5xl">{RES[top].t}</h2>
              <div className="mx-auto mb-4 w-40"><Photo n={RES[top].n} open={false} ratio="1/1" className="rounded-full border-4 border-white shadow-xl" /></div>
              <p className="serif mx-auto max-w-md text-xl italic">{RES[top].d}</p>
              <button className="btn mt-6" onClick={() => { setI(0); setSc({ prof: 0, troub: 0, sweet: 0, cozy: 0 }) }}><RotateCcw size={16} />Take it again</button>
            </motion.div>)}
        </AnimatePresence>
      </div>
    </Page>
  )
}

const MOODS: { m: string; I: LucideIcon; f: string; ice: number; a: string }[] = [
  { m: 'Sleepy', I: Moon, f: 'Light fog with a high chance of yawning. Replies may arrive in slow motion.', ice: 40, a: 'Do not schedule debates. Send a goodnight message and let her rest.' },
  { m: 'Hungry', I: Utensils, f: 'Severe appetite warnings across all regions. Patience levels dropping rapidly.', ice: 85, a: 'Feed first, talk later. This is not a joke. This is a safety protocol.' },
  { m: 'Annoyed', I: CloudLightning, f: 'Scattered thunder, strict rules, strong side-eye gusts. Visibility: low.', ice: 70, a: 'Say little. Agree often. Offer snacks from a respectful distance.' },
  { m: 'Happy', I: Sun, f: 'Clear skies, wide smiles, and sudden bursts of laughter. Perfect for long calls.', ice: 95, a: 'Take the chance to say anything. Everything is going to be approved today.' },
  { m: 'Hyper', I: Zap, f: 'Rapid winds of random topics, with silly showers expected after midnight.', ice: 90, a: 'Hold on. Enjoy the ride. Do not attempt to steer the conversation.' },
  { m: 'Thoughtful', I: CloudFog, f: 'Calm, quiet, with a mist of deep thoughts. Wisdom likely by evening.', ice: 55, a: 'Ask one good question. Then listen. She will give you a lecture worth keeping.' },
  { m: 'Dramatic', I: Drama, f: 'Theatrical clouds with dramatic pauses. Oscar-worthy sighs expected.', ice: 80, a: 'Applaud quietly. Never interrupt the performance.' },
  { m: 'Peaceful', I: Leaf, f: 'Soft breezes and gentle sunlight. The rarest and most precious forecast.', ice: 65, a: 'Protect this mood at all costs. Speak softly. Be a lily.' },
]
export function Forecast() {
  const [i, setI] = useState(3)
  const m = MOODS[i], Icon = m.I
  return (
    <Page id="forecast" title="The Mood Forecast" sub="live from the Anusha weather desk" narrow>
      <div className="mb-6 flex flex-wrap justify-center gap-2">{MOODS.map((x, k) => <button key={x.m} className="chip" data-on={i === k} onClick={() => setI(k)}>{x.m}</button>)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 24, rotateX: -15 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -16 }} className="glass gloss relative overflow-hidden p-8 text-center">
          <motion.div animate={{ rotate: [0, 6, -6, 0], y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="mx-auto mb-3 grid h-24 w-24 place-items-center rounded-full text-white shadow-xl" style={{ background: 'linear-gradient(160deg,#8db8ff,#2557a7)' }}><Icon size={46} /></motion.div>
          <p className="text-[.7rem] uppercase tracking-[.3em] opacity-60">today's mood</p><h2 className="serif text-5xl font-semibold">{m.m}</h2>
          <p className="serif mx-auto mt-3 max-w-md text-xl italic">{m.f}</p>
          <div className="mx-auto my-5 max-w-xs"><div className="mb-1 flex justify-between text-sm"><span>Chance of ice cream</span><span>{m.ice}%</span></div><div className="h-2.5 overflow-hidden rounded-full bg-[#9db9f5]/35"><motion.div className="h-full rounded-full bg-gradient-to-r from-[#8fb2f5] to-[#c8a35a]" initial={{ width: 0 }} animate={{ width: m.ice + '%' }} transition={{ duration: 1 }} /></div></div>
          <p className="hand text-2xl" style={{ color: 'var(--accent)' }}><Check className="mr-1 inline" size={18} />PAPA's advice: {m.a}</p>
        </motion.div>
      </AnimatePresence>
    </Page>
  )
}
