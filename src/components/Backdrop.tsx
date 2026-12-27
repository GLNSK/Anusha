import { AnimatePresence, motion } from 'framer-motion'
import { BG, type Theme } from '../data/chapters'
import { LilyBackdrop, Petals } from './Lily'
import { ButterflyField } from './Butterfly'
import { useIsMobile } from '../lib/ui'

export function Clouds({ dusk = false }: { dusk?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {[8, 30, 55, 78].map((t, i) => <div key={i} className="drift absolute rounded-full" style={{ top: t + '%', left: 0, width: 260 + i * 60, height: 70 + i * 12, background: dusk ? 'rgba(150,180,255,.10)' : 'rgba(255,255,255,.55)', filter: 'blur(26px)', animationDuration: 90 + i * 25 + 's', animationDelay: -i * 30 + 's' }} />)}
    </div>
  )
}
export function Backdrop({ theme, flyers = true }: { theme: Theme; flyers?: boolean }) {
  const dusk = theme === 'dusk', mobile = useIsMobile()
  const tints = theme === 'blush' ? (['blush', 'white', 'lav'] as const) : theme === 'lilac' ? (['lav', 'white', 'blue'] as const) : theme === 'sage' ? (['white', 'white', 'blue'] as const) : (['white', 'blush', 'blue'] as const)
  return (
    <>
      <AnimatePresence initial={false}>
        <motion.div key={theme} className="fixed inset-0 z-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }} style={{ background: BG[theme] }}>
          <Clouds dusk={dusk} />
          <div className="absolute left-1/2 top-[-20%] h-[70%] w-[90%] -translate-x-1/2 rounded-full" style={{ background: dusk ? 'radial-gradient(closest-side,rgba(130,170,255,.28),transparent)' : 'radial-gradient(closest-side,rgba(255,255,255,.75),transparent)' }} />
        </motion.div>
      </AnimatePresence>
      <LilyBackdrop dusk={dusk} tints={[...tints]} />
      <Petals n={mobile ? 5 : 9} />
      {flyers && <ButterflyField fixed count={mobile ? 3 : 5} />}
    </>
  )
}
