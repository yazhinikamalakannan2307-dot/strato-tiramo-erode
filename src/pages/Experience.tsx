import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { site } from '../data/site'
import useReveal from '../hooks/useReveal'
import Experience3D from '../components/Experience3D'
import { AnimatedModelCard } from '../components/AnimatedModel'
import FeedbackButton from '../components/FeedbackButton'
import FeedbackWall from '../components/FeedbackWall'

export default function Experience() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)

  return (
    <div ref={root} className="pt-24">
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <p className="section-label" data-reveal>07 / The experience</p>
        <h1 className="font-display mt-5 max-w-5xl text-[clamp(3.2rem,7.6vw,7rem)] uppercase leading-[0.9]" data-reveal>Go beneath<br /><em className="font-normal text-[#c2472e]">the spoon.</em></h1>
        <p className="mt-6 max-w-xl text-[#171512]/60" data-reveal>Scroll through the layers and see the craft that goes into every STRATO TIRAMO cup.</p>
        <div data-reveal><FeedbackButton /></div>
      </section>

      <FeedbackWall />

      <section className="border-y border-white/10 bg-[#0c0a09] py-20 text-[#f7f0e4]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <p className="mono-label text-[#ff6b3d]" data-reveal>Meet the character</p>
          <h2 className="font-display mt-5 max-w-2xl text-5xl leading-none sm:text-6xl" data-reveal>The face of STRATO.</h2>
          <p className="mt-5 max-w-xl text-sm text-white/55" data-reveal>Move your cursor over the model to turn it. It rests when you stop.</p>
          <div className="mt-12" data-reveal>
            <AnimatedModelCard url="/assets/models/strato-mascot.glb" title="The Tiramisu" clip="Blink" scale={1.25} />
          </div>
        </div>
      </section>

      <Experience3D />

      <section className="relative py-28">
        <img src="/assets/images/experience_parallax_banner_1795255133792.jpg" alt="Tiramisu banner" className="absolute inset-0 h-full w-full object-cover grayscale-[30%]" loading="lazy" />
        <div className="absolute inset-0 bg-[#171512]/70" />
        <div className="relative mx-auto max-w-3xl px-5 text-center text-[#f1ece3]" data-reveal>
          <p className="mono-label text-[#e07a5f]">The invitation</p>
          <h2 className="font-display mt-5 text-5xl sm:text-6xl">Now come taste it.</h2>
          <div className="mx-auto mt-6 h-[3px] w-20 bg-[#c2472e]" />
          <Link to="/location" className="btn-primary mt-8 !bg-[#c2472e]">Find us <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12" data-reveal>
        <div className="grid gap-5 sm:grid-cols-3">
          {site.products.map((p, i) => (
            <Link key={p.id} to="/flavours" className="group relative overflow-hidden border border-[#171512]/15">
              <img src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover grayscale-[20%] transition-all group-hover:scale-105 group-hover:grayscale-0" loading="lazy" />
              <span className="absolute left-0 top-0 bg-[#c2472e] px-3 py-1 mono-label text-white">0{i + 1}</span>
              <div className="flex items-center justify-between border-t border-[#171512]/15 px-5 py-4">
                <h3 className="font-display text-2xl">{p.name}</h3>
                <span className="mono-label text-[#171512]/40">{p.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
