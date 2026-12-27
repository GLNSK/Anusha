import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Brain, Send } from 'lucide-react'
import { Page, R, Words } from '../components/Page'
import { Frame } from '../components/Frames'
import { Secret } from '../components/Secret'
import { Photo } from '../components/Photo'
import { Butterfly } from '../components/Butterfly'
import { Lily } from '../components/Lily'
import { Doodle, Sparkle, Tape } from '../components/Deco'
import { burst } from '../components/Glitter'
import { admire } from '../data/letters'
import { pick, useUI } from '../lib/ui'

export function Admire() {
  const photos = [15, 17, 20, 25]
  return (
    <Page id="admire" title="Things I Admire About You" sub="long-form, sincere, and true" narrow>
      <div className="relative space-y-14">
        <Secret id="star-admire" className="-right-2 top-1/3" />
        {admire.map((a, i) => (
          <R key={a.t} x={i % 2 ? 40 : -40} y={10}>
            <article className={`glass gloss relative p-6 md:p-9 ${i % 2 ? 'md:ml-12' : 'md:mr-12'}`}>
              <span className="serif absolute -top-9 left-4 text-[6rem] font-semibold leading-none text-[var(--gold)]/45">{String(i + 1).padStart(2, '0')}</span>
              {i % 2 === 0 && <div className="mb-4 w-36 float-right ml-5 rotate-3 md:w-44"><Frame n={photos[i / 2]} kind={(['polaroid', 'glass', 'vintage', 'tape'] as const)[i / 2]} i={i} /></div>}
              <h2 className="serif relative text-3xl font-semibold md:text-4xl">{a.t}</h2><Doodle kind="underline" className="text-[var(--gold)]" />
              <p className="serif mt-2 text-[1.2rem] leading-[1.8] md:text-[1.3rem]"><span className="serif float-left mr-2 text-6xl leading-[.8] text-[var(--accent)]">{a.p[0]}</span>{a.p.slice(1)}</p>
              <div className="clear-both" />
            </article>
          </R>))}
      </div>
    </Page>
  )
}

const SMART_LINES = ['Observation: she predicted the ending of the story before the story began.', 'Observation: she explained something difficult in two sentences and then ate a biscuit.', 'Observation: she says "I might be wrong" only when she is not.', 'Observation: she reads people better than most people read books.', 'Observation: her "hmm" has analytical depth.', 'Observation: asked a question that changed the whole conversation, then went back to being silly.']
export function Smart() {
  const [t, setT] = useState<string | null>(null)
  const bars: [string, number][] = [['Intelligence', 100], ['Maturity', 96], ['Silliness (with PAPA)', 100], ['Attitude', 97], ['Patience (for my random topics)', 99], ['Snack requirement', 100]]
  return (
    <Page id="smart" title="A Little Too Smart" sub="the brain behind the attitude">
      <div className="relative">
        <R className="mx-auto mb-14 max-w-3xl text-center"><p className="serif text-3xl italic leading-snug md:text-5xl"><Words text="She is the kind of smart that does not need to prove it, and somehow always does." /></p></R>
        <div className="mx-auto mb-16 grid max-w-5xl gap-5 md:grid-cols-[1.3fr_1fr]">
          <Frame n={16} kind="gold" rotate={-1} className="md:row-span-2" i={1} />
          <Frame n={17} kind="glass" rotate={2} i={2} />
          <Frame n={18} kind="polaroid" rotate={-2} i={3} />
        </div>
        <R className="glass mx-auto mb-14 max-w-2xl p-7">
          <h3 className="serif mb-4 text-center text-3xl font-semibold">The scientific measurements</h3>
          {bars.map(([n, v], i) => <div key={n} className="mb-3"><div className="mb-1 flex justify-between text-sm"><span>{n}</span><span className="serif">{v === 100 ? '100%' : v + '%'}{i === 2 ? ' (and rising)' : ''}</span></div><div className="h-2.5 overflow-hidden rounded-full bg-[#9db9f5]/35"><motion.div className="h-full rounded-full bg-gradient-to-r from-[#6ea2ee] via-[#8fb2f5] to-[#c8a35a]" initial={{ width: 0 }} whileInView={{ width: v + '%' }} viewport={{ once: true }} transition={{ duration: 1.4, delay: i * 0.12 }} /></div></div>)}
        </R>
        <div className="mb-14 text-center">
          <button className="btn" onClick={e => { setT(pick(SMART_LINES.filter(x => x !== t))); burst(e.clientX, e.clientY, 24) }}><Brain size={18} />Consult the brain</button>
          <div className="mx-auto mt-5 min-h-[90px] max-w-xl"><AnimatePresence mode="wait">{t && <motion.p key={t} initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0)' }} exit={{ opacity: 0 }} className="hand text-3xl text-[#1f46a8]">{t}</motion.p>}</AnimatePresence></div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">{['She notices what other people miss.', 'She makes complicated things sound simple.', 'She asks the question that changes the room.'].map((s, i) => <R key={s} delay={i * 0.1}><div className="glass gloss p-6 text-center"><Sparkle className="mx-auto mb-2" color="#c8a35a" /><p className="serif text-xl italic">{s}</p></div></R>)}</div>
      </div>
    </Page>
  )
}

