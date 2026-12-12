export default function Brand({ className = '' }: { className?: string }) {
  return (
    <span className={`font-display tracking-[0.22em] ${className}`}>
      STRATO <span className="text-[#c2472e]">TIRAMO</span>
    </span>
  )
}
