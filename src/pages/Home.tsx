import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, RotateCcw, Trash2, BookOpen } from 'lucide-react'
import { WorldMap } from '../components/Nav'
import { Butterfly } from '../components/Butterfly'
import { Counter, R } from '../components/Page'
import { Divider } from '../components/Deco'
import { ALL, TOTAL } from '../data/photos'
import { SECRETS } from '../data/secrets'
import { VISIBLE } from '../data/chapters'
import { resetAll, useList, useStore } from '../lib/store'
import { useUI } from '../lib/ui'

export function Home({ onReplay }: { onReplay: () => void }) {
  const { go } = useUI()
  const photos = useList<number>('photos'), secrets = useList<string>('secrets'), done = useList<string>('done'), reasons = useList<number>('reasons')
  const [last] = useStore<string>('last', 'secret')
  const [confirm, setConfirm] = useState(false)
  return (
    <div className="relative z-10 mx-auto max-w-5xl px-4 pb-44 pt-20 md:pt-24">
      <header className="text-center">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 12 }} className="mb-2 inline-block"><Butterfly size={86} species="morpho" /></motion.div>
        <p className="script text-4xl" style={{ color: 'var(--accent)' }}>the little world of</p>
        <h1 className="serif title-shine text-6xl font-semibold leading-none md:text-8xl">Anusha</h1>
        <Divider />
        <p className="serif mt-4 text-xl italic md:text-2xl" style={{ color: 'var(--muted)' }}>{TOTAL} pictures. 100 reasons. Countless conversations. One very special PAPA.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn" onClick={() => go(last === 'home' ? 'secret' : last)}><Play size={16} />Continue exploring</button>
          <button className="btn btn-ghost" onClick={onReplay}><BookOpen size={16} />Replay the opening</button>
          <button className="btn btn-ghost" onClick={() => go('cake')}>Straight to the cake</button>
        </div>
      </header>
      <R className="mt-10 flex flex-wrap justify-center gap-3"><Counter label="chapters" n={done.list.length} total={VISIBLE.length} /><Counter label="photographs" n={photos.list.filter(n => ALL.includes(n)).length} total={TOTAL} /><Counter label="reasons" n={reasons.list.length} total={100} /><Counter label="secrets" n={secrets.list.length} total={SECRETS.length} /></R>
      <div className="mt-12"><WorldMap onPick={go} /></div>
      <R className="mt-14 text-center">
        <p className="mb-3 text-sm opacity-70">Your progress is saved on this device.</p>
        {!confirm ? <button className="btn btn-ghost" onClick={() => setConfirm(true)}><Trash2 size={16} />Reset the experience</button> :
          <div className="glass mx-auto inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3"><span>Forget everything found so far?</span><button className="btn" onClick={() => { resetAll(['music']); setConfirm(false); onReplay() }}><RotateCcw size={16} />Yes, reset</button><button className="btn btn-ghost" onClick={() => setConfirm(false)}>Keep it</button></div>}
      </R>
    </div>
  )
}
