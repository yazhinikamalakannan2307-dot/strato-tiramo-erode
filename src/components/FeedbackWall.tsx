import { Star } from 'lucide-react'
import { useFeedback } from '../state/feedback'

export default function FeedbackWall() {
  const { entries } = useFeedback()

  return (
    <section className="border-t border-[#171512]/15 py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="section-label" data-reveal>From our customers</p>
        <h2 className="font-display mt-4 max-w-2xl text-5xl leading-none sm:text-6xl" data-reveal>Notes from the spoon.</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#171512]/55" data-reveal>Real words from people who have tasted our cups. Your note stays right here on this page.</p>

        {entries.length === 0 ? (
          <p className="mt-10 border border-dashed border-[#171512]/20 p-8 text-sm text-[#171512]/45" data-reveal>No feedback yet. Be the first to share your experience.</p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry) => (
              <article key={entry.id} className="flex flex-col border border-[#171512]/15 bg-white/40 p-6">
                <div className="flex gap-1 text-[#c2472e]" aria-label={`${entry.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <Star key={value} className={`h-4 w-4 ${value <= entry.rating ? 'text-[#c2472e]' : 'text-[#171512]/15'}`} fill={value <= entry.rating ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#171512]/70">“{entry.message}”</p>
                <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#171512]/10 pt-4">
                  <span className="font-display text-xl">{entry.name}</span>
                  <time className="mono-label text-[0.55rem] text-[#171512]/40" dateTime={entry.createdAt}>
                    {new Date(entry.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </time>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
