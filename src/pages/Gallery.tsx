import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { site } from '../data/site'
import useReveal from '../hooks/useReveal'

const TILES = [
  { src: site.gallery[1].src, alt: site.gallery[1].alt, label: 'Layer by layer', cls: 'sm:col-span-5 sm:row-span-2' },
  { src: site.gallery[2].src, alt: site.gallery[2].alt, label: 'Our signature', cls: 'sm:col-span-7' },
  { src: site.gallery[0].src, alt: site.gallery[0].alt, label: 'The first spoonful', cls: 'sm:col-span-4' },
  { src: site.gallery[3].src, alt: site.gallery[3].alt, label: 'Cocoa atelier', cls: 'sm:col-span-3' },
  { src: site.gallery[4].src, alt: site.gallery[4].alt, label: 'Made fresh daily', cls: 'sm:col-span-12 sm:aspect-[21/7]' },
]

export default function Gallery() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)
  const [active, setActive] = useState<number | null>(null)

  return (
    <div ref={root} className="pt-24">
      <section className="bg-[#f7f0e4] py-14 text-[#171512]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="section-label" data-reveal>05 / Visual diary</p>
          <h1 className="font-display mt-5 max-w-5xl text-[clamp(3.2rem,7.6vw,7rem)] uppercase leading-[0.9]" data-reveal>Moments worth<br /><em className="font-normal text-[#c2472e]">savouring.</em></h1>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6" data-reveal>
            <p className="max-w-xl text-[#171512]/60">From the first spoonful to the final dust of cocoa — a visual diary of our kitchen.</p>
            <a href={site.contact.instagramUrl} target="_blank" rel="noreferrer" className="btn-outline">{site.contact.instagram} <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-4" data-reveal>
            {TILES.map((tile, i) => (
              <button key={tile.src} className={`collage-tile aspect-[4/3] text-left sm:aspect-auto sm:min-h-[220px] ${tile.cls}`} onClick={() => setActive(i)} aria-label={`Open ${tile.label}`} data-cursor="View">
                <img src={tile.src} alt={tile.alt} className="h-full w-full object-cover grayscale-[20%]" loading="lazy" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0c0a09]/85 to-transparent px-4 py-3 mono-label text-white">
                  <span className="text-[#ff6b3d]">0{i + 1}</span><span>{tile.label}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="mt-12 border-t border-[#171512]/15 pt-8 text-center" data-reveal>
            <Link to="/location" className="btn-outline">Find us in Erode</Link>
          </div>
        </div>
      </section>

      {active !== null && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#0c0a09]/88 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setActive(null)}>
          <button className="absolute right-6 top-6 grid h-12 w-12 place-items-center bg-[#ff6b3d] text-[#0c0a09]" onClick={() => setActive(null)} aria-label="Close"><X className="h-6 w-6" /></button>
          <img src={TILES[active].src} alt={TILES[active].alt} className="max-h-[82vh] max-w-full border border-white/20 object-contain" />
        </div>
      )}
    </div>
  )
}
