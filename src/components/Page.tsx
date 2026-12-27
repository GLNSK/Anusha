import { useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { chapterById, nextOf } from '../data/chapters'
import { useList } from '../lib/store'
import { useUI } from '../lib/ui'
import { Divider } from './Deco'

export function PageEnd({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { add } = useList<string>('done')
  useEffect(() => {
    const el = ref.current; if (!el) return
    const o = new IntersectionObserver(es => { if (es[0].isIntersecting) add(id) }, { threshold: 0.1 }); o.observe(el); return () => o.disconnect()
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps
  return <div ref={ref} className="h-px" aria-hidden />
}
export function Page({ id, title, sub, children, narrow = false, noNext = false }: { id: string; title: string; sub: string; children: ReactNode; narrow?: boolean; noNext?: boolean }) {
  const { go } = useUI()
  const nx = nextOf(id), ch = chapterById(id)
  return (
    <div className="relative z-10 mx-auto px-4 pb-44 pt-20 md:pt-24" style={{ maxWidth: narrow ? 780 : 1120 }}>
      <header className="mb-10 text-center md:mb-14">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="script text-3xl md:text-5xl" style={{ color: 'var(--accent)' }}>{sub}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.25, duration: 0.9 }} className="serif title-shine mt-1 text-[2.3rem] font-semibold leading-[1.05] md:text-7xl">{title}</motion.h1>
        <Divider />
        {ch && <p className="mt-2 text-[.7rem] uppercase tracking-[.35em]" style={{ color: 'var(--muted)' }}>chapter</p>}
      </header>
      {children}
      <PageEnd id={id} />
      {!noNext && nx && (
        <div className="mt-20 text-center">
          <p className="script mb-2 text-3xl" style={{ color: 'var(--accent)' }}>the next page is waiting…</p>
          <button className="btn" onClick={() => go(nx.id)}>{nx.title}<ArrowRight size={18} /></button>
        </div>
      )}
    </div>
  )
}
/** scroll-reveal wrapper */
export function R({ children, delay = 0, className = '', y = 28, x = 0, once = true }: { children: ReactNode; delay?: number; className?: string; y?: number; x?: number; once?: boolean }) {
  return <motion.div className={className} initial={{ opacity: 0, y, x }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once, margin: '-50px' }} transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
}
export function Words({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  return <span className={className}>{text.split(' ').map((w, i) => <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true }} transition={{ delay: delay + i * 0.05, duration: 0.6 }}>{w}&nbsp;</motion.span>)}</span>
}
export function Counter({ label, n, total }: { label: string; n: number; total: number }) {
  return (
    <div className="glass mx-auto inline-flex items-center gap-3 px-5 py-2 !rounded-full text-sm">
      <span className="uppercase tracking-[.2em] opacity-70">{label}</span>
      <span className="serif text-xl font-semibold">{n}<span className="opacity-60"> / {total}</span></span>
      <span className="h-1.5 w-20 overflow-hidden rounded-full bg-[#9db9f5]/40"><motion.span className="block h-full rounded-full bg-gradient-to-r from-[#6ea2ee] to-[#c8a35a]" animate={{ width: `${(n / total) * 100}%` }} /></span>
    </div>
  )
}
