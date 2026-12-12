import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'
import { openOrder } from './OrderDrawer'

export default function FlavourRail() {
  const rail = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, scroll: 0 })

  useEffect(() => {
    const node = rail.current
    if (!node) return
    const update = () => {
      const max = node.scrollWidth - node.clientWidth
      if (fill.current) fill.current.style.width = `${max > 0 ? 16 + Math.min(1, node.scrollLeft / max) * 84 : 100}%`
    }
    node.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => { node.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  return (
    <section className="bg-[#f7f0e4] py-24 text-[#171512]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="section-label">The flavours / drag to explore</p>
            <h2 className="font-display mt-5 text-5xl leading-none sm:text-6xl">Pick your<br /><em className="font-normal text-[#c2472e]">obsession.</em></h2>
          </div>
          <div className="w-56">
            <div className="h-[2px] w-full bg-[#171512]/15"><div ref={fill} className="h-full bg-[#c2472e]" style={{ width: '16%' }} /></div>
            <p className="mono-label mt-3 text-[#171512]/40">01 — 03 / Swipe or scroll</p>
          </div>
        </div>
      </div>

      <div
        ref={rail}
        className="flavour-rail mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-12"
        onWheel={(e) => {
          const node = rail.current
          if (!node || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return
          const max = node.scrollWidth - node.clientWidth
          if ((e.deltaY > 0 && node.scrollLeft < max) || (e.deltaY < 0 && node.scrollLeft > 0)) {
            e.preventDefault()
            node.scrollLeft += e.deltaY
          }
        }}
        onPointerDown={(e) => {
          const node = rail.current
          if (!node || (e.pointerType === 'mouse' && e.button !== 0)) return
          drag.current = { down: true, x: e.clientX, scroll: node.scrollLeft }
          node.classList.add('dragging')
        }}
        onPointerMove={(e) => {
          const node = rail.current
          if (!node || !drag.current.down) return
          node.scrollLeft = drag.current.scroll - (e.clientX - drag.current.x)
        }}
        onPointerUp={() => {
          const node = rail.current
          drag.current.down = false
          node?.classList.remove('dragging')
        }}
        onPointerLeave={() => {
          const node = rail.current
          drag.current.down = false
          node?.classList.remove('dragging')
        }}
      >
        {site.products.map((p, i) => (
          <article key={p.id} className="w-[min(82vw,400px)] shrink-0 snap-start bg-[#171512] text-[#f7f0e4]" data-cursor="Add">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={p.image} alt={p.name} className="h-full w-full object-cover" draggable={false} loading="lazy" />
              <span className="font-display absolute left-5 top-4 text-5xl text-white/80">0{i + 1}</span>
            </div>
            <div className="p-6">
              <p className="mono-label text-[#ff6b3d]">{p.tagline}</p>
              <h3 className="font-display mt-2 text-3xl">{p.name}</h3>
              <p className="mt-3 min-h-[5em] text-sm leading-relaxed text-white/60">{p.description}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="mono-label text-white/40">{p.price}</span>
                <button className="flex items-center gap-2 bg-[#ff6b3d] px-4 py-3 mono-label text-[#0c0a09]" onClick={() => openOrder(p.id)} onPointerDown={(e) => e.stopPropagation()}>
                  Add <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
        <div className="flex w-[min(82vw,320px)] shrink-0 snap-start flex-col justify-between border border-dashed border-[#171512]/30 p-7 text-[#171512]">
          <p className="font-display text-3xl leading-tight">Can’t choose? Ask us what’s fresh today.</p>
          <button className="btn-outline self-start" onClick={() => openOrder()}>Start an enquiry</button>
        </div>
      </div>
    </section>
  )
}
