import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface Props {
  className?: string
  mini?: boolean
  onClick?: () => void
}

export default function VideoMascot({ className = '', mini = false, onClick }: Props) {
  const shell = useRef<HTMLDivElement>(null)
  const [jumping, setJumping] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = shell.current
    if (!node) return

    const onMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2
      const y = (event.clientY / window.innerHeight - 0.5) * 2
      gsap.to(node, {
        x: x * (mini ? 6 : 16),
        y: y * (mini ? 4 : 10),
        rotationY: x * 9,
        rotationX: -y * 6,
        duration: 1,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    const onJump = () => {
      setJumping(true)
      gsap.fromTo(node, { scale: 0.94 }, { scale: 1, duration: 0.65, ease: 'elastic.out(1, 0.45)' })
      window.setTimeout(() => setJumping(false), 600)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('strato-jump', onJump)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('strato-jump', onJump)
      gsap.killTweensOf(node)
    }
  }, [mini])

  return (
    <div
      ref={shell}
      className={`video-mascot relative select-none ${jumping ? 'is-jumping' : ''} ${className}`}
      style={{ perspective: 900 }}
      onClick={onClick}
      role="img"
      aria-label="Animated STRATO TIRAMO mascot made from the Tripo showcase video"
    >
      <div className={`h-full w-full ${mini ? '' : 'animate-float-soft'}`}>
        <img
          src={mini ? '/assets/tiramisu-poster.png' : '/assets/tiramisu-showcase.webp'}
          alt=""
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_26px_26px_rgba(36,20,15,0.22)]"
        />
      </div>
    </div>
  )
}
