import { useEffect, useRef, useState } from 'react'

const STEPS = [
  { n: '01', title: 'Cocoa veil', text: 'A fine dusting of cocoa closes the cup — bittersweet, aromatic, never heavy.', tag: 'Finish' },
  { n: '02', title: 'Mascarpone cream', text: 'Fresh mascarpone whipped into a silky cream that holds its shape without feeling dense.', tag: 'Silky' },
  { n: '03', title: 'Espresso sponge', text: 'Sponge soaked just enough with slow-brewed espresso to stay soft, never soggy.', tag: 'Bold' },
  { n: '04', title: 'Second cream', text: 'Another layer of cream balances the coffee and keeps every spoonful light.', tag: 'Balanced' },
  { n: '05', title: 'Sponge base', text: 'The foundation: tender sponge that soaks up the layers above as it rests.', tag: 'Foundation' },
]

export default function StickyLayers() {
  const root = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    const section = root.current
    if (!section) return
    let raf = 0
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      if (distance <= 0) return
      const progress = Math.max(0, Math.min(1, -rect.top / distance))
      setVisible(Math.max(0, Math.min(STEPS.length, Math.ceil(progress * STEPS.length))))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={root} className="relative border-y border-white/10 bg-[#16110f] py-20 text-[#f7f0e4]" aria-label="Tiramisu layers">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
        <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:self-start">
          <div className="flex h-full flex-col items-center justify-center gap-6">
            <p className="mono-label self-start text-[#ff6b3d]">Cross section / 05 layers</p>
            <div className="cup-cross">
              <div className="cup-cross__fill">
                {STEPS.map((step, i) => (
                  <div key={step.n} data-b={i} className={`cross-band ${i < visible ? 'on' : 'hidden'}`}>
                    <span className="mono-label">{step.tag}</span>
                  </div>
                ))}
              </div>
              <div className="cup-cross__dust" />
              <div className="cup-cross__glass" />
              <div className="cup-cross__shine" />
            </div>
            <p className="mono-label text-white/40">Fig. 03 — The stack, from cocoa to sponge</p>
            <p className="mono-label text-center text-[0.55rem] text-white/30">Scroll to stack the layers · scroll back to reverse</p>
          </div>
        </div>

        <div>
          {STEPS.map((step, i) => (
            <article key={step.n} data-layer-step data-b={i} className={`flex min-h-[52vh] flex-col justify-center border-t border-white/12 py-12 transition-opacity duration-500 ${i < visible ? 'opacity-100' : 'opacity-45'}`}>
              <span className="mono-label text-[#ff6b3d]">Layer {step.n}</span>
              <h3 className="font-display mt-4 text-4xl leading-none sm:text-5xl">{step.title}</h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60">{step.text}</p>
              <span className={`mt-6 self-start border px-4 py-1.5 mono-label text-[0.55rem] transition-colors ${i < visible ? 'border-[#ff6b3d] text-[#ff6b3d]' : 'border-white/20 text-white/40'}`}>{step.tag}</span>
            </article>
          ))}
          <div className="border-t border-white/12 py-8 text-center mono-label text-white/40">Scroll to explore each layer</div>
        </div>
      </div>
    </section>
  )
}
