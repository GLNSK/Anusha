import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Brain, Feather, Flower2, Smile, Sparkles, MessageCircle, ShieldCheck, Sun, Gavel } from 'lucide-react'
import { Page, R, Words } from '../components/Page'
import { Frame } from '../components/Frames'
import { Secret } from '../components/Secret'
import { Photo } from '../components/Photo'
import { EnvelopeArt } from '../components/Letter'
import { Doodle, Sparkle, Tape } from '../components/Deco'
import { burst } from '../components/Glitter'
import { mini } from '../data/content'
import { introParagraph, letterBefore } from '../data/letters'
import { useUI } from '../lib/ui'

export function SecretWorld() {
  const { go } = useUI()
  return (
    <Page id="secret" title="The Secret World" sub="a little universe, just for you">
      <div className="relative mx-auto max-w-4xl">
        <motion.div className="relative mx-auto w-[min(78vw,340px)]" initial={{ clipPath: 'circle(0% at 50% 50%)', scale: 1.25 }} animate={{ clipPath: 'circle(80% at 50% 50%)', scale: 1 }} transition={{ duration: 2.2, ease: [0.3, 0.7, 0.2, 1], delay: 0.5 }}>
          <div className="rounded-t-[999px] rounded-b-3xl border border-[var(--gold)]/70 bg-white/70 p-2.5 shadow-[0_30px_60px_-20px_rgba(15,37,80,.55)]">
            <Photo n={1} eager ratio="3/4" className="rounded-t-[999px] rounded-b-2xl" />
          </div>
          <motion.span className="absolute inset-0 rounded-3xl" initial={{ opacity: 0.9 }} animate={{ opacity: 0 }} transition={{ duration: 2.4, delay: 1 }} style={{ background: 'linear-gradient(100deg,transparent 30%,rgba(255,255,255,.9) 50%,transparent 70%)' }} />
          <Secret id="butterfly-intro" kind="butterfly" className="-right-8 top-6" />
          <Sparkle className="absolute -left-4 top-10" size={26} /><Sparkle className="absolute -right-2 bottom-16" size={18} color="#e5c981" />
        </motion.div>
        <div className="mt-10 text-center">
          <p className="script text-5xl md:text-7xl" style={{ color: 'var(--accent)' }}><Words text="Hey PICHI PILLA!" delay={2} /></p>
          <p className="serif mt-2 text-2xl italic md:text-3xl"><Words text="Someone has secretly created a little universe just for you." delay={2.6} /></p>
        </div>
      </div>
      <R className="relative mx-auto mt-16 grid max-w-5xl items-center gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="relative mx-auto h-[330px] w-full max-w-[340px]">
          <Frame n={2} kind="polaroid" rotate={-7} className="absolute left-0 top-0 w-[56%]" deco="tape" />
          <Frame n={3} kind="glass" rotate={5} className="absolute right-0 top-10 w-[50%]" deco="butterfly" />
          <Frame n={4} kind="vintage" rotate={-2} className="absolute bottom-0 left-[18%] w-[52%]" deco="clip" />
        </div>
        <div className="glass gloss p-7 md:p-9">
          <p className="mb-2 text-[.7rem] uppercase tracking-[.35em] opacity-60">a small introduction</p>
          <p className="serif text-[1.25rem] leading-[1.75] md:text-[1.4rem]">{introParagraph}</p>
        </div>
      </R>
      <R className="mx-auto mt-14 max-w-2xl">
        <div className="glass p-6 text-center">
          <Sparkles className="mx-auto mb-2" style={{ color: 'var(--gold)' }} />
          <h3 className="serif text-2xl font-semibold">How to explore</h3>
          <p className="mt-2 opacity-80">Open envelopes. Flip cards. Light candles. Tap the butterflies. Click anything that glows: there are <b>22 hidden surprises</b> waiting across thirty chapters, and your secret journal keeps count. Use the floating navigator below to wander freely. Nothing is lost when you leave.</p>
          <button className="btn mt-5" onClick={() => go('letter')}>Begin with the letter</button>
        </div>
      </R>
    </Page>
  )
}

