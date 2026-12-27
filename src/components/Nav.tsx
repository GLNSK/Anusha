import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, Cake, ChevronLeft, ChevronRight, Compass, Feather, Flower, Flower2, Gavel, Gem, HelpCircle, IceCreamCone, Layers, Leaf, Library, Mail, MailOpen, MessageCircle, Milestone, Paperclip, Quote, ScrollText, Smile, Sparkles, Star, StickyNote, Trophy, Wand2, X, BookOpen, Brain, Ear, CloudSun, FlaskConical, KeyRound, Check, type LucideIcon } from 'lucide-react'
import { CHAPTERS, VISIBLE, WORLDS, chapterById, nextOf, prevOf } from '../data/chapters'
import { SECRETS } from '../data/secrets'
import { useList, useStore } from '../lib/store'
import { useUI } from '../lib/ui'
import { Lily } from './Lily'

const ICONS: Record<string, LucideIcon> = { Camera, Cake, Feather, Flower, Flower2, Gavel, Gem, HelpCircle, IceCreamCone, Layers, Leaf, Library, Mail, MailOpen, MessageCircle, Milestone, Paperclip, Quote, ScrollText, Smile, Sparkles, Star, StickyNote, Trophy, Wand2, BookOpen, Brain, Ear, CloudSun, FlaskConical }
export const Icon = ({ name, size = 18 }: { name: string; size?: number }) => { const I = ICONS[name] ?? Sparkles; return <I size={size} /> }

export function ProgressBar({ route }: { route: string }) {
  const i = VISIBLE.findIndex(c => c.id === route)
  return <div className="fixed inset-x-0 top-0 z-[48] h-[3px] bg-white/30"><motion.div className="h-full bg-gradient-to-r from-[#6ea2ee] via-[#c8a35a] to-[#cdc6f0]" animate={{ width: i < 0 ? '0%' : `${((i + 1) / VISIBLE.length) * 100}%` }} transition={{ duration: 0.8 }} /></div>
}

export function WorldMap({ onPick }: { onPick: (id: string) => void }) {
  const visited = useList<string>('visited'), done = useList<string>('done')
  const [sky] = useStore<boolean>('skyUnlocked', false)
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {WORLDS.map((w, wi) => {
        const cs = CHAPTERS.filter(c => c.world === w.id && (!c.hidden || sky))
        const n = cs.filter(c => done.has(c.id)).length
        return (
          <motion.section key={w.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (wi % 2) * 0.1 }} className={`glass gloss p-5 ${wi === WORLDS.length - 1 ? 'md:col-span-2' : ''}`}>
            <div className="mb-3 flex items-start justify-between gap-3">
              <div><p className="text-[.65rem] uppercase tracking-[.3em] opacity-60">World {wi + 1}</p><h3 className="serif text-2xl font-semibold">{w.name}</h3><p className="script text-xl opacity-80" style={{ color: 'var(--accent)' }}>{w.line}</p></div>
              <div className="flex flex-col items-center"><Lily v={(['white', 'blush', 'blue', 'lav'] as const)[wi % 4]} size={44} spots={false} /><span className="mt-1 text-xs opacity-70">{n}/{cs.length}</span></div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {cs.map(c => (
                <button key={c.id} onClick={() => onPick(c.id)} className="group flex items-center gap-3 rounded-xl bg-white/50 px-3 py-2 text-left transition hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-md" style={{ color: '#0f2550' }}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white shadow" style={{ background: done.has(c.id) ? 'linear-gradient(160deg,#e5c981,#b8913f)' : 'linear-gradient(160deg,#6ea2ee,#2557a7)' }}>{done.has(c.id) ? <Check size={16} /> : <Icon name={c.icon} size={16} />}</span>
                  <span className="min-w-0"><span className="block truncate text-[.92rem] font-medium leading-tight">{c.title}</span><span className="block truncate text-xs opacity-60">{visited.has(c.id) ? c.sub : '· · ·'}</span></span>
                </button>))}
            </div>
          </motion.section>
        )
      })}
    </div>
  )
}

