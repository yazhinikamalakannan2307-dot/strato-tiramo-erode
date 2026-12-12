import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import VideoMascot from './VideoMascot'

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const started = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(100, ((now - started) / 1500) * 100)
      setProgress(Math.round(p))
      if (p < 100) raf = requestAnimationFrame(tick)
      else window.setTimeout(() => { setLeaving(true); window.setTimeout(onDone, 520) }, 180)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#171512] text-[#f1ece3]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative flex h-48 w-48 items-center justify-center">
            <VideoMascot mini className="absolute inset-0" />
          </div>
          <p className="font-display mt-4 text-4xl tracking-[0.22em]">STRATO TIRAMO</p>
          <p className="mono-label mt-2 text-[#e07a5f]">Layering happiness</p>
          <div className="mt-9 h-[2px] w-56 bg-white/15">
            <motion.div className="h-full bg-[#c2472e]" animate={{ width: `${progress}%` }} />
          </div>
          <p className="mono-label mt-3 text-xs text-white/50">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
