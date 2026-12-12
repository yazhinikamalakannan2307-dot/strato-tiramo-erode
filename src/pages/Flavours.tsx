import { useRef } from 'react'
import { site } from '../data/site'
import useReveal from '../hooks/useReveal'
import { openOrder } from '../components/OrderDrawer'

export default function Flavours() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)

  return (
    <div ref={root} className="pt-24">
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <p className="section-label" data-reveal>03 / The collection</p>
        <h1 className="font-display mt-5 max-w-5xl text-[clamp(3.2rem,7.6vw,7rem)] uppercase leading-[0.9]" data-reveal>Flavours worth<br /><em className="font-normal text-[#c2472e]">falling for.</em></h1>
        <p className="mt-6 max-w-xl text-[#171512]/60" data-reveal>Three signatures, each built layer by layer. Prices are available on request.</p>

        <div className="mt-16 space-y-24">
          {site.products.map((p, i) => (
            <article key={p.id} className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`} data-reveal>
              <div className="relative">
                <span className="pointer-events-none absolute -top-12 left-0 font-display text-[9rem] leading-none text-[#171512]/[0.06]">0{i + 1}</span>
                <div className="frame overflow-hidden">
                  <img src={p.image} alt={p.name} className="aspect-[5/4] w-full object-cover grayscale-[15%] transition-all duration-700 hover:grayscale-0" loading="lazy" />
                </div>
                <span className="absolute bottom-0 right-0 bg-[#c2472e] px-4 py-2 mono-label text-white">{p.price}</span>
              </div>
              <div>
                <p className="mono-label text-[#c2472e]">{p.tagline}</p>
                <h2 className="font-display mt-3 text-5xl leading-none sm:text-6xl">{p.name}</h2>
                <div className="red-rule mt-6" />
                <p className="mt-5 max-w-lg leading-relaxed text-[#171512]/65">{p.description}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {p.notes.map((n) => <span key={n} className="border border-[#171512]/20 px-4 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-[#171512]/60">{n}</span>)}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button className="btn-outline" onClick={() => openOrder(p.id)}>Add to order</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
