import { createContext, useContext, useEffect, useState } from 'react'
export type UI = {
  openPhoto: (n: number, list?: number[]) => void
  find: (id: string) => void
  toast: (msg: string) => void
  go: (id: string) => void
  journal: () => void
}
export const UIContext = createContext<UI>({ openPhoto() {}, find() {}, toast() {}, go() {}, journal() {} })
export const useUI = () => useContext(UIContext)
export function useReduced() {
  const [r, setR] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => { const m = window.matchMedia('(prefers-reduced-motion: reduce)'); const f = () => setR(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  return r
}
export function useIsMobile() {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  useEffect(() => { const f = () => setM(window.innerWidth < 768); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  return m
}
export const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]
export const shuffle = <T,>(a: readonly T[]) => [...a].sort(() => Math.random() - 0.5)
