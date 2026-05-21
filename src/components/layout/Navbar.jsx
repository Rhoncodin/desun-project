import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/manufacturing', label: 'Manufacturing' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const isHero = pathname === '/'

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          background: scrolled
            ? 'rgba(255,255,255,0.97)'
            : isHero
              ? 'linear-gradient(to bottom, rgba(10,20,50,0.7) 0%, transparent 100%)'
              : 'rgba(255,255,255,0.97)',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 #E2E8F0, 0 4px 24px rgba(15,31,61,0.08)' : 'none',
        }}
      >
        <div className="container flex items-center justify-between" style={{ height: '72px' }}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-sm" style={{ background: '#E8A000' }}/>
              <svg viewBox="0 0 40 40" fill="none" className="absolute inset-0 w-full h-full">
                <circle cx="20" cy="20" r="7" fill="white"/>
                {[0,45,90,135,180,225,270,315].map((deg) => (
                  <line key={deg} x1="20" y1="20"
                    x2={20 + 14 * Math.cos((deg * Math.PI) / 180)}
                    y2={20 + 14 * Math.sin((deg * Math.PI) / 180)}
                    stroke="white" strokeWidth="2.5" strokeLinecap="round"
                  />
                ))}
              </svg>
            </div>
            <div>
              <div
                className="text-xl font-black leading-none tracking-wider"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  color: scrolled || !isHero ? '#0F1F3D' : 'white',
                }}
              >
                DESUN
              </div>
              <div className="text-[10px] text-[#E8A000] tracking-[0.15em] uppercase font-medium leading-none">
                Solar Power
              </div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="relative text-sm font-medium tracking-wide transition-colors duration-200"
                style={{
                  color: pathname === to
                    ? '#E8A000'
                    : scrolled || !isHero
                      ? '#475569'
                      : 'rgba(255,255,255,0.85)',
                }}
              >
                <span
                  className="transition-colors duration-200"
                  style={{ ['--hover-color']: scrolled || !isHero ? '#0F1F3D' : 'white' }}
                  onMouseEnter={e => e.currentTarget.style.color = scrolled || !isHero ? '#0F1F3D' : 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = ''}
                >
                  {label}
                </span>
                {pathname === to && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#E8A000]" />}
              </Link>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 text-sm font-bold px-5 py-2.5 tracking-wide uppercase transition-all duration-300"
              style={{
                background: '#E8A000',
                color: 'white',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#F0A500'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(232,160,0,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#E8A000'; e.currentTarget.style.boxShadow = 'none' }}
            >
              Get Quote
            </Link>
            <button
              className="md:hidden w-9 h-9 flex flex-col justify-center gap-1.5 cursor-pointer"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {[0,1,2].map(i => (
                <span key={i} className="block h-0.5 transition-all duration-300"
                  style={{
                    background: scrolled || !isHero ? '#0F1F3D' : 'white',
                    width: i === 1 ? (open ? '0' : '75%') : '100%',
                    opacity: i === 1 && open ? 0 : 1,
                    transform: i === 0 && open ? 'rotate(45deg) translate(4px,4px)' : i === 2 && open ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
                  }}
                />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className="md:hidden overflow-hidden transition-all duration-300"
          style={{
            maxHeight: open ? '400px' : '0',
            background: 'white',
            borderTop: open ? '1px solid #E2E8F0' : 'none',
            boxShadow: open ? '0 8px 24px rgba(15,31,61,0.1)' : 'none',
          }}
        >
          <div className="container py-5 flex flex-col gap-3">
            {links.map(({ to, label }) => (
              <Link key={to} to={to}
                className="text-base font-medium py-2.5 px-1 border-b border-[#E2E8F0]"
                style={{ color: pathname === to ? '#E8A000' : '#475569' }}
              >
                {label}
              </Link>
            ))}
            <Link to="/contact"
              className="mt-2 inline-flex items-center justify-center text-sm font-bold px-5 py-3 uppercase tracking-wide text-white"
              style={{ background: '#E8A000' }}
            >
              Get Quote
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
