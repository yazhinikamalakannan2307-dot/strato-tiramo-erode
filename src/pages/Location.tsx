import { useRef } from 'react'
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from 'lucide-react'
import { site } from '../data/site'
import useReveal from '../hooks/useReveal'
import VideoMascot from '../components/VideoMascot'
import { openOrder } from '../components/OrderDrawer'

export default function Location() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)

  return (
    <div ref={root} className="pt-24">
      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12">
        <p className="section-label" data-reveal>06 / Come find us</p>
        <h1 className="font-display mt-5 max-w-5xl text-[clamp(3.2rem,7.6vw,7rem)] uppercase leading-[0.9]" data-reveal>Fresh from Erode,<br /><em className="font-normal text-[#c2472e]">to you.</em></h1>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal>
            <div className="border-t-2 border-[#171512] pt-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#c2472e]" />
                <div>
                  <p className="mono-label text-[#171512]/40">Visit</p>
                  <p className="font-display mt-2 text-3xl">{site.contact.address}</p>
                  <p className="mt-2 text-sm text-[#171512]/45">{site.contact.hours}</p>
                  <a href={site.contact.mapsUrl} target="_blank" rel="noreferrer" className="btn-outline mt-6">Open in Maps <ArrowUpRight className="h-4 w-4" /></a>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t-2 border-[#171512] pt-6">
              <div className="flex items-start gap-4">
                <MessageCircle className="mt-1 h-6 w-6 shrink-0 text-[#c2472e]" />
                <div>
                  <p className="mono-label text-[#171512]/40">Order</p>
                  <p className="font-display mt-2 text-3xl">{site.contact.whatsapp}</p>
                  <p className="mt-2 text-sm text-[#171512]/45">Prices available on request.</p>
                  <button className="btn-primary mt-6" onClick={() => openOrder()}>Start order enquiry</button>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t-2 border-[#171512] pt-6">
              <div className="flex items-start gap-4">
                <Instagram className="mt-1 h-6 w-6 shrink-0 text-[#c2472e]" />
                <div>
                  <p className="mono-label text-[#171512]/40">Follow</p>
                  <a href={site.contact.instagramUrl} target="_blank" rel="noreferrer" className="font-display mt-2 inline-block text-3xl text-[#c2472e]">{site.contact.instagram}</a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[32rem] border border-[#171512] bg-[#e8e1d6]" data-reveal>
            <iframe
              title="Erode, Tamil Nadu map"
              src="https://maps.google.com/maps?q=Erode%2C%20Tamil%20Nadu%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 h-full w-full grayscale"
              loading="lazy"
            />
            <div className="absolute bottom-0 right-0 h-44 w-44 border-l border-t border-[#c2472e] bg-[#f1ece3]/90">
              <VideoMascot mini className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
