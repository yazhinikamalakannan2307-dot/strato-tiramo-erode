import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { site } from '../data/site'
import { useCart } from '../state/cart'
import { openOrder } from './OrderDrawer'

const links = [
  { to: '/', label: 'Home', n: '01' },
  { to: '/story', label: 'Story', n: '02' },
  { to: '/flavours', label: 'Flavours', n: '03' },
  { to: '/philosophy', label: 'Philosophy', n: '04' },
  { to: '/gallery', label: 'Gallery', n: '05' },
  { to: '/location', label: 'Visit', n: '06' },
  { to: '/experience', label: 'Experience', n: '07' },
  { to: '/cart', label: 'Cart', n: '08' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { total } = useCart()

  useEffect(() => { setOpen(false) }, [location.pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'border-[#171512]/15 bg-[#f1ece3]/95 backdrop-blur-md' : 'border-transparent'}`}>
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link to="/" className="group flex items-center gap-3" aria-label="STRATO TIRAMO home">
          <span className="grid h-9 w-9 place-items-center bg-[#c2472e]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path d="M4 8h16M4 12h16M4 16h16" stroke="#fff" strokeWidth="2" />
            </svg>
          </span>
          <span className="leading-none">
            <span className="font-display block text-lg tracking-[0.2em]">STRATO</span>
            <span className="mono-label block text-[0.5rem] tracking-[0.42em] text-[#c2472e]">TIRAMO</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `group flex items-baseline gap-1.5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] transition-colors ${isActive ? 'text-[#c2472e]' : 'text-[#171512]/65 hover:text-[#171512]'}`}>
              {({ isActive }) => (
                <>
                  <span className={`text-[0.5rem] ${isActive ? 'text-[#c2472e]' : 'text-[#171512]/30'}`}>{link.n}</span>
                  {link.label}
                  {link.to === '/cart' && <span className={`font-mono text-[0.6rem] ${isActive ? 'text-[#c2472e]' : 'text-[#171512]/40'}`}>{total}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => openOrder()} className="hidden items-center gap-2 border-b-2 border-[#c2472e] pb-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] sm:inline-flex" data-cursor="Order">
            Order <ArrowUpRight className="h-3.5 w-3.5 text-[#c2472e]" />
          </button>
          <a href={site.contact.instagramUrl} target="_blank" rel="noreferrer" className="hidden items-center text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#171512]/50 hover:text-[#c2472e] xl:inline">
            {site.contact.instagram}
          </a>
          <button className="grid h-10 w-10 place-items-center border border-[#171512]/25 lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#171512]/15 bg-[#f1ece3] px-5 pb-7 pt-3 lg:hidden" aria-label="Mobile navigation">
          <button onClick={() => openOrder()} className="mb-2 flex w-full items-center justify-between border border-[#c2472e] px-4 py-3 mono-label text-[#c2472e]">Order enquiry <ArrowUpRight className="h-4 w-4" /></button>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => `flex items-baseline gap-4 border-b border-[#171512]/10 py-3 font-display text-2xl ${isActive ? 'text-[#c2472e]' : ''}`}>
              <span className="mono-label text-[0.5rem] text-[#171512]/35">{link.n}</span>{link.label}
              {link.to === '/cart' && <span className="font-mono text-sm text-[#171512]/40">{total}</span>}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
