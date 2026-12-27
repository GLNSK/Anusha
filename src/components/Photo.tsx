import { useEffect, useState, type CSSProperties } from 'react'
import { photoCaption, photoFile, getPhoto } from '../data/photos'
import { peek, write } from '../lib/store'
import { useUI } from '../lib/ui'
import { Lily } from './Lily'

const BASE = import.meta.env.BASE_URL
export function discover(n: number) { const l = peek<number[]>('photos', []); if (!l.includes(n)) write('photos', [...l, n]) }

export function Photo({ n, className = '', style, natural = false, open = true, list, eager = false, track = true, ratio = '4/5' }: {
  n: number; className?: string; style?: CSSProperties; natural?: boolean; open?: boolean; list?: number[]; eager?: boolean; track?: boolean; ratio?: string
}) {
  const [ok, setOk] = useState(false), [bad, setBad] = useState(false)
  const { openPhoto } = useUI()
  useEffect(() => { if (track) discover(n) }, [n, track])
  const sized = natural && ok ? undefined : ratio
  const details = getPhoto(n)
  return (
    <div className={`relative overflow-hidden ${ok ? '' : 'shimmer'} ${open ? 'cursor-zoom-in' : ''} ${className}`} style={{ aspectRatio: sized, ...style }}
      onClick={open ? e => { e.stopPropagation(); openPhoto(n, list) } : undefined} role={open ? 'button' : undefined} tabIndex={open ? 0 : undefined}
      onKeyDown={open ? e => { if (e.key === 'Enter') openPhoto(n, list) } : undefined} aria-label={open ? `Open photo: ${photoCaption(n)}` : undefined}>
      {!ok && (
        <div className="absolute inset-0 grid place-items-center" style={bad ? { background: 'linear-gradient(160deg,#dde9fa,#efe9f8)' } : undefined}>
          {bad ? <div className="flex flex-col items-center gap-1 text-[#4d6794]"><Lily v="blue" size={46} spots={false} /><span className="hand text-lg">{photoFile(n)}</span></div> : null}
        </div>
      )}
      {!bad && <img src={`${BASE}images/${details.file}`} alt={`Anusha — ${photoCaption(n)}`} loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => setOk(true)} onError={() => setBad(true)} draggable={false}
        className={natural && ok ? 'block h-auto w-full' : 'absolute inset-0 h-full w-full'} style={{ objectFit: details.fit, objectPosition: details.position, opacity: ok ? 1 : 0, transition: 'opacity .7s, transform .8s' }} />}
    </div>
  )
}
