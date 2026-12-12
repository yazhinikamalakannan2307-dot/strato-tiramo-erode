import { useEffect, useRef, useState, type FormEvent } from 'react'
import { MessageCircle, Send, Star, X } from 'lucide-react'
import { useFeedback } from '../state/feedback'

export default function FeedbackButton() {
  const { addFeedback } = useFeedback()
  const [open, setOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [posted, setPosted] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement as HTMLElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      lastFocus.current?.focus()
    }
  }, [open])

  const canPost = rating > 0 && message.trim().length > 0

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canPost) return
    addFeedback({ name, rating, message })
    setPosted(true)
    setName('')
    setMessage('')
    setRating(0)
    setOpen(false)
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn-primary mt-8" data-cursor="Feedback">
        Share your experience <MessageCircle className="h-4 w-4" />
      </button>
      {posted && <p className="mt-3 text-xs text-[#c2472e]">Thanks — your feedback is live below.</p>}

      {open && (
        <div className="fixed inset-0 z-[110]">
          <button type="button" aria-label="Close feedback form" className="absolute inset-0 bg-[#171512]/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div role="dialog" aria-modal="true" aria-labelledby="feedback-title" className="absolute left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[#171512] bg-[#f7f0e4] p-6 text-[#171512] shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mono-label text-[#c2472e]">Customer feedback</p>
                <h2 id="feedback-title" className="font-display mt-2 text-3xl sm:text-4xl">Tell us how it tasted.</h2>
              </div>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close feedback form" className="p-2 transition-colors hover:bg-[#171512]/5">
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#171512]/55">Your note will appear on this page so other tiramisu lovers can read it too.</p>

            <form onSubmit={submit}>
              <div className="mt-6">
                <p className="mono-label text-[#171512]/45">Rate your experience.</p>
                <div className="mt-3 flex gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      aria-label={`${value} star${value === 1 ? '' : 's'}`}
                      aria-pressed={rating === value}
                      className={`grid h-11 w-11 place-items-center border transition-colors ${rating >= value ? 'border-[#c2472e] bg-[#c2472e] text-white' : 'border-[#171512]/20 text-[#171512]/45 hover:border-[#171512]/50'}`}
                    >
                      <Star className="h-4 w-4" fill={rating >= value ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#171512]/50">
                  Your name (optional)
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Name"
                    className="mt-2 w-full border border-[#171512]/20 bg-white/50 px-3 py-3 font-sans text-sm normal-case tracking-normal text-[#171512] outline-none placeholder:text-[#171512]/35 focus:border-[#c2472e]"
                  />
                </label>
                <label className="block text-[0.65rem] uppercase tracking-[0.18em] text-[#171512]/50">
                  Your experience
                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="What did you love? What can we improve?"
                    rows={4}
                    className="mt-2 w-full resize-none border border-[#171512]/20 bg-white/50 px-3 py-3 font-sans text-sm normal-case tracking-normal text-[#171512] outline-none placeholder:text-[#171512]/35 focus:border-[#c2472e]"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={!canPost}
                className={`mt-6 flex w-full items-center justify-center gap-2 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] transition-colors ${canPost ? 'bg-[#c2472e] text-white hover:bg-[#171512]' : 'cursor-not-allowed border border-[#171512]/15 bg-[#171512]/5 text-[#171512]/35'}`}
              >
                Post feedback <Send className="h-4 w-4" />
              </button>
              {!canPost && <p className="mt-2 text-center text-[0.65rem] text-[#171512]/40">Choose a rating and write your experience to post it.</p>}
            </form>
          </div>
        </div>
      )}
    </>
  )
}
