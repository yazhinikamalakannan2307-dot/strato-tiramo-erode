import { useEffect, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../state/cart'
import { openOrder } from './OrderDrawer'

export default function OrderFab() {
  const [show, setShow] = useState(false)
  const { total } = useCart()
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      onClick={() => openOrder()}
      className={`fixed bottom-5 right-5 z-[90] flex items-center gap-2 bg-[#c2472e] px-5 py-4 mono-label text-white shadow-xl transition-all duration-300 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'}`}
      aria-label="Open order enquiry"
    >
      <ShoppingBag className="h-4 w-4" /> Order <span className="font-mono text-[0.65rem] text-white/70">{total}</span>
    </button>
  )
}
