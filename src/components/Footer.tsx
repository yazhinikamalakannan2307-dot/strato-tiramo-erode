import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react'
import { site } from '../data/site'
import { openOrder } from './OrderDrawer'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#171512] pt-20 text-[#f1ece3]">
      <div className="pointer-events-none absolute -right-20 top-0 font-display text-[20rem] leading-none text-white/[0.025]" aria-hidden="true">S</div>
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/15 pb-16 md:grid-cols-[1.5fr_0.8fr_1fr]">
          <div>
            <p className="mono-label text-[#e07a5f]">STRATO TIRAMO / ERODE</p>
            <h2 className="font-display mt-6 max-w-lg text-5xl leading-[0.92] sm:text-6xl">Indulge in every layer.</h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">{site.heroSub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => openOrder()} className="btn-primary !bg-[#c2472e] hover:!bg-white hover:!text-[#171512]">
                <Instagram className="h-4 w-4" /> Order enquiry
              </button>
              <Link to="/location" className="btn-outline !border-white/40 !text-white hover:!bg-white hover:!text-[#171512]">Find us <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div>
            <p className="mono-label mb-6 text-white/35">Index</p>
            <ul className="space-y-3 text-sm text-white/70">
              {[
                ['/', 'Home'], ['/story', 'Our Story'], ['/flavours', 'Flavours'],
                ['/philosophy', 'Philosophy'], ['/gallery', 'Gallery'], ['/experience', '3D Experience'],
                ['/cart', 'Cart'],
              ].map(([to, label], i) => (
                <li key={to}><Link className="group flex gap-3 transition-colors hover:text-[#e07a5f]" to={to}><span className="text-white/25">0{i + 1}</span>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono-label mb-6 text-white/35">Contact</p>
            <ul className="space-y-5 text-sm text-white/70">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e07a5f]" /><span>{site.contact.address}<br /><span className="text-white/35">{site.contact.hours}</span></span></li>
              <li className="flex gap-3"><MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e07a5f]" /><span>{site.contact.whatsapp}</span></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 py-8 text-[0.65rem] uppercase tracking-[0.2em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} STRATO TIRAMO. Made with care in Erode.</p>
          <p>{site.established}</p>
        </div>
      </div>
    </footer>
  )
}
