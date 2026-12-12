import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { useCart, WHATSAPP_NUMBERS } from '../state/cart'

export function openOrder(id?: string) {
  window.dispatchEvent(new CustomEvent('strato-order-open', { detail: { id } }))
}

export default function OrderDrawer() {
  const { items, total, details, number, changeQty, setField, selectNumber, href, canSend } = useCart()
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const onOpen = () => {
      lastFocus.current = document.activeElement as HTMLElement
      setOpen(true)
    }
    window.addEventListener('strato-order-open', onOpen)
    return () => window.removeEventListener('strato-order-open', onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      lastFocus.current?.focus()
    }
  }, [open])

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50">
          <button
            aria-label="Close order panel"
            className="absolute inset-0 bg-[#171512]/55 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[#171512] bg-[#f7f0e4] text-[#171512] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#171512]/15 px-6 py-5">
              <div>
                <p className="mono-label text-[#c2472e]">Order enquiry</p>
                <h2 className="font-display mt-1 text-3xl">Build your box.</h2>
              </div>
              <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Close order panel" className="p-2 transition-colors hover:bg-[#171512]/5">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              <p className="text-sm leading-relaxed text-[#171512]/55">Pick your cups and add your details. We will confirm availability and pricing on WhatsApp.</p>

              <ul className="mt-6 space-y-3">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 border border-[#171512]/15 bg-white/45 p-3">
                    <img src={item.image} alt={item.name} className="h-20 w-20 shrink-0 border border-[#171512]/10 object-cover grayscale-[0.15]" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="mono-label text-[#c2472e]">{item.price}</p>
                          <h3 className="font-display mt-0.5 truncate text-xl">{item.name}</h3>
                        </div>
                        <span className="font-mono text-xs text-[#171512]/45">{String(item.qty).padStart(2, '0')}</span>
                      </div>
                      <div className="mt-3 flex items-center border border-[#171512]/25 w-fit">
                        <button
                          onClick={() => changeQty(item.id, item.qty - 1)}
                          className="px-3 py-1 text-lg leading-none transition-colors hover:bg-[#171512] hover:text-[#f7f0e4]"
                          aria-label={`Remove one ${item.name}`}
                        >−</button>
                        <output className="min-w-7 text-center font-mono text-xs">{item.qty}</output>
                        <button
                          onClick={() => changeQty(item.id, item.qty + 1)}
                          className="px-3 py-1 text-lg leading-none transition-colors hover:bg-[#171512] hover:text-[#f7f0e4]"
                          aria-label={`Add one ${item.name}`}
                        >+</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-3">
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#171512]/50">
                  Your name
                  <input
                    value={details.name}
                    onChange={(event) => setField('name', event.target.value)}
                    placeholder="Name"
                    className="mt-2 w-full border border-[#171512]/20 bg-white/50 px-3 py-3 font-sans text-sm normal-case tracking-normal text-[#171512] outline-none placeholder:text-[#171512]/35 focus:border-[#c2472e]"
                  />
                </label>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#171512]/50">
                  Area in Erode
                  <input
                    value={details.area}
                    onChange={(event) => setField('area', event.target.value)}
                    placeholder="Area"
                    className="mt-2 w-full border border-[#171512]/20 bg-white/50 px-3 py-3 font-sans text-sm normal-case tracking-normal text-[#171512] outline-none placeholder:text-[#171512]/35 focus:border-[#c2472e]"
                  />
                </label>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#171512]/50">
                  Notes
                  <input
                    value={details.notes}
                    onChange={(event) => setField('notes', event.target.value)}
                    placeholder="Anything we should know?"
                    className="mt-2 w-full border border-[#171512]/20 bg-white/50 px-3 py-3 font-sans text-sm normal-case tracking-normal text-[#171512] outline-none placeholder:text-[#171512]/35 focus:border-[#c2472e]"
                  />
                </label>
              </div>

              <div className="mt-6 border-t border-[#171512]/15 pt-4">
                <p className="mono-label text-[#171512]/45">Choose whatsapp number.</p>
                <div className="mt-4 grid gap-2">
                  {WHATSAPP_NUMBERS.map((entry) => (
                    <label key={entry.value} className={`flex cursor-pointer items-center gap-3 border px-3 py-3 text-sm transition-colors ${number === entry.value ? 'border-[#c2472e] bg-[#c2472e]/5 text-[#171512]' : 'border-[#171512]/20 text-[#171512]/70 hover:border-[#171512]/45'}`}>
                      <input type="checkbox" checked={number === entry.value} onChange={() => selectNumber(entry.value)} className="h-4 w-4 accent-[#c2472e]" />
                      <span className="font-mono tracking-[0.05em]">{entry.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#171512]/15 bg-[#f7f0e4] px-6 py-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#171512]/55">
                <span>Total cups</span>
                <span className="font-mono text-base text-[#171512]">{total}</span>
              </div>
              <a
                href={canSend ? href : undefined}
                aria-disabled={!canSend}
                className={`mt-4 flex w-full items-center justify-center gap-2 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] transition-colors ${canSend ? 'bg-[#c2472e] text-white hover:bg-[#171512]' : 'cursor-not-allowed border border-[#171512]/15 bg-[#171512]/5 text-[#171512]/35'}`}
              >
                Send on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
              {!canSend && <p className="mt-2 text-center text-[0.65rem] text-[#171512]/40">Add cups, your name, Erode area, notes, and a number to continue.</p>}
              <Link to="/cart" onClick={() => setOpen(false)} className="mt-3 block text-center text-[0.65rem] uppercase tracking-[0.18em] text-[#171512]/55 underline underline-offset-4 hover:text-[#c2472e]">View full cart</Link>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
