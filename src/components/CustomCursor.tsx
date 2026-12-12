import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = ref.current
    if (!node) return
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0
    const tick = () => {
      cx += (tx - cx) * 0.25
      cy += (ty - cy) * 0.25
      node.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) raf = requestAnimationFrame(tick)
      else raf = 0
    }
    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY
      node.classList.add('on')
      if (!raf) raf = requestAnimationFrame(tick)
      const target = (e.target as HTMLElement)?.closest?.('[data-cursor]') as HTMLElement | null
      const next = target?.getAttribute('data-cursor') || ''
      setLabel(next)
      node.classList.toggle('big', Boolean(next))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', () => node.classList.remove('on'))
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [])

  return <div ref={ref} className="custom-cursor" aria-hidden="true"><span>{label}</span></div>
}