export function Trouble() {
  const [meter, setMeter] = useState(0), [shake, setShake] = useState(false)
  const charges = ['Excessive cuteness in a public place', 'Unauthorised sarcasm', 'Dramatic pause violation', 'Suspicious smiling during serious talk', 'Stealing the last topic of conversation']
  const photos: [number, string][] = [[19, 'EXHIBIT A'], [20, 'EXHIBIT B'], [21, 'EXHIBIT C'], [22, 'EXHIBIT D']]
  return (
    <Page id="trouble" title="The Cutest Troublemaker" sub="case files on a silly suspect">
      <div className="relative">
        <Secret id="sticker-trouble" kind="sticker" className="-right-2 top-24" />
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg opacity-80">The accused is known to be mature, intelligent and calm in public. In private, with a specific friend, she turns out to be wonderfully silly. The following evidence has been collected, with affection, for the record.</p>
        <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {photos.map(([n, l], i) => (
            <R key={n} delay={i * 0.08}><div className="relative"><Frame n={n} kind="polaroid" rotate={[-4, 3, -2, 4][i]} caption={l} i={i} deco={i % 2 ? 'clip' : 'tape'} />
              <span className="stamp pointer-events-none absolute -bottom-3 -right-1 rotate-[-12deg] border-[#c0394b] px-2 py-0.5 text-xs text-[#c0394b]" style={{ borderColor: '#c0394b' }}>{['guilty', 'cute', 'smug', 'silly'][i]}</span></div></R>))}
        </div>
        <R className="glass mx-auto mb-14 max-w-xl p-7"><h3 className="serif mb-4 text-center text-3xl font-semibold">Charges</h3><ol className="space-y-2">{charges.map((c, i) => <li key={c} className="flex gap-3"><span className="serif text-[var(--gold)]">{i + 1}.</span>{c}</li>)}</ol><p className="mt-5 text-center font-medium">Sentence: one ice cream, to be served immediately.</p></R>
        <div className={`glass mx-auto max-w-md p-6 text-center ${shake ? 'shake' : ''}`}>
          <h3 className="serif mb-1 text-2xl font-semibold">Troublemaker Meter</h3>
          <div className="mx-auto my-4 h-4 overflow-hidden rounded-full bg-[#9db9f5]/35"><motion.div className="h-full bg-gradient-to-r from-[#8fb2f5] to-[#c0394b]" animate={{ width: meter + '%' }} /></div>
          <p className="hand mb-3 text-2xl text-[#27458f]">{meter < 30 ? 'Looks innocent…' : meter < 70 ? 'Something suspicious is happening.' : meter < 100 ? 'Danger. Extreme cuteness.' : 'MAXIMUM TROUBLE. Evacuate with snacks.'}</p>
          <button className="btn" onClick={() => { setMeter(m => (m >= 100 ? 0 : Math.min(100, m + 20))); setShake(true); setTimeout(() => setShake(false), 500) }}>{meter >= 100 ? 'Calm her down (reset)' : 'Poke the troublemaker'}</button>
        </div>
        <Butterfly size={50} species="lilac" className="absolute -left-2 top-40 hidden md:block" />
      </div>
    </Page>
  )
}

