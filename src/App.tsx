import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { GlobalDefs } from './components/Butterfly'
import { Glitter, burst } from './components/Glitter'
import { Backdrop } from './components/Backdrop'
import { Dock, Journal, MapOverlay, ProgressBar } from './components/Nav'
import { Music } from './components/Music'
import { Lightbox } from './components/Lightbox'
import { LetterViewer, type LetterData } from './components/Letter'
import { Sparkle } from './components/Deco'
import { Welcome } from './pages/Welcome'
import { Home } from './pages/Home'
import { PAGES } from './pages'
import { chapterById, type Theme } from './data/chapters'
import { SECRETS, secretById } from './data/secrets'
import { ALL } from './data/photos'
import { UIContext, useReduced } from './lib/ui'
import { useList, useStore, write } from './lib/store'

const parse = () => { const h = window.location.hash.replace(/^#\/?/, ''); return h || '' }
export default function App() {
  const [entered, setEntered] = useStore<boolean>('entered', false)
  const [last] = useStore<string>('last', 'secret')
  const [sky] = useStore<boolean>('skyUnlocked', false)
  const [route, setRoute] = useState<string>(() => parse() || (entered ? last : 'secret'))
  const [gate, setGate] = useState(!entered)
  const [map, setMap] = useState(false), [journal, setJournal] = useState(false)
  const [photo, setPhoto] = useState<{ n: number; list: number[] } | null>(null)
  const [secret, setSecret] = useState<string | null>(null)
  const [letter, setLetter] = useState<LetterData | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const secrets = useList<string>('secrets'), visited = useList<string>('visited')
  const first = useRef(true)
  const reduced = useReduced()

  const go = useCallback((id: string) => { if (window.location.hash !== `#/${id}`) window.location.hash = `/${id}`; else setRoute(id) }, [])
  useEffect(() => { const f = () => setRoute(parse() || 'home'); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }, [])
  useEffect(() => { setSecret(null); setMap(false); setJournal(false); setPhoto(null); setLetter(null); window.scrollTo({ top: 0, behavior: 'auto' }); if (route !== 'home') { write('last', route); visited.add(route) } if (route === 'surprise' && !sky) { setRoute('home') } }, [route]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { first.current = false }, [])

  const find = useCallback((id: string) => { const s = secretById(id); if (!s) return; secrets.add(id); setSecret(id); burst(window.innerWidth / 2, window.innerHeight / 2, 36); if (id === 'moon-final') write('skyUnlocked', true) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const toast = useCallback((m: string) => { setToastMsg(m); window.setTimeout(() => setToastMsg(t => (t === m ? null : t)), 2600) }, [])
  const ui = useMemo(() => ({ openPhoto: (n: number, list?: number[]) => setPhoto({ n, list: list ?? ALL }), find, toast, go, journal: () => setJournal(true) }), [find, toast, go])

  const ch = chapterById(route)
  const theme: Theme = route === 'home' ? 'dawn' : ch?.theme ?? 'dawn'
  const Page = PAGES[route]
  const sec = secret ? secretById(secret) : null
  const replay = () => { setEntered(false); setGate(true); window.scrollTo(0, 0) }

  return (
    <UIContext.Provider value={ui}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>
        <div data-theme={theme === 'dusk' ? 'dusk' : 'light'} className="relative min-h-screen">
          <GlobalDefs />
          <Backdrop theme={theme} flyers={route !== 'garden' && route !== 'surprise'} />
          <Glitter />
          <ProgressBar route={route} />
          <Music />
          <AnimatePresence mode="wait">
            <motion.main key={route} initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }} className="relative z-10">
              {route === 'home' || !Page ? <Home onReplay={replay} /> : <Page openLetter={setLetter} />}
            </motion.main>
          </AnimatePresence>
          <AnimatePresence>{!first.current && <motion.div key={'w' + route} className="pointer-events-none fixed inset-0 z-[46]" initial={{ x: '-105%' }} animate={{ x: '105%' }} transition={{ duration: 1, ease: [0.6, 0, 0.3, 1] }} style={{ background: 'linear-gradient(100deg,transparent 0%,rgba(255,255,255,.0) 20%,rgba(255,255,255,.75) 48%,rgba(215,230,255,.9) 52%,transparent 80%)' }} />}</AnimatePresence>
          {!gate && <Dock route={route} onMap={() => setMap(true)} onHome={() => go('home')} />}
          <MapOverlay open={map} onClose={() => setMap(false)} onPick={go} />
          <Journal open={journal} onClose={() => setJournal(false)} />
          <Lightbox n={photo?.n ?? null} list={photo?.list ?? ALL} onClose={() => setPhoto(null)} onChange={n => setPhoto(p => (p ? { ...p, n } : p))} />
          <LetterViewer data={letter} onClose={() => setLetter(null)} />
          <AnimatePresence>
            {sec && (
              <motion.div className="fixed inset-0 z-[85] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSecret(null)} role="dialog" aria-modal="true" aria-label="Secret found" style={{ background: 'rgba(10,25,66,.55)', backdropFilter: 'blur(6px)' }}>
                <motion.div initial={{ scale: 0.7, rotate: -4, y: 40 }} animate={{ scale: 1, rotate: 0, y: 0 }} transition={{ type: 'spring', damping: 13 }} onClick={e => e.stopPropagation()} className="glass relative max-h-[86vh] w-full max-w-md overflow-y-auto p-7 text-center">
                  <button aria-label="Close" onClick={() => setSecret(null)} className="absolute right-3 top-3 opacity-60"><X size={20} /></button>
                  <Sparkle size={34} color="#c8a35a" className="mx-auto" />
                  <p className="mt-1 text-[.68rem] uppercase tracking-[.3em] opacity-60">secret {secrets.list.length} of {SECRETS.length}</p>
                  <h3 className="serif mb-3 text-3xl font-semibold">{sec.title}</h3>
                  {sec.letter ? <div className="hand text-left text-[1.45rem] leading-snug text-[#27458f]">{sec.letter.map((l, i) => <p key={i} className="mb-2">{l}</p>)}</div> : <p className="hand text-[1.6rem] leading-snug text-[#27458f]">{sec.text}</p>}
                  {sec.id === 'moon-final' && <button className="btn btn-gold mt-5" onClick={() => { setSecret(null); go('surprise') }}>Follow the light</button>}
                  <button className="btn btn-ghost mt-5" onClick={() => setSecret(null)}>Keep exploring</button>
                </motion.div>
              </motion.div>)}
          </AnimatePresence>
          <AnimatePresence>{toastMsg && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass fixed bottom-24 left-1/2 z-[55] -translate-x-1/2 !rounded-full px-5 py-2 text-sm" role="status">{toastMsg}</motion.div>}</AnimatePresence>
          <AnimatePresence>{gate && <Welcome returning={entered} onEnter={() => { setEntered(true); setGate(false); go('secret') }} onContinue={() => { setGate(false); go(parse() || last) }} />}</AnimatePresence>
        </div>
      </MotionConfig>
    </UIContext.Provider>
  )
}
