import { createContext, useContext, useState } from 'react'
import { findProduct } from './catalog'

export type Panel =
  | 'menu'
  | 'search'
  | 'wishlist'
  | 'bag'
  | 'checkout'
  | 'confirmation'
  | 'shipping'
  | 'returns'
  | 'about'
  | 'app'
  | null
export type Line = { id: string; size: string; qty: number }

function useSaved<T>(key: string, initial: T) {
  const [value, update] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null') ?? initial
    } catch {
      return initial
    }
  })
  function save(next: T) {
    update(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* Session only */
    }
  }
  return [value, save] as const
}
export function useShop() {
  const [panel, open] = useState<Panel>(null)
  const [detail, showItem] = useState('')
  const [saved, save] = useSaved<string[]>('drift-favorites', [])
  const [bag, setBag] = useSaved<Line[]>('drift-bag', [])
  const total = bag.reduce((sum, l) => sum + l.qty * findProduct(l.id).price, 0)
  const count = bag.reduce((sum, l) => sum + l.qty, 0)
  const shipping = total >= 1999 ? 0 : 99
  function toggle(id: string) {
    save(saved.includes(id) ? saved.filter((i) => i !== id) : [...saved, id])
  }
  function change(line: Line, qty: number) {
    setBag(
      bag.map((l) => (l === line ? { ...l, qty } : l)).filter((l) => l.qty > 0),
    )
  }
  function add(id: string, size: string) {
    const line = bag.find((l) => l.id === id && l.size === size)
    if (line) change(line, line.qty + 1)
    else setBag([...bag, { id, size, qty: 1 }])
    showItem('')
    open('bag')
  }
  function close() {
    showItem('')
    open(null)
  }
  function browse(section = '') {
    close()
    const path = section ? '#shop/' + encodeURIComponent(section) : '#home'
    if (location.hash === path) window.scrollTo({ top: 0, behavior: 'smooth' })
    else location.hash = path
  }
  function confirm() {
    setBag([])
    open('confirmation')
  }
  return {
    panel,
    open,
    detail,
    showItem,
    saved,
    toggle,
    bag,
    change,
    add,
    count,
    total,
    shipping,
    close,
    browse,
    confirm,
  }
}

export const Shop = createContext<ReturnType<typeof useShop>>(null!)
export const useStore = () => useContext(Shop)
