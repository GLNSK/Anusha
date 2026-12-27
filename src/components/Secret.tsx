import { Butterfly } from './Butterfly'
import { Sparkle } from './Deco'
import { useList } from '../lib/store'
import { useUI } from '../lib/ui'

export type SecretKind = 'star' | 'butterfly' | 'envelope' | 'sticker' | 'moon' | 'seal' | 'firefly' | 'ear'
export function Secret({ id, kind = 'star', className = '' }: { id: string; kind?: SecretKind; className?: string }) {
  const { find } = useUI()
  const { has } = useList<string>('secrets')
  const found = has(id)
  return (
    <button type="button" aria-label="A little hidden surprise" onClick={e => { e.stopPropagation(); find(id) }}
      className={`absolute z-20 grid place-items-center transition-all hover:scale-125 active:scale-95 ${found ? 'opacity-50' : 'glow-pulse'} ${className}`} style={{ background: 'none', border: 0, cursor: 'pointer', padding: 6 }}>
      {kind === 'star' && <Sparkle size={26} color="#fff" />}
      {kind === 'butterfly' && <Butterfly size={38} species="gold" />}
      {kind === 'envelope' && <svg viewBox="0 0 40 28" width="36" height="26"><rect x="1" y="1" width="38" height="26" rx="3" fill="#eef4ff" stroke="#8fb2f5" /><path d="M2 3l18 13L38 3" fill="none" stroke="#8fb2f5" /><circle cx="20" cy="16" r="3.5" fill="#2557a7" /></svg>}
      {kind === 'sticker' && <svg viewBox="0 0 40 40" width="38" height="38" className="rotate-12"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#c8a35a" strokeWidth="2" strokeDasharray="3 3" /><path d="M20 9l3 7 7 .6-5.3 4.7 1.7 7.3L20 24.8 13.6 28.6l1.7-7.3L10 16.6l7-.6Z" fill="#8fb2f5" /></svg>}
      {kind === 'moon' && <svg viewBox="0 0 40 40" width="40" height="40"><path d="M27 6a15 15 0 1 0 7 25A13 13 0 0 1 27 6Z" fill="#fff6d8" /><circle cx="14" cy="18" r="2" fill="#e8dcae" /></svg>}
      {kind === 'seal' && <svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="16" fill="#1f4a94" /><circle cx="20" cy="20" r="11" fill="none" stroke="#7ea4e6" strokeWidth="1.2" /><path d="M20 24c-5-8-9-7-8-2s6 3 8 2zm0 0c5-8 9-7 8-2s-6 3-8 2z" fill="#cfe0f7" /></svg>}
      {kind === 'firefly' && <span className="block h-3 w-3 rounded-full bg-[#fff6b0] shadow-[0_0_14px_6px_rgba(255,240,150,.8)]" />}
      {kind === 'ear' && <svg viewBox="0 0 30 40" width="26" height="34"><path d="M10 34c-2-5 3-8 4-12 2-6-3-8-1-12 3-6 14-4 14 6 0 8-8 9-8 15 0 4-6 6-9 3z" fill="#f6dfe6" stroke="#c9879f" strokeWidth="1.4" /></svg>}
    </button>
  )
}
