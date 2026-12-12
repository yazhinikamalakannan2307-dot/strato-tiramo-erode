import { useRef, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import Brand from '../components/Brand'
import StickyLayers from '../components/StickyLayers'
import FlavourRail from '../components/FlavourRail'
import AtelierStats from '../components/AtelierStats'
import { openOrder } from '../components/OrderDrawer'
import { CoffeeBean, Swoosh } from '../components/Decor'

const HERO_TEXT = 'font-display text-[clamp(3.6rem,8.5vw,8rem)] uppercase leading-[0.84]'

function trackPointer(event: PointerEvent<HTMLElement>) {
  const node = event.currentTarget
  const rect = node.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  node.style.setProperty('--tx', `${(x * 2).toFixed(3)}`)
  node.style.setProperty('--ty', `${(y * 2).toFixed(3)}`)
}

function resetPointer(event: PointerEvent<HTMLElement>) {
  const node = event.currentTarget
  node.style.setProperty('--tx', '0')
  node.style.setProperty('--ty', '0')
}

export default function Home() {
  const reveal = useRef<HTMLDivElement>(null)

  const onHeroMove = (event: PointerEvent<HTMLElement>) => {
    trackPointer(event)
    const node = reveal.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom
    node.style.setProperty('--mx', inside ? `${event.clientX - rect.left}px` : '-1000px')
    node.style.setProperty('--my', inside ? `${event.clientY - rect.top}px` : '-1000px')
  }

  return (
    <div>
      <section
        className="hero-scene relative min-h-screen overflow-hidden bg-[#0c0a09] pt-[72px] text-[#f7f0e4]"
        onPointerMove={onHeroMove}
        onPointerLeave={(event) => {
          resetPointer(event)
          reveal.current?.style.setProperty('--mx', '-1000px')
          reveal.current?.style.setProperty('--my', '-1000px')
        }}
      >
        <div ref={reveal} className="hero-reveal absolute inset-y-0 right-0 w-full lg:w-[64%]">
          <img src="/assets/v3/hero.jpg" alt="Tiramisu editorial" className="h-full w-full object-cover opacity-100 brightness-150 saturate-125" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a09] via-[#0c0a09]/45 to-transparent" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_0%_40%,rgba(12,10,9,0.96),transparent_70%)]" />

        <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-[1400px] items-center gap-10 px-5 pb-28 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-[3px] w-12 bg-[#ff6b3d]" />
              <span className="mono-label text-white/55">{site.established}</span>
            </div>
            <div
              className="hero-title relative mt-8"
              onPointerMove={(event) => {
                const node = event.currentTarget
                const rect = node.getBoundingClientRect()
                node.style.setProperty('--mx', `${event.clientX - rect.left}px`)
                node.style.setProperty('--my', `${event.clientY - rect.top}px`)
              }}
            >
              <h1 className={`${HERO_TEXT} relative`}>
                <span className="hero-line"><span>Strato</span></span>
                <span className="hero-line"><span>Tiramo</span></span>
              </h1>
              <h1 aria-hidden="true" className={`${HERO_TEXT} hero-title-texture absolute inset-0`}>
                <span className="hero-line"><span>Strato</span></span>
                <span className="hero-line"><span>Tiramo</span></span>
              </h1>
            </div>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">{site.heroSub}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/flavours" className="btn-primary !bg-[#ff6b3d] !text-[#0c0a09] hover:!bg-white">Explore flavours <ArrowRight className="h-4 w-4" /></Link>
              <button onClick={() => openOrder()} className="btn-outline !border-white/40 !text-white hover:!bg-white hover:!text-[#0c0a09]" data-cursor="Order">Order now</button>
            </div>
            <div className="mt-12 flex items-center gap-5 border-t border-white/15 pt-6">
              <div className="flex gap-1">{site.products.map((p) => <span key={p.id} className="h-3 w-8" style={{ background: p.accent }} />)}</div>
              <p className="text-xs uppercase tracking-[0.14em] text-white/45">Three signatures. One obsession.</p>
            </div>
          </div>

          <div className="relative h-[26rem] sm:h-[34rem] lg:h-[40rem]">
            <svg viewBox="0 0 120 120" className="hero-stamp-float absolute right-0 top-2 z-20 h-24 w-24 text-[#f7f0e4] sm:h-28 sm:w-28" aria-hidden="true">
              <defs><path id="heroCircle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text className="mono-label" fill="currentColor"><textPath href="#heroCircle">STRATO TIRAMO • MADE FRESH • ERODE • </textPath></text>
              <circle cx="60" cy="60" r="23" fill="#ff6b3d" />
              <text x="60" y="65" textAnchor="middle" className="font-display text-xl fill-[#0c0a09]">S/T</text>
            </svg>
            <CoffeeBean className="hero-bean absolute -left-4 bottom-16 h-14 w-14 text-[#ff6b3d]/70" />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex border-t border-white/15 bg-[#0c0a09]/55 backdrop-blur-md">
          {[['EST.', '2024'], ['BASED IN', 'Erode, TN'], ['LAYERS', '05']].map(([label, value], i) => (
            <div key={label} className={`flex-1 px-5 py-4 sm:px-8 ${i < 2 ? 'border-r border-white/15' : ''}`}>
              <span className="mono-label block text-white/40">{label}</span>
              <strong className="font-display mt-1 block text-2xl font-normal">{value}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="overflow-hidden bg-[#ff6b3d] py-4 text-[#0c0a09]">
        <div className="flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }, (_, k) => (
            <span key={k} className="flex items-center gap-10 font-display text-xl uppercase tracking-[0.16em]">
              {['Real mascarpone', 'Slow espresso', 'No shortcuts', 'Made fresh daily'].map((t) => <span key={t} className="flex items-center gap-10">{t}<span>✳</span></span>)}
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="relative" data-reveal>
          <div
            className="craft-frame tilt-card frame overflow-hidden"
            onPointerMove={trackPointer}
            onPointerLeave={resetPointer}
          ><img src="/assets/images/intro_layered_craft_1795255133233.jpg" alt="Layered tiramisu craft" className="craft-frame__img aspect-[4/3] w-full object-cover grayscale-[15%]" loading="lazy" /></div>
          <div className="stamp absolute -bottom-8 right-0"><span className="mono-label text-[0.5rem] leading-tight">Hand<br />layered<br />daily</span></div>
        </div>
        <div data-reveal>
          <p className="section-label">Our craft</p>
          <h2 className="font-display mt-5 text-5xl leading-none sm:text-6xl">Patience you can taste.</h2>
          <div className="red-rule mt-6" />
          <Swoosh className="mt-4 w-44 text-[#c2472e]/45" />
          <p className="mt-6 max-w-lg leading-relaxed text-[#171512]/65">{site.story.paragraphs[1]}</p>
          <Link to="/philosophy" className="btn-outline mt-8">Our philosophy <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <StickyLayers />
      <FlavourRail />
      <AtelierStats />

      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#171512]/15 pb-7" data-reveal>
          <div>
            <p className="section-label">Visual diary</p>
            <h2 className="font-display mt-4 text-5xl leading-none sm:text-6xl">Moments worth savouring.</h2>
          </div>
          <Link to="/gallery" className="btn-outline">Full gallery <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4" data-reveal>
          {site.gallery.slice(0, 4).map((item, i) => (
            <Link to="/gallery" key={item.src} className="gallery-tile tilt-card group relative aspect-square overflow-hidden bg-[#171512]" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
              <img src={item.src} alt={item.alt} className="gallery-tile__img h-full w-full object-cover grayscale-[25%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-[#c2472e] px-3 py-2 mono-label text-white transition-transform group-hover:translate-y-0">0{i + 1} / {item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-28 sm:px-8 lg:px-12" data-reveal>
        <div className="cta-panel relative overflow-hidden border border-[#171512] bg-[#171512] px-8 py-16 text-[#f7f0e4] sm:px-16" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
          <span className="cta-panel__letter pointer-events-none absolute -left-4 -top-16 font-display text-[18rem] leading-none text-white/[0.03]">T</span>
          <Brand className="relative text-[#ff6b3d]" />
          <h2 className="font-display relative mt-6 max-w-3xl text-5xl leading-none sm:text-6xl">Your next favourite spoonful awaits.</h2>
          <div className="mt-6 h-[3px] w-20 bg-[#ff6b3d]" />
          <p className="relative mt-6 max-w-xl text-sm text-white/55">Order via WhatsApp or find us in Erode. Prices available on request.</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <button onClick={() => openOrder()} className="btn-primary !bg-[#ff6b3d] !text-[#0c0a09]">Order enquiry <ArrowUpRight className="h-4 w-4" /></button>
            <Link to="/location" className="btn-outline !border-white/40 !text-white hover:!bg-white hover:!text-[#171512]">Find us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
