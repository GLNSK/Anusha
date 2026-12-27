import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useStore } from '../lib/store'

const BASE = import.meta.env.BASE_URL
class Synth {
  ctx?: AudioContext; master?: GainNode; timer?: number; i = 0
  start(v: number) {
    if (!this.ctx) { const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination) }
    void this.ctx.resume(); this.master!.gain.setTargetAtTime(v * 0.22, this.ctx.currentTime, 0.2); this.play(); window.clearInterval(this.timer); this.timer = window.setInterval(() => this.play(), 5200)
  }
  vol(v: number) { if (this.ctx && this.master) this.master.gain.setTargetAtTime(v * 0.22, this.ctx.currentTime, 0.1) }
  stop() { window.clearInterval(this.timer); if (this.ctx && this.master) { this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3); setTimeout(() => void this.ctx?.suspend(), 900) } }
  play() {
    const c = this.ctx!, m = this.master!, ch = [[220, 277.18, 329.63, 415.3], [196, 246.94, 293.66, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 329.63, 392]][this.i++ % 4], t = c.currentTime
    ch.forEach((f, k) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; o.detune.value = (k - 1.5) * 4; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.32, t + 1.8); g.gain.linearRampToValueAtTime(0, t + 6.2); o.connect(g).connect(m); o.start(t); o.stop(t + 6.4) })
    const pent = [659.25, 739.99, 880, 987.77, 1108.7]
    for (let k = 0; k < 3; k++) { const o = c.createOscillator(), g = c.createGain(), s = t + 0.8 + k * 1.5 + Math.random() * 0.6; o.type = 'triangle'; o.frequency.value = pent[(Math.random() * 5) | 0]; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.08, s + 0.05); g.gain.exponentialRampToValueAtTime(0.0005, s + 2.2); o.connect(g).connect(m); o.start(s); o.stop(s + 2.3) }
  }
}
export function Music() {
  const [pref, setPref] = useStore<{ on: boolean; vol: number }>('music', { on: false, vol: 0.5 })
  const [playing, setPlaying] = useState(false)
  const [mode, setMode] = useState<'file' | 'synth'>('file')
  const [open, setOpen] = useState(false)
  const audio = useRef<HTMLAudioElement | null>(null), synth = useRef(new Synth()), modeRef = useRef(mode), vol = useRef(pref.vol)
  vol.current = pref.vol; modeRef.current = mode
  useEffect(() => {
    const a = new Audio(`${BASE}audio/background-music.mp3`); a.loop = true; a.preload = 'metadata'; a.volume = pref.vol; audio.current = a
    a.addEventListener('error', () => setMode('synth'))
    return () => { a.pause(); synth.current.stop() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const start = async () => {
    const a = audio.current!
    if (modeRef.current === 'file') { try { a.volume = vol.current; await a.play(); setPlaying(true); return } catch { setMode('synth'); modeRef.current = 'synth' } }
    synth.current.start(vol.current); setPlaying(true)
  }
  const stop = () => { audio.current?.pause(); synth.current.stop(); setPlaying(false) }
  useEffect(() => { const h = (e: Event) => { if ((e as CustomEvent).detail?.on) { setPref(p => ({ ...p, on: true })); void start() } }; window.addEventListener('pp-music', h); return () => window.removeEventListener('pp-music', h) }) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (audio.current) audio.current.volume = pref.vol; synth.current.vol(pref.vol) }, [pref.vol])
  const toggle = () => { if (playing) { stop(); setPref(p => ({ ...p, on: false })) } else { setPref(p => ({ ...p, on: true })); void start() } }
  return (
    <div className="fixed right-3 top-3 z-[50] flex items-center gap-2" onMouseLeave={() => setOpen(false)}>
      {open && <div className="glass flex items-center gap-2 !rounded-full px-3 py-1.5"><button aria-label={pref.vol === 0 ? 'Unmute' : 'Mute'} onClick={() => setPref(p => ({ ...p, vol: p.vol === 0 ? 0.5 : 0 }))}>{pref.vol === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}</button><input aria-label="Volume" type="range" min={0} max={1} step={0.05} value={pref.vol} onChange={e => setPref(p => ({ ...p, vol: +e.target.value }))} className="w-24" /></div>}
      <button aria-label={playing ? 'Pause music' : 'Play music'} onClick={toggle} onMouseEnter={() => setOpen(true)} onFocus={() => setOpen(true)} className="glass gloss grid h-11 w-11 place-items-center !rounded-full" title={mode === 'synth' ? 'Soft ambient music' : 'Music'}>
        {playing ? <span className="bars flex h-4 items-end gap-[2px] text-[#2557a7]"><span style={{ animationDelay: '0s' }} /><span style={{ animationDelay: '.2s' }} /><span style={{ animationDelay: '.4s' }} /><span style={{ animationDelay: '.1s' }} /></span> : <Play size={17} className="ml-0.5" />}
      </button>
      {playing && <button aria-label="Pause" onClick={toggle} className="sr-only"><Pause /></button>}
    </div>
  )
}
