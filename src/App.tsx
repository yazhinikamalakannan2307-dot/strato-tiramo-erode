import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import OrderDrawer from './components/OrderDrawer'
import OrderFab from './components/OrderFab'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import Story from './pages/Story'
import Flavours from './pages/Flavours'
import Philosophy from './pages/Philosophy'
import Gallery from './pages/Gallery'
import Location from './pages/Location'
import Experience from './pages/Experience'
import Cart from './pages/Cart'

export default function App() {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('strato-loaded'))
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-ready')))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    document.title = location.pathname === '/'
      ? 'STRATO TIRAMO — A Taste of Italy'
      : `${location.pathname.slice(1).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} — STRATO TIRAMO`
  }, [location.pathname])

  return (
    <>
      {loading && <Loader onDone={() => { sessionStorage.setItem('strato-loaded', '1'); setLoading(false) }} />}
      <ScrollProgress />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/flavours" element={<Flavours />} />
          <Route path="/philosophy" element={<Philosophy />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/location" element={<Location />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <OrderFab />
      <OrderDrawer />
      <CustomCursor />
      <div className="global-grain" aria-hidden="true" />
    </>
  )
}
