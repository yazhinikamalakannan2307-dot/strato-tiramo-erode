import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Leaf, Clock } from 'lucide-react'
import { site } from '../data/site'
import useReveal from '../hooks/useReveal'
import VideoMascot from '../components/VideoMascot'
import Brand from '../components/Brand'

export default function Story() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)

  return (
    <div ref={root} className="pt-24">
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <p className="section-label" data-reveal>02 / Our story</p>
        <h1 className="font-display mt-5 max-w-5xl text-[clamp(3.2rem,7.6vw,7rem)] uppercase leading-[0.9]" data-reveal>Layers of passion,<br /><em className="font-normal text-[#c2472e]">made by hand.</em></h1>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div data-reveal>
            <div className="rule mb-8" />
            {site.story.paragraphs.map((p, i) => (
              <div key={p} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[#171512]/12 py-7">
                <span className="font-display text-2xl text-[#c2472e]">0{i + 1}</span>
                <p className="max-w-2xl text-lg leading-relaxed text-[#171512]/70">{p}</p>
              </div>
            ))}
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/flavours" className="btn-primary">Meet the flavours <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/philosophy" className="btn-outline">Our philosophy</Link>
            </div>
          </div>

          <div className="relative" data-reveal>
            <div className="frame frame-red tick relative z-10 aspect-[4/5] bg-[#e8e1d6]">
              <span className="mono-label absolute -top-7 left-0 text-[#171512]/50">Fig. 02 / The maker</span>
              <VideoMascot className="absolute inset-0 z-10 h-full w-full cursor-pointer" onClick={() => window.dispatchEvent(new Event('strato-jump'))} />
              <span className="absolute bottom-0 left-0 bg-[#171512] px-5 py-3 mono-label text-white">Erode, Tamil Nadu</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#171512]/15 bg-[#e8e1d6] py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="section-label" data-reveal>What we stand for</p>
          <h2 className="font-display mt-4 max-w-2xl text-5xl leading-none sm:text-6xl" data-reveal>Nothing rushed. Nothing fake.</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { icon: Heart, title: 'Made with love', text: 'Every cup is assembled by hand, with the same care we would give family.' },
              { icon: Leaf, title: 'Honest ingredients', text: 'Fresh mascarpone, real espresso and no preservatives. Ever.' },
              { icon: Clock, title: 'Fresh, always', text: 'Small batches made daily and chilled before they reach you.' },
            ].map(({ icon: Icon, title, text }, i) => (
              <article key={title} className="border-t-2 border-[#171512] pt-6" data-reveal>
                <div className="flex items-start justify-between">
                  <Icon className="h-7 w-7 text-[#c2472e]" />
                  <span className="mono-label text-[#171512]/30">0{i + 1}</span>
                </div>
                <h3 className="font-display mt-8 text-3xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#171512]/60">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12" data-reveal>
        <div className="relative overflow-hidden border border-[#171512] bg-[#171512] px-8 py-20 text-center text-[#f1ece3] sm:px-16">
          <Brand className="relative text-[#e07a5f]" />
          <p className="font-display relative mt-6 text-4xl sm:text-5xl">One spoon. A whole lot of joy.</p>
          <Link to="/location" className="btn-primary relative mt-8 !bg-[#c2472e]">Find STRATO TIRAMO</Link>
        </div>
      </section>
    </div>
  )
}