export function LetterBefore() {
  const [open, setOpen] = useState(false)
  const { find } = useUI()
  return (
    <Page id="letter" title="A Letter Before Everything" sub="tap the envelope" narrow>
      <div className="relative">
        <div className="mx-auto flex justify-center">
          <motion.button aria-label={open ? 'Envelope opened' : 'Open the envelope'} className="relative" onClick={() => { setOpen(true); burst(window.innerWidth / 2, 380, 40) }} whileHover={{ scale: open ? 1 : 1.05, rotate: open ? 0 : -1 }} animate={{ y: open ? 20 : [0, -8, 0] }} transition={open ? {} : { repeat: Infinity, duration: 3.5 }}>
            <EnvelopeArt style="vintage" open={open} w={300} />
            {!open && <p className="script mt-4 text-center text-3xl" style={{ color: 'var(--accent)' }}>tap me</p>}
          </motion.button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: 140, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.3, delay: 0.5, type: 'spring', damping: 18 }} className="paper relative mx-auto mt-4 rounded-sm px-7 py-10 md:px-12">
              <Tape className="-top-3 left-10 -rotate-6" />
              <button aria-label="Wax seal" onClick={() => find('seal-letter')} className="absolute -top-5 right-8 z-10 grid h-12 w-12 place-items-center rounded-full text-white shadow-lg transition hover:scale-110" style={{ background: 'radial-gradient(circle at 35% 30%,#4a7fd6,#1f4a94 60%,#0b1d44)' }}><Feather size={18} /></button>
              <div className="float-right -mr-3 mb-3 ml-5 w-32 rotate-3 bg-white p-1.5 pb-5 shadow-lg md:w-40"><Photo n={5} natural ratio="4/5" /></div>
              {letterBefore.map((p, i) => <motion.p key={i} initial={{ opacity: 0, filter: 'blur(5px)' }} animate={{ opacity: 1, filter: 'blur(0)' }} transition={{ delay: 1.6 + i * 1.1, duration: 1 }} className={`mb-4 ${i === 0 || i === letterBefore.length - 1 ? 'hand text-3xl text-[#1f46a8]' : 'serif text-[1.25rem] leading-[1.75]'}`}>{p}</motion.p>)}
              <Doodle kind="swirl" className="mx-auto mt-2 text-[#8fb2f5]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Page>
  )
}

const TRAIT_ICONS = [Brain, Smile, Flower2, Gavel, Sparkles, ShieldCheck, Sun, MessageCircle]
export function Meet() {
  const [flip, setFlip] = useState<number[]>([])
  return (
    <Page id="meet" title="Meet the Girl Called Anusha" sub="a portrait in contradictions">
      <div className="relative">
        <Secret id="star-meet" className="right-4 -top-4" />
        <R className="mb-12 text-center"><p className="serif text-3xl italic leading-snug md:text-5xl"><Words text="Mature, but childish. Smart, but silly. Sweet, but occasionally strict." /></p><p className="mt-3 opacity-70">(hover or tap the pairs below)</p></R>
        <div className="mx-auto mb-16 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-3">
          {mini.meet.map(([a, b], i) => (
            <button key={a} aria-label={`${a} ${b}`} onClick={() => setFlip(f => (f.includes(i) ? f.filter(x => x !== i) : [...f, i]))} onMouseEnter={() => setFlip(f => (f.includes(i) ? f : [...f, i]))} className="relative h-28 [perspective:800px]">
              <motion.div className="preserve3d relative h-full w-full" animate={{ rotateX: flip.includes(i) ? 180 : 0 }} transition={{ duration: 0.7, type: 'spring', damping: 16 }}>
                <div className="backface glass absolute inset-0 grid place-items-center"><span className="serif text-3xl font-semibold">{a}</span></div>
                <div className="backface absolute inset-0 grid place-items-center rounded-3xl text-white" style={{ transform: 'rotateX(180deg)', background: 'linear-gradient(140deg,#6ea2ee,#2557a7)', boxShadow: '0 14px 30px -10px rgba(37,87,167,.6),inset 0 1px 0 rgba(255,255,255,.6)' }}><span className="script text-3xl">{b}</span></div>
              </motion.div>
            </button>))}
        </div>
        <div className="relative mb-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[6, 7, 8, 9].map((n, i) => <Frame key={n} n={n} kind={(['polaroid', 'arch', 'glass', 'oval'] as const)[i]} rotate={[-3, 2, -2, 3][i]} i={i} className={i % 2 ? 'md:mt-10' : ''} delay={i * 0.1} />)}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {mini.traits.map(([t, d], i) => { const I = TRAIT_ICONS[i]; return (
            <R key={t} delay={(i % 2) * 0.1}><div className="glass gloss flex gap-4 p-5"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-white shadow-lg" style={{ background: 'linear-gradient(160deg,#6ea2ee,#2557a7)' }}><I size={22} /></span><div><h3 className="serif text-2xl font-semibold">{t}</h3><p className="opacity-80">{d}</p></div></div></R>) })}
        </div>
      </div>
    </Page>
  )
}