export function Softer() {
  const { find, toast } = useUI()
  const lastTap = useRef(0)
  const tap = () => { const n = Date.now(); if (n - lastTap.current < 900) { find('photo-softer'); lastTap.current = 0 } else { lastTap.current = n; toast('Something is tucked behind this photograph… tap again') } }
  return (
    <Page id="softer" title="The Softer Side" sub="sweet, with excellent boundaries" narrow>
      <div className="relative">
        <R className="mb-12 text-center"><Lily v="blush" size={90} className="mx-auto" /><p className="serif mt-4 text-3xl italic leading-snug md:text-4xl">Under the attitude, there is a very soft heart. She would deny it. I have evidence.</p></R>
        <div className="mx-auto mb-14 grid max-w-xl grid-cols-2 gap-5">
          <Frame n={23} kind="arch" rotate={-2} i={4} /><div className="mt-10"><Frame n={24} kind="oval" rotate={3} i={5} /></div>
        </div>
        {[
          'She is sweet in the quietest ways. She does not announce it. It appears as a question: did you eat, did you get home, are you feeling better? These are tiny things, but they add up to a person who makes you feel looked after.',
          'Her softness is not weakness. She knows exactly what she will and will not accept, and she says so kindly. That is a rare thing: kindness with boundaries. It makes her trustworthy, and it makes her kindness worth having.',
          'When someone is struggling, her voice changes. The sarcasm goes quiet, the humour gets gentle, and she just stays. No lecture, no hurry. I have been on the receiving end of that, and I will not forget it.',
        ].map((t, i) => <R key={i}><p className="serif mb-8 text-[1.3rem] leading-[1.85] md:text-[1.45rem]">{t}</p></R>)}
        <R className="relative mx-auto mt-14 w-60 rotate-2"><div className="relative cursor-pointer" onClick={tap} role="button" aria-label="A photograph with something behind it" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') tap() }}><div className="bg-white p-2 pb-8 shadow-2xl"><Photo n={25} open={false} natural ratio="4/5" /><p className="hand mt-1 text-center text-xl text-[#27458f]">tap me twice</p></div><Tape className="-top-2 left-1/2 -translate-x-1/2" /><Sparkle className="absolute -right-3 -top-3" size={24} /></div></R>
      </div>
    </Page>
  )
}

const REPL = ['I am listening.', 'Go on. I am not going anywhere.', 'That sounds heavy. Thank you for saying it.', 'You do not have to fix it tonight.', 'That makes sense. You are allowed to feel it.', 'I am glad you told me.']
export function Listener() {
  const [txt, setTxt] = useState(''), [rep, setRep] = useState<string | null>(null)
  return (
    <Page id="listener" title="The Girl Who Listens" sub="comfort has a voice" narrow>
      <div className="relative">
        <Secret id="ear-listener" kind="ear" className="-right-1 top-0" />
        <div className="mb-10 flex h-20 items-end justify-center gap-1" aria-hidden>{Array.from({ length: 31 }, (_, i) => <motion.span key={i} className="w-1.5 rounded-full bg-gradient-to-t from-[#4a82d6] to-[#c8a35a]" animate={{ height: [8, 20 + ((i * 17) % 50), 10] }} transition={{ repeat: Infinity, duration: 1.4 + (i % 5) * 0.2, delay: i * 0.05 }} />)}</div>
        <R className="mb-12 text-center"><p className="serif text-3xl italic leading-snug md:text-4xl">Some people hear you. She listens.</p></R>
        <div className="mx-auto mb-12 flex items-center justify-center gap-5"><Frame n={26} kind="glass" rotate={-2} className="w-40 md:w-52" i={6} /><Frame n={28} kind="polaroid" rotate={3} className="w-36 md:w-48" i={7} /></div>
        {[['She waits.', 'She lets the silence finish before she answers. It means that what you said was important enough to be thought about.'], ['She remembers.', 'She brings up the thing you mentioned last week and asks how it went. That is not a skill. That is care, in its most practical form.'], ['She stays.', 'Long calls, short calls, calls that have no topic. She stays until you are laughing again, and never makes you feel it took too long.']].map(([h, p], i) => <R key={h} delay={i * 0.1}><div className="glass gloss mb-5 p-6"><h3 className="serif text-3xl font-semibold">{h}</h3><p className="serif text-[1.2rem] leading-[1.8] opacity-90">{p}</p></div></R>)}
        <R className="glass mx-auto mt-12 max-w-xl p-6 text-center">
          <h3 className="serif text-2xl font-semibold">Now it is your turn to be heard</h3>
          <p className="mb-3 text-sm opacity-70">Type anything. It is not saved or sent anywhere. It is just for you.</p>
          <textarea value={txt} onChange={e => setTxt(e.target.value)} rows={3} aria-label="Say something" placeholder="Today I feel…" className="w-full rounded-xl border border-white/80 bg-white/70 p-3 text-[#0f2550] outline-none focus:ring-2 focus:ring-[#6aa8ff]" />
          <button className="btn mt-3" disabled={!txt.trim()} onClick={e => { setRep(pick(REPL)); setTxt(''); burst(e.clientX, e.clientY, 20) }}><Send size={16} />Tell it to the lantern</button>
          <AnimatePresence>{rep && <motion.p key={rep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="hand mt-4 text-3xl text-[#1f46a8]">{rep}</motion.p>}</AnimatePresence>
        </R>
      </div>
    </Page>
  )
}
