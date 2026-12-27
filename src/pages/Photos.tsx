import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Shuffle, Sparkles, Wand2 } from 'lucide-react'
import { Page, R, Counter } from '../components/Page'
import { Frame, FRAME_KINDS } from '../components/Frames'
import { Secret } from '../components/Secret'
import { Photo, discover } from '../components/Photo'
import { Butterfly } from '../components/Butterfly'
import { Tape, Doodle } from '../components/Deco'
import { burst } from '../components/Glitter'
import { ALL, TOTAL, photoCaption } from '../data/photos'
import { little50 } from '../data/content'
import { useList } from '../lib/store'
import { useUI, shuffle } from '../lib/ui'

const FREE = 14
export function Gallery() {
  const found = useList<number>('photos')
  const { toast, openPhoto } = useUI()
  const isOpen = (n: number) => n <= FREE || found.has(n)
  const sealed = ALL.filter(n => !isOpen(n))
  const openList = ALL.filter(isOpen)
  const develop = (n: number, e?: React.MouseEvent) => { discover(n); toast(`Developed: ${photoCaption(n)}`); if (e) burst(e.clientX, e.clientY, 30) }
  const count = found.list.filter(n => ALL.includes(n)).length
  return (
    <Page id="gallery" title="The Girl Behind the Camera" sub="a wall of memories to develop">
      <div className="relative">
        <Secret id="wish-gallery" kind="star" className="-top-6 right-6" />
        <div className="mb-3 text-center"><Counter label="memories found" n={Math.max(count, openList.length)} total={TOTAL} /></div>
        <p className="mx-auto mb-6 max-w-xl text-center opacity-80">Some photographs are waiting in the open. Others are still undeveloped. Tap a frosted frame to bring it to life, or look for her photographs in the other chapters; they appear here when you find them.</p>
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <button className="btn" disabled={!sealed.length} onClick={e => { const n = shuffle(sealed)[0]; if (n) develop(n, e) }}><Wand2 size={16} />Develop a surprise</button>
          <button className="btn btn-ghost" disabled={!sealed.length} onClick={() => { sealed.forEach(discover); toast('Everything developed') }}><Sparkles size={16} />Develop the rest</button>
          <button className="btn btn-ghost" onClick={() => openPhoto(shuffle(openList)[0], openList)}><Shuffle size={16} />Random memory</button>
        </div>
        <div className="columns-2 gap-5 md:columns-3 md:gap-7">
          {ALL.map((n, i) => (
            <div key={n} className="mb-7 break-inside-avoid">
              {isOpen(n) ? <Frame n={n} kind={FRAME_KINDS[i % FRAME_KINDS.length]} rotate={[-2.5, 1.5, -1, 2.5, 0][i % 5]} i={i} list={openList} />
                : (
                  <motion.button aria-label={`Develop hidden photograph ${n}`} onClick={e => develop(n, e)} whileHover={{ scale: 1.03, rotate: -1 }} whileTap={{ scale: 0.97 }} className="glass gloss relative grid w-full place-items-center overflow-hidden !rounded-2xl" style={{ aspectRatio: i % 3 === 0 ? '4/5' : i % 3 === 1 ? '1/1' : '3/4' }}>
                    <span className="absolute inset-0 opacity-60" style={{ background: 'repeating-linear-gradient(135deg,rgba(255,255,255,.5) 0 8px,rgba(180,205,245,.4) 8px 16px)' }} />
                    <span className="relative flex flex-col items-center gap-1"><Butterfly size={46} species={['lilac', 'pearl', 'blush', 'morpho'][i % 4] as 'lilac'} /><span className="hand text-xl text-[#27458f]">tap to develop</span></span>
                  </motion.button>)}
            </div>))}
        </div>
      </div>
    </Page>
  )
}

