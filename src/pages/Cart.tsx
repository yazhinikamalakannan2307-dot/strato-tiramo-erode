import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Minus, Plus, Trash2 } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import { useCart, WHATSAPP_NUMBERS } from '../state/cart'

export default function Cart() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)
  const { items, total, details, number, changeQty, clear, setField, selectNumber, message, href, canSend } = useCart()
  const ordered = items.filter((item) => item.qty > 0)

  return (
    <div ref={root} className="pt-24">
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <p className="section-label" data-reveal>08 / Your box</p>
        <h1 className="font-display mt-4 max-w-3xl text-6xl leading-[0.9] sm:text-7xl lg:text-8xl" data-reveal>Your cart.</h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#171512]/55" data-reveal>
          {ordered.length ? 'Your hand-picked cups are ready. Add your details and send the enquiry straight to our team.' : 'A little something is missing. Pick a flavour and build your box.'}
        </p>

        {ordered.length === 0 ? (
          <div className="mt-12 max-w-xl border border-[#171512]/15 bg-white/40 p-8" data-reveal>
            <h2 className="font-display text-3xl">Your box is empty.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#171512]/55">Classic, chocolate, or biscoff. Start with one and add more later.</p>
            <Link to="/flavours" className="btn-primary mt-6">Explore flavours <ArrowRight className="h-4 w-4" /></Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div data-reveal>
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="mono-label text-[#c2472e]">Your items</p>
                <button onClick={clear} className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.16em] text-[#171512]/45 transition-colors hover:text-[#c2472e]">
                  <Trash2 className="h-3.5 w-3.5" /> Clear cart
                </button>
              </div>
              <ul className="border-t border-[#171512]/15">
                {ordered.map((item) => (
                  <li key={item.id} className="grid grid-cols-[5rem_1fr_auto] items-start gap-4 border-b border-[#171512]/15 py-5 sm:grid-cols-[7rem_1fr_auto]">
                    <div className="frame aspect-square overflow-hidden">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover grayscale-[0.15]" />
                    </div>
                    <div className="min-w-0">
                      <p className="mono-label text-[#c2472e]">{item.price}</p>
                      <h2 className="font-display mt-1 text-2xl sm:text-3xl">{item.name}</h2>
                      <p className="mt-2 text-xs text-[#171512]/45">Chilled · hand layered · made in Erode</p>
                    </div>
                    <div className="flex items-center border border-[#171512]/25">
                      <button
                        onClick={() => changeQty(item.id, item.qty - 1)}
                        className="px-3 py-2 text-lg leading-none transition-colors hover:bg-[#171512] hover:text-[#f7f0e4]"
                        aria-label={`Remove one ${item.name}`}
                      ><Minus className="h-3.5 w-3.5" /></button>
                      <output className="min-w-8 text-center font-mono text-sm">{item.qty}</output>
                      <button
                        onClick={() => changeQty(item.id, item.qty + 1)}
                        className="px-3 py-2 text-lg leading-none transition-colors hover:bg-[#171512] hover:text-[#f7f0e4]"
                        aria-label={`Add one ${item.name}`}
                      ><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-end justify-between border-t border-[#171512] pt-4">
                <div>
                  <p className="mono-label text-[#171512]/45">Total cups</p>
                  <p className="mt-1 text-xs text-[#171512]/45">Price shared on enquiry.</p>
                </div>
                <strong className="font-display text-5xl">{total}</strong>
              </div>
            </div>

            <aside className="self-start border border-[#171512] bg-[#171512] p-6 text-[#f7f0e4] lg:sticky lg:top-24" data-reveal>
              <p className="mono-label text-[#e07a5f]">Checkout</p>
              <h2 className="font-display mt-2 text-3xl">Send your order.</h2>

              <div className="mt-6 grid gap-3">
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-white/45">
                  Your name
                  <input
                    value={details.name}
                    onChange={(event) => setField('name', event.target.value)}
                    placeholder="Name"
                    className="mt-2 w-full border border-white/20 bg-white/[0.04] px-3 py-3 font-sans text-sm normal-case tracking-normal text-white outline-none placeholder:text-white/30 focus:border-[#ff6b3d]"
                  />
                </label>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-white/45">
                  Area in Erode
                  <input
                    value={details.area}
                    onChange={(event) => setField('area', event.target.value)}
                    placeholder="Area"
                    className="mt-2 w-full border border-white/20 bg-white/[0.04] px-3 py-3 font-sans text-sm normal-case tracking-normal text-white outline-none placeholder:text-white/30 focus:border-[#ff6b3d]"
                  />
                </label>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-white/45">
                  Notes
                  <input
                    value={details.notes}
                    onChange={(event) => setField('notes', event.target.value)}
                    placeholder="Anything we should know?"
                    className="mt-2 w-full border border-white/20 bg-white/[0.04] px-3 py-3 font-sans text-sm normal-case tracking-normal text-white outline-none placeholder:text-white/30 focus:border-[#ff6b3d]"
                  />
                </label>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4">
                <p className="mono-label text-white/45">Choose whatsapp number.</p>
                <div className="mt-4 grid gap-2">
                  {WHATSAPP_NUMBERS.map((entry) => (
                    <label key={entry.value} className={`flex cursor-pointer items-center gap-3 border px-3 py-3 text-sm transition-colors ${number === entry.value ? 'border-[#ff6b3d] bg-white/[0.06] text-white' : 'border-white/20 text-white/60 hover:border-white/45'}`}>
                      <input type="checkbox" checked={number === entry.value} onChange={() => selectNumber(entry.value)} className="h-4 w-4 accent-[#ff6b3d]" />
                      <span className="font-mono tracking-[0.05em]">{entry.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <pre className="mt-5 max-h-40 overflow-auto border border-white/15 bg-white/[0.03] p-3 text-[0.65rem] leading-relaxed text-white/55 whitespace-pre-wrap">{message}</pre>

              <a
                href={canSend ? href : undefined}
                aria-disabled={!canSend}
                className={`mt-4 flex w-full items-center justify-center gap-2 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] transition-colors ${canSend ? 'bg-[#ff6b3d] text-[#171512] hover:bg-white' : 'cursor-not-allowed border border-white/15 bg-white/[0.04] text-white/35'}`}
              >
                Send on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
              {!canSend && <p className="mt-2 text-center text-[0.65rem] text-white/40">Add your name, Erode area, notes, and a number to continue.</p>}
              <Link to="/flavours" className="mt-4 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.18em] text-white/50 underline underline-offset-4 hover:text-[#ff6b3d]">Continue shopping <ArrowRight className="h-3.5 w-3.5" /></Link>
            </aside>
          </div>
        )}
      </section>
    </div>
  )
}
