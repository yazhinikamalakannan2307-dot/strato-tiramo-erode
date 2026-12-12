import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { WHATSAPP_NUMBERS } from '../data/contact'
import { site } from '../data/site'

export { WHATSAPP_NUMBERS }

export const CART_IDS = ['classic', 'chocolate', 'biscoff'] as const
export type CartId = (typeof CART_IDS)[number]

export interface CartDetails {
  name: string
  area: string
  notes: string
}

export interface CartItem {
  id: CartId
  name: string
  image: string
  price: string
  accent: string
  qty: number
}

interface CartValue {
  items: CartItem[]
  total: number
  details: CartDetails
  number: string
  changeQty: (id: CartId, value: number) => void
  clear: () => void
  setField: (field: keyof CartDetails, value: string) => void
  selectNumber: (value: string) => void
  message: string
  href: string
  canSend: boolean
}

type Qty = Record<CartId, number>

const QTY_KEY = 'strato.cart.qty'
const DETAILS_KEY = 'strato.cart.details'
const NUMBER_KEY = 'strato.wa.number'
const CartContext = createContext<CartValue | null>(null)

const emptyQty = (): Qty => ({ classic: 0, chocolate: 0, biscoff: 0 })
const emptyDetails = (): CartDetails => ({ name: '', area: '', notes: '' })
const clampQty = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(50, Math.floor(value))) : 0

function readQty(): Qty {
  try {
    const saved = JSON.parse(localStorage.getItem(QTY_KEY) || '{}') as Partial<Record<CartId, unknown>>
    const next = emptyQty()
    CART_IDS.forEach((id) => { next[id] = clampQty(Number(saved[id])) })
    return next
  } catch {
    return emptyQty()
  }
}

function readDetails(): CartDetails {
  try {
    const saved = JSON.parse(localStorage.getItem(DETAILS_KEY) || '{}') as Partial<CartDetails>
    return {
      name: typeof saved.name === 'string' ? saved.name : '',
      area: typeof saved.area === 'string' ? saved.area : '',
      notes: typeof saved.notes === 'string' ? saved.notes : '',
    }
  } catch {
    return emptyDetails()
  }
}

function readNumber(): string {
  try {
    const saved = (localStorage.getItem(NUMBER_KEY) || '').replace(/\D/g, '')
    return WHATSAPP_NUMBERS.find((entry) => entry.value === saved)?.value ?? WHATSAPP_NUMBERS[0].value
  } catch {
    return WHATSAPP_NUMBERS[0].value
  }
}

function buildMessage(items: CartItem[], total: number, details: CartDetails) {
  const lines = ['Hello Strato Tiramo,', '', "I'd like to place an order enquiry:"]
  const ordered = items.filter((item) => item.qty > 0)
  if (ordered.length) {
    ordered.forEach((item) => lines.push(`- ${item.qty} x ${item.name}`))
    lines.push('', `Total cups: ${total}`)
  } else {
    lines.push('- Looking for flavour availability and pricing')
  }
  if (details.name || details.area || details.notes) lines.push('')
  if (details.name) lines.push(`Name: ${details.name}`)
  if (details.area) lines.push(`Area in Erode: ${details.area}`)
  if (details.notes) lines.push(`Notes: ${details.notes}`)
  lines.push('', 'Location: Erode, Tamil Nadu')
  return lines.join('\n')
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [qty, setQty] = useState<Qty>(readQty)
  const [details, setDetails] = useState<CartDetails>(readDetails)
  const [number, setNumber] = useState<string>(readNumber)

  useEffect(() => { try { localStorage.setItem(QTY_KEY, JSON.stringify(qty)) } catch {} }, [qty])
  useEffect(() => { try { localStorage.setItem(DETAILS_KEY, JSON.stringify(details)) } catch {} }, [details])
  useEffect(() => { try { localStorage.setItem(NUMBER_KEY, number) } catch {} }, [number])

  const changeQty = useCallback((id: CartId, value: number) => {
    setQty((current) => ({ ...current, [id]: clampQty(value) }))
  }, [])

  const addOne = useCallback((id: CartId) => {
    setQty((current) => ({ ...current, [id]: Math.min(50, (current[id] || 0) + 1) }))
  }, [])

  const clear = useCallback(() => setQty(emptyQty()), [])

  const setField = useCallback((field: keyof CartDetails, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }))
  }, [])

  const selectNumber = useCallback((value: string) => {
    if (WHATSAPP_NUMBERS.some((entry) => entry.value === value)) setNumber(value)
  }, [])

  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id
      if (id && CART_IDS.includes(id as CartId)) addOne(id as CartId)
    }
    window.addEventListener('strato-order-open', onOpen)
    return () => window.removeEventListener('strato-order-open', onOpen)
  }, [addOne])

  const items = useMemo<CartItem[]>(() => CART_IDS.map((id) => {
    const product = site.products.find((entry) => entry.id === id)!
    return { id, name: product.name, image: product.image, price: product.price, accent: product.accent, qty: qty[id] || 0 }
  }), [qty])

  const total = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items])
  const message = useMemo(() => buildMessage(items, total, details), [items, total, details])
  const validNumber = WHATSAPP_NUMBERS.some((entry) => entry.value === number)
  const detailsFilled = details.name.trim().length > 0 && details.area.trim().length > 0 && details.notes.trim().length > 0
  const canSend = validNumber && detailsFilled && total > 0
  const href = `https://wa.me/${validNumber ? number : ''}?text=${encodeURIComponent(message)}`

  const value = useMemo<CartValue>(() => ({
    items,
    total,
    details,
    number,
    changeQty,
    clear,
    setField,
    selectNumber,
    message,
    href,
    canSend,
  }), [items, total, details, number, changeQty, clear, setField, selectNumber, message, href, canSend])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
