import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Coffee, Milk, Clock, Leaf } from 'lucide-react'
import { site } from '../data/site'
import useReveal from '../hooks/useReveal'
import { ProductPreview3D } from '../components/three/TiramisuMascot'

const icons = { milk: Milk, coffee: Coffee, clock: Clock, leaf: Leaf }

export default function Philosophy() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)

  return (
    <div ref={root} className="pt-24">
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <p className="section-label" data-reveal>04 / Our philosophy</p>
        <h1 className="font-display mt-5 max-w-5xl text-[clamp(3.2rem,7.6vw,7rem)] uppercase leading-[0.9]" data-reveal>Simple things,<br /><em className="font-normal text-[#c2472e]">exceptionally well.</em></h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#171512]/65" data-reveal>{site.philosophy.intro}</p>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {site.principles.map((p) => {
            const Icon = icons[p.icon as keyof typeof icons] ?? Leaf
            return (
              <article key={p.number} className="grid grid-cols-[4rem_1fr] gap-5 border-t-2 border-[#171512] pt-6" data-reveal>
                <div>
                  <span className="font-display text-4xl text-[#c2472e]">{p.number}</span>
                  <Icon className="mt-4 h-6 w-6 text-[#171512]/45" />
                </div>
                <div>
                  <h2 className="font-display text-3xl">{p.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#171512]/60">{p.text}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#171512] py-24 text-[#f1ece3]">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
          <div className="h-[30rem] border border-white/15 bg-white/[0.03]" data-reveal>
            <ProductPreview3D accent="#c2472e" />
          </div>
          <div data-reveal>
            <p className="mono-label text-[#e07a5f]">The STRATO way</p>
            <h2 className="font-display mt-5 text-5xl leading-none sm:text-6xl">Layered with intention.</h2>
            <p className="mt-6 text-white/60">Sponge, cream, sponge, cream, cocoa. Simple ingredients, assembled with precision — that is the whole philosophy.</p>
            <ol className="mt-9 grid gap-3 border-t border-white/15 pt-6 text-xs uppercase tracking-[0.16em] text-white/55 sm:grid-cols-2">
              {[['01', 'Espresso sponge'], ['02', 'Fresh mascarpone'], ['03', 'Second sponge'], ['04', 'Cocoa finish']].map(([n, label]) => (
                <li key={n} className="flex gap-3"><span className="text-[#e07a5f]">{n}</span>{label}</li>
              ))}
            </ol>
            <Link to="/experience" className="btn-primary mt-9 !bg-[#c2472e]">Explore in 3D <ArrowUpRightIcon /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}