const SCRAP = [8, 13, 20, 22, 24, 27, 28, 30, 32, 34, 35, 38, 42, 48]
const NOTES = ['strict but sweet', 'PICHI PILLA!', 'one more thing…', 'mature mode: on', 'ice cream?', 'hmph.']
function layout() {
  return SCRAP.map((n, i) => ({ n, x: 3 + (i % 4) * 24 + (Math.random() * 4 - 2), y: 1 + Math.floor(i / 4) * 23 + (Math.random() * 3 - 1), r: Math.random() * 14 - 7 }))
}
export function Scrapbook() {
  const [pos, setPos] = useState(layout), [k, setK] = useState(0)
  const { openPhoto } = useUI()
  return (
    <Page id="scrapbook" title="The Scrapbook Table" sub="drag, tilt and discover">
      <p className="mx-auto mb-5 max-w-xl text-center opacity-80">Pick things up. Move them around. Tap a picture to look closer. Some people say there is an envelope hiding underneath one of them.</p>
      <div className="mb-6 text-center"><button className="btn btn-ghost" onClick={() => { setPos(layout()); setK(v => v + 1) }}><Shuffle size={16} />Tidy up (badly)</button></div>
      <div key={k} className="paper relative mx-auto h-[640px] w-full overflow-hidden rounded-xl md:h-[860px]" style={{ backgroundColor: '#f7f4ec', backgroundImage: 'radial-gradient(rgba(37,87,167,.08) 1px,transparent 1px)', backgroundSize: '22px 22px' }}>
        <Secret id="envelope-scrapbook" kind="envelope" className="!z-[1] scrap-env" />
        <style>{`.scrap-env{left:${pos[3].x + 6}%;top:${pos[3].y + 6}%}`}</style>
        {pos.map((p, i) => (
          <motion.div key={p.n} drag dragMomentum={false} whileDrag={{ scale: 1.08, zIndex: 40, rotate: 0 }} onTap={() => openPhoto(p.n, SCRAP)} initial={{ opacity: 0, scale: 0.7, rotate: p.r - 10 }} animate={{ opacity: 1, scale: 1, rotate: p.r }} transition={{ delay: i * 0.05 }}
            className="absolute z-10 cursor-grab bg-white p-1 pb-3 shadow-[0_10px_20px_-8px_rgba(15,37,80,.5)] active:cursor-grabbing md:p-2 md:pb-6" style={{ left: p.x + '%', top: p.y + '%', width: 'clamp(76px,21%,190px)', touchAction: 'none' }}>
            <Photo n={p.n} open={false} ratio="4/5" /><Tape className="-top-2 left-1/2 hidden -translate-x-1/2 md:block" />
            <span className="hand mt-1 hidden text-center text-sm leading-none text-[#27458f] md:block">{photoCaption(p.n).slice(0, 26)}</span>
          </motion.div>))}
        {NOTES.map((t, i) => (
          <motion.div key={t} drag dragMomentum={false} className="hand absolute z-20 cursor-grab bg-[#fff2a8] px-2 py-1 text-lg shadow-md" style={{ right: (3 + (i % 3) * 14) + '%', bottom: (3 + Math.floor(i / 3) * 12) + '%', rotate: i * 7 - 12, touchAction: 'none', background: ['#fff4b8', '#ffd9e3', '#d9e7ff'][i % 3] }}>{t}</motion.div>))}
        <Doodle kind="arrow" className="absolute bottom-3 left-4 text-[#7e9ad6]" />
      </div>
    </Page>
  )
}

const BG_NOTES = ['#fff4b8', '#ffdbe6', '#d9e7ff', '#e6dcff', '#dff3ea']
const C_PHOTOS = [19, 21, 22, 24, 27, 28, 29, 30, 31, 32, 35, 37, 38, 40]
export function Little50() {
  const seen = useList<number>('little50')
  const reveal = (i: number, e: React.MouseEvent) => { if (!seen.has(i)) { seen.add(i); burst(e.clientX, e.clientY, 18) } }
  const D = useMemo(() => little50.slice(38), [])
  return (
    <Page id="little50" title="50 Little Reasons" sub="small notes, big smiles">
      <div className="relative">
        <Secret id="star-little50" className="right-8 top-[40%]" />
        <h3 className="serif mb-6 text-center text-3xl italic">Scattered notes</h3>
        <div className="mb-20 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {little50.slice(0, 12).map((t, i) => <R key={i} delay={(i % 4) * 0.07}><div className="hand relative p-5 pt-7 text-[1.4rem] leading-tight text-[#1d3566] shadow-lg transition-transform hover:z-10 hover:scale-105 hover:!rotate-0" style={{ background: BG_NOTES[i % 5], rotate: `${(i % 5 - 2) * 2.2}deg` }}><Tape className="-top-2 left-1/2 -translate-x-1/2" /><span className="serif absolute right-2 top-1 text-sm opacity-50">{i + 1}</span>{t}</div></R>)}
        </div>
        <h3 className="serif mb-6 text-center text-3xl italic">Floating on glass</h3>
        <div className="mb-20 grid gap-5 md:grid-cols-3">
          {little50.slice(12, 24).map((t, i) => <div key={i} className="glass gloss floaty p-6" style={{ ['--r' as string]: '0deg', animationDelay: -i * 0.7 + 's' }}><span className="serif text-4xl text-[var(--gold)]">{i + 13}</span><p className="serif mt-1 text-xl italic leading-snug">{t}</p></div>)}
        </div>
        <h3 className="serif mb-6 text-center text-3xl italic">Pictures with something to say</h3>
        <div className="mb-20 columns-2 gap-5 md:columns-3 md:gap-7">
          {little50.slice(24, 38).map((t, i) => <div key={i} className="mb-7 break-inside-avoid"><Frame n={C_PHOTOS[i]} kind={FRAME_KINDS[(i + 2) % FRAME_KINDS.length]} caption={`${i + 25}. ${t}`} rotate={[-2, 2, -1, 1.5][i % 4]} i={i} list={C_PHOTOS} /></div>)}
        </div>
        <h3 className="serif mb-2 text-center text-3xl italic">Tap to reveal</h3>
        <div className="mb-8 text-center"><Counter label="revealed" n={seen.list.length} total={D.length} /></div>
        <div className="grid gap-4 md:grid-cols-3">
          {D.map((t, i) => { const on = seen.has(i); return (
            <motion.button key={i} aria-label={`Reveal note ${i + 39}`} onClick={e => reveal(i, e)} whileHover={{ y: -4 }} className="glass gloss relative min-h-[120px] p-5 text-left">
              <span className="serif absolute right-3 top-2 text-lg opacity-50">{i + 39}</span>
              <span className="serif block text-xl italic leading-snug transition-all duration-700" style={{ filter: on ? 'none' : 'blur(9px)', opacity: on ? 1 : 0.6 }}>{t}</span>
              {!on && <span className="hand absolute inset-0 grid place-items-center text-2xl text-[#27458f]">tap to reveal</span>}
            </motion.button>) })}
        </div>
      </div>
    </Page>
  )
}
