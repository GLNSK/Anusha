import { useCallback, useSyncExternalStore } from 'react'
const P = 'pp2:'
const cache = new Map<string, unknown>()
const subs = new Set<() => void>()
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
function read<T>(k: string, d: T): T {
  if (!cache.has(k)) { let v = d; try { const r = localStorage.getItem(P + k); if (r !== null) v = JSON.parse(r) as T } catch { /* ignore */ } cache.set(k, v) }
  return cache.get(k) as T
}
export function write<T>(k: string, v: T) { cache.set(k, v); try { localStorage.setItem(P + k, JSON.stringify(v)) } catch { /* ignore */ } subs.forEach(f => f()) }
export function peek<T>(k: string, d: T): T { return read(k, d) }
export function useStore<T>(k: string, d: T) {
  const v = useSyncExternalStore(sub, () => read(k, d))
  const set = useCallback((n: T | ((p: T) => T)) => write(k, typeof n === 'function' ? (n as (p: T) => T)(read(k, d)) : n), [k]) // eslint-disable-line react-hooks/exhaustive-deps
  return [v, set] as const
}
/** a persisted set of ids */
export function useList<T extends string | number>(k: string) {
  const [list, set] = useStore<T[]>(k, [])
  const has = (x: T) => list.includes(x)
  const add = (x: T) => set(l => (l.includes(x) ? l : [...l, x]))
  const toggle = (x: T) => set(l => (l.includes(x) ? l.filter(y => y !== x) : [...l, x]))
  const clear = () => set([])
  return { list, has, add, toggle, clear, set }
}
export function resetAll(keep: string[] = []) {
  const keepVals = keep.map(k => [k, cache.get(k)] as const)
  try { Object.keys(localStorage).filter(k => k.startsWith(P)).forEach(k => localStorage.removeItem(k)) } catch { /* ignore */ }
  cache.clear(); keepVals.forEach(([k, v]) => { if (v !== undefined) write(k, v) }); subs.forEach(f => f())
}