export function Dock({ route, onMap, onHome }: { route: string; onMap: () => void; onHome: () => void }) {
  const { go, journal } = useUI()
  const { list } = useList<string>('secrets')
  const ch = chapterById(route), p = prevOf(route), n = nextOf(route)
  const i = VISIBLE.findIndex(c => c.id === route)
  const r = 15, circ = 2 * Math.PI * r
  return (
    <nav aria-label="Chapter navigator" className="fixed inset-x-0 bottom-3 z-[50] flex justify-center px-3">
      <div className="glass flex items-center gap-1 !rounded-full p-1.5 shadow-2xl">
        <button aria-label="Previous chapter" disabled={!p && route !== 'home'} onClick={() => (p ? go(p.id) : onHome())} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/60 disabled:opacity-30"><ChevronLeft size={20} /></button>
        <button onClick={onMap} aria-label="Open world map" className="flex max-w-[48vw] items-center gap-2 rounded-full px-3 py-1.5 transition hover:bg-white/60 md:max-w-xs">
          <span className="relative grid h-9 w-9 shrink-0 place-items-center"><svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90"><circle cx="20" cy="20" r={r} fill="none" stroke="rgba(120,160,230,.3)" strokeWidth="3" /><circle cx="20" cy="20" r={r} fill="none" stroke="#c8a35a" strokeWidth="3" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - (i < 0 ? 0 : (i + 1) / VISIBLE.length))} style={{ transition: 'stroke-dashoffset .8s' }} /></svg><Compass size={15} /></span>
          <span className="min-w-0 text-left leading-tight"><span className="block truncate text-[.82rem] font-medium">{ch ? ch.title : 'The World Map'}</span><span className="block text-[.65rem] uppercase tracking-widest opacity-60">{i < 0 ? 'explore' : `${i + 1} of ${VISIBLE.length}`}</span></span>
        </button>
        <button aria-label="Secret journal" onClick={journal} className="relative hidden h-10 w-10 place-items-center rounded-full transition hover:bg-white/60 sm:grid"><KeyRound size={18} /><span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#c8a35a] px-1 text-[.6rem] font-semibold text-white">{list.length}</span></button>
        <button aria-label="Next chapter" disabled={!n} onClick={() => n && go(n.id)} className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/60 disabled:opacity-30"><ChevronRight size={20} /></button>
      </div>
    </nav>
  )
}

export function MapOverlay({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (id: string) => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="World map" style={{ background: 'linear-gradient(180deg,rgba(207,224,247,.94),rgba(246,243,246,.96))', backdropFilter: 'blur(14px)' }}>
          <button aria-label="Close map" onClick={onClose} className="fixed right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/80 shadow"><X size={22} /></button>
          <div className="mx-auto max-w-5xl px-4 pb-32 pt-16">
            <p className="script text-center text-4xl" style={{ color: 'var(--accent)' }}>where to next?</p>
            <h2 className="serif title-shine mb-8 text-center text-5xl font-semibold">The World Map</h2>
            <WorldMap onPick={id => { onPick(id); onClose() }} />
          </div>
        </motion.div>)}
    </AnimatePresence>
  )
}

export function Journal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { list } = useList<string>('secrets')
  const { find } = useUI()
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[72] overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Secret journal" style={{ background: 'rgba(12,28,70,.72)', backdropFilter: 'blur(10px)' }} onClick={onClose}>
          <button aria-label="Close journal" onClick={onClose} className="fixed right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white"><X size={22} /></button>
          <div className="mx-auto max-w-2xl px-4 py-16" onClick={e => e.stopPropagation()}>
            <div className="paper rounded-sm p-6 md:p-9">
              <p className="script text-center text-3xl text-[#2557a7]">the secret journal</p>
              <h2 className="serif mb-1 text-center text-4xl font-semibold">{list.length} of {SECRETS.length} found</h2>
              <p className="mb-5 text-center text-sm opacity-70">Tiny glowing things are hidden in every world. Tap a found one to read it again.</p>
              <ul className="space-y-2">
                {SECRETS.map((s, i) => { const f = list.includes(s.id); return (
                  <li key={s.id}><button disabled={!f} onClick={() => { onClose(); setTimeout(() => find(s.id), 200) }} className="flex w-full items-start gap-3 rounded-lg border border-[#c8a35a]/30 bg-white/60 px-3 py-2 text-left disabled:cursor-default">
                    <span className="serif mt-0.5 w-6 shrink-0 text-lg text-[#c8a35a]">{i + 1}</span>
                    <span><span className="block font-medium">{f ? s.title : '???'}</span><span className="block text-sm italic opacity-70">{f ? s.text.slice(0, 80) + (s.text.length > 80 ? '…' : '') : `Hint: ${s.hint}`}</span></span></button></li>) })}
              </ul>
            </div>
          </div>
        </motion.div>)}
    </AnimatePresence>
  )
}
