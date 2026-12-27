import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { useReduced } from '../lib/ui'

const COLORS = ['#ffffff', '#d7e6ff', '#f9dfe8', '#eadbae', '#d8d0f7', '#b8d3ff']
type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; s: number; c: string; g: number; tw: number; rot: number }
function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath()
  ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * 0.12, -r * 0.12, r, 0); ctx.quadraticCurveTo(r * 0.12, r * 0.12, 0, r); ctx.quadraticCurveTo(-r * 0.12, r * 0.12, -r, 0); ctx.quadraticCurveTo(-r * 0.12, -r * 0.12, 0, -r)
  ctx.fill(); ctx.restore()
}
export function burst(x: number, y: number, n = 26) { window.dispatchEvent(new CustomEvent('pp-burst', { detail: { x, y, n } })) }

/** ambient glitter + cursor trail + click bursts (one fixed canvas) */
export function Glitter() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReduced()
  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!
    let W = 0, H = 0, raf = 0, last = performance.now(), lastTrail = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = () => { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    size(); window.addEventListener('resize', size)
    const amb: P[] = Array.from({ length: W < 700 ? 22 : 46 }, () => mk(Math.random() * W, Math.random() * H, true))
    const fx: P[] = []
    function mk(x: number, y: number, ambient = false): P {
      const a = Math.random() * 6.28, sp = ambient ? 0 : 40 + Math.random() * 190
      return { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (ambient ? 0 : 40), life: ambient ? Math.random() * 6 : 0, max: ambient ? 4 + Math.random() * 4 : 0.7 + Math.random() * 0.9, s: ambient ? 2 + Math.random() * 4 : 2.5 + Math.random() * 4.5, c: COLORS[(Math.random() * COLORS.length) | 0], g: ambient ? 0 : 260, tw: Math.random() * 6, rot: Math.random() * 3 }
    }
    const onBurst = (e: Event) => { const d = (e as CustomEvent).detail as { x: number; y: number; n: number }; for (let i = 0; i < d.n; i++) fx.push(mk(d.x, d.y)) }
    const onMove = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || reduced) return; const n = performance.now(); if (n - lastTrail < 45) return; lastTrail = n; const p = mk(e.clientX, e.clientY); p.vx *= 0.15; p.vy = p.vy * 0.15 + 12; p.max = 0.7; p.s = 2 + Math.random() * 3; fx.push(p) }
    const onClick = (e: MouseEvent) => { if (reduced) return; const t = e.target as HTMLElement; if (t.closest('button,a,[role=button]')) for (let i = 0; i < 10; i++) fx.push(mk(e.clientX, e.clientY)) }
    window.addEventListener('pp-burst', onBurst); window.addEventListener('pointermove', onMove, { passive: true }); window.addEventListener('click', onClick)
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      ctx.clearRect(0, 0, W, H)
      if (!reduced) amb.forEach(p => {
        p.life += dt; if (p.life > p.max) { p.x = Math.random() * W; p.y = Math.random() * H; p.life = 0 }
        const k = Math.sin((p.life / p.max) * Math.PI); ctx.globalAlpha = k * 0.85; ctx.fillStyle = p.c; star(ctx, p.x, p.y - p.life * 3, p.s * (0.6 + k * 0.6), p.rot + p.life * 0.5)
      })
      for (let i = fx.length - 1; i >= 0; i--) {
        const p = fx[i]; p.life += dt; if (p.life >= p.max) { fx.splice(i, 1); continue }
        p.vy += p.g * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt
        const k = 1 - p.life / p.max; ctx.globalAlpha = k; ctx.fillStyle = p.c; star(ctx, p.x, p.y, p.s * (0.5 + 0.5 * Math.abs(Math.sin(p.tw + p.life * 14))) + 1, p.rot + p.life * 4)
      }
      ctx.globalAlpha = 1; raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); window.removeEventListener('pp-burst', onBurst); window.removeEventListener('pointermove', onMove); window.removeEventListener('click', onClick) }
  }, [reduced])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[30]" aria-hidden style={{ mixBlendMode: 'normal' }} />
}

/** Fireworks + confetti canvas (cake & finale) */
export type CelebHandle = { fireworks: (n?: number) => void; confetti: (n?: number) => void }
type FP = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string; r: number; kind: 'f' | 'c' | 'r'; rot: number; vr: number; w: number }
export const Celebration = forwardRef<CelebHandle>(function Celebration(_, ref) {
  const cv = useRef<HTMLCanvasElement>(null)
  const ps = useRef<FP[]>([])
  const reduced = useReduced()
  const rafRef = useRef(0)
  const run = useRef<() => void>(() => {})
  useImperativeHandle(ref, () => ({
    fireworks(n = 3) {
      if (reduced) return
      const W = window.innerWidth, H = window.innerHeight
      for (let k = 0; k < n; k++) setTimeout(() => {
        const x = W * (0.15 + Math.random() * 0.7), y = H * (0.15 + Math.random() * 0.35), col = ['#ffffff', '#9dbcf5', '#f3d9a4', '#f6c9da', '#cdbff5'][(Math.random() * 5) | 0]
        for (let i = 0; i < 70; i++) { const a = (i / 70) * 6.28, s = 90 + Math.random() * 160; ps.current.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: 1.3 + Math.random() * 0.6, c: i % 5 === 0 ? '#fff' : col, r: 2 + Math.random() * 2, kind: 'f', rot: 0, vr: 0, w: 0 }) }
        run.current()
      }, k * 420)
    },
    confetti(n = 120) {
      if (reduced) return
      const W = window.innerWidth
      for (let i = 0; i < n; i++) ps.current.push({ x: Math.random() * W, y: -20 - Math.random() * 200, vx: (Math.random() - 0.5) * 120, vy: 60 + Math.random() * 160, life: 0, max: 4 + Math.random() * 2.5, c: ['#8fb2f5', '#fff', '#f4d9a3', '#f6cad9', '#cfc6f3', '#4a82d6'][(Math.random() * 6) | 0], r: 5 + Math.random() * 6, kind: 'c', rot: Math.random() * 6, vr: (Math.random() - 0.5) * 10, w: Math.random() * 6 })
      run.current()
    },
  }), [reduced])
  useEffect(() => {
    const c = cv.current!, ctx = c.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    size(); window.addEventListener('resize', size)
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      const a = ps.current
      for (let i = a.length - 1; i >= 0; i--) {
        const p = a[i]; p.life += dt; if (p.life > p.max || p.y > innerHeight + 30) { a.splice(i, 1); continue }
        if (p.kind === 'f') { p.vy += 90 * dt; p.vx *= 0.985; p.vy *= 0.985; ctx.globalAlpha = 1 - p.life / p.max; ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 8; p.x += p.vx * dt; p.y += p.vy * dt; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); ctx.shadowBlur = 0 }
        else { p.vy += 20 * dt; p.x += (p.vx + Math.sin(p.life * 3 + p.w) * 40) * dt; p.y += p.vy * dt; p.rot += p.vr * dt; ctx.globalAlpha = Math.min(1, (p.max - p.life) * 1.5); ctx.fillStyle = p.c; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.abs(Math.cos(p.life * 4 + p.w))); ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore() }
      }
      ctx.globalAlpha = 1
      if (a.length) rafRef.current = requestAnimationFrame(loop); else rafRef.current = 0
    }
    run.current = () => { if (!rafRef.current) { last = performance.now(); rafRef.current = requestAnimationFrame(loop) } }
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', size) }
  }, [])
  return <canvas ref={cv} className="pointer-events-none fixed inset-0 z-[60]" aria-hidden />
})