const SIDES = [
  { t: 'Mature', p: 'The calm one. The one who listens first, thinks second, speaks third, and is usually right on all three. She handles real things with real steadiness, and never makes it look like effort.', n: 10 },
  { t: 'Childish', p: 'Appears after hours, in comfortable company. Makes funny noises, invents words, sulks in the cutest way, and gets excited about the smallest things. Absolutely protected and deeply loved.', n: 12 },
  { t: 'Sweet', p: 'Hidden behind a very good attitude. Visible only in details: the way she asks if you reached home, the careful way she words an honest opinion, the way she remembers.', n: 23 },
  { t: 'Strict', p: 'She has rules. They are sensible. They are also non-negotiable. Even when she is being bossy, there is usually a good reason, and a good argument ready.', n: 3 },
  { t: 'Smart', p: 'Fast, sharp, observant. She picks up on things before they are said and explains complicated ideas so simply that you forget they were difficult.', n: 16 },
  { t: 'Supportive', p: 'She is the friend who celebrates your small wins, tells you the truth gently, and stays on the line while you work up the courage. Reliable in the way mountains are reliable.', n: 26 },
  { t: 'Positive', p: 'Not the loud, forced kind. The practical kind. She finds the next good thing and hands it to you, wrapped in a joke.', n: 18 },
  { t: 'Talkative', p: 'An entire phone call is a short story with her. She can talk about everything, then about nothing, then circle back and add a footnote. We would not have it any other way.', n: 14 },
  { t: 'Silly (with me)', p: 'The special edition. Mature with everyone, wonderfully ridiculous with me. I do not know what I did to earn it, but I am keeping it.', n: 36 },
]
export function Sides() {
  const [i, setI] = useState(0)
  const s = SIDES[i]
  return (
    <Page id="sides" title="Her Many Sides" sub="an editorial in nine parts">
      <Secret id="sticker-sides" kind="sticker" className="right-2 top-0" />
      <div className="mb-8 flex flex-wrap justify-center gap-2">{SIDES.map((x, k) => <button key={x.t} className="chip" data-on={i === k} onClick={() => setI(k)}>{x.t}</button>)}</div>
      <div className="glass relative overflow-hidden p-5 md:p-10">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.5 }} className="grid items-center gap-8 md:grid-cols-[.9fr_1.1fr]" drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, d) => { if (d.offset.x < -60) setI(v => (v + 1) % SIDES.length); else if (d.offset.x > 60) setI(v => (v + SIDES.length - 1) % SIDES.length) }}>
              <div className="relative mx-auto w-full max-w-[320px]"><Frame n={s.n} kind="arch" rotate={0} deco="butterfly" i={i} caption={s.t} hideCaption /><span className="serif absolute -left-4 -top-6 text-[7rem] font-semibold leading-none text-[var(--gold)]/60">{String(i + 1).padStart(2, '0')}</span></div>
              <div><p className="script text-3xl" style={{ color: 'var(--accent)' }}>side no. {i + 1}</p><h2 className="serif mb-3 text-5xl font-semibold md:text-6xl">{s.t}</h2><p className="serif text-[1.3rem] leading-[1.75] md:text-[1.45rem]">{s.p}</p>
                <div className="mt-6 flex gap-3"><button className="btn btn-ghost" onClick={() => setI(v => (v + SIDES.length - 1) % SIDES.length)}>Previous</button><button className="btn" onClick={() => setI(v => (v + 1) % SIDES.length)}>Next side</button></div></div>
            </motion.div>
          </AnimatePresence>
      </div>
      <p className="mt-6 text-center opacity-70">All nine, and counting. Nobody has ever managed to pick a favourite.</p>
    </Page>
  )
}
