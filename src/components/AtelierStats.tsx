const STATS = [
  { value: '24', suffix: 'h', label: 'Chilled and delivered at its best' },
  { value: '05', suffix: '', label: 'Layers in every signature cup' },
  { value: '100', suffix: '%', label: 'Hand assembled, small batch' },
  { value: '00', suffix: '', label: 'Preservatives or shortcuts' },
]

export default function AtelierStats() {
  return (
    <section className="relative isolate overflow-hidden border-y border-white/10 bg-[#0c0a09] py-28 text-[#f7f0e4]">
      <div className="absolute inset-[-14%_0] -z-20">
        <img src="/assets/v3/banner.jpg" alt="" className="h-full w-full object-cover opacity-35 saturate-[0.85]" loading="lazy" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0c0a09] via-[#0c0a09]/65 to-[#0c0a09]" />
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="mono-label text-[#ff6b3d]">The atelier / in numbers</p>
        <h2 className="font-display mt-5 max-w-3xl text-5xl leading-none sm:text-6xl">Small kitchen.<br /><em className="font-normal text-[#ff6b3d]">Serious standards.</em></h2>
        <div className="mt-16 grid grid-cols-2 border-t border-white/15 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="border-b border-white/15 py-6 pr-4 md:border-b-0 md:border-l md:pl-6 md:first:border-l-0 md:first:pl-0">
              <p className="font-display text-5xl leading-none sm:text-6xl">{stat.value}<span className="text-2xl text-[#ff6b3d]">{stat.suffix}</span></p>
              <p className="mt-3 max-w-[22ch] text-xs leading-relaxed text-white/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
