export function CoffeeBean({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <ellipse cx="20" cy="20" rx="12" ry="17" transform="rotate(32 20 20)" stroke="currentColor" strokeWidth="1.2" />
      <path d="M13 30C20 25 22 15 27 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

export function CocoaDotGrid({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {Array.from({ length: 49 }, (_, i) => (
        <circle key={i} cx={10 + (i % 7) * 17} cy={10 + Math.floor(i / 7) * 17} r="1.4" fill="currentColor" opacity={0.25 + ((i * 37) % 60) / 100} />
      ))}
    </svg>
  )
}

export function Swoosh({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 80" className={className} fill="none" aria-hidden="true">
      <path d="M4 60C70 8 190 4 296 38" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 8" />
    </svg>
  )
}
