import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X, Mail, Clock } from 'lucide-react'
import Logo from './Logo'
import { mailLink, navLinks, site, telLink, whatsappLink } from '../config/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top info bar */}
      <div
        className={`hidden bg-royal-950 text-xs text-white/80 transition-all duration-300 lg:block ${
          scrolled ? 'max-h-0 overflow-hidden' : 'max-h-12'
        }`}
      >
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={telLink} className="flex items-center gap-2 hover:text-gold-300">
              <Phone className="h-3.5 w-3.5 text-gold-400" /> {site.phone}
            </a>
            <a href={mailLink} className="flex items-center gap-2 hover:text-gold-300">
              <Mail className="h-3.5 w-3.5 text-gold-400" /> {site.email}
            </a>
          </div>
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold-400" /> Open daily · 24 × 7 airport &amp; emergency trips
          </p>
        </div>
      </div>

      <div
        className={`bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled || open ? 'shadow-[0_6px_24px_-12px_rgba(20,34,90,0.25)]' : 'border-b border-slate-100'
        }`}
      >
        <nav className="container-x flex h-20 items-center justify-between gap-6 lg:h-24" aria-label="Main navigation">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive ? 'text-royal-800' : 'text-slate-600 hover:text-royal-800'
                    } after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-gold-400 after:transition-transform ${
                      isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold !px-5 !py-2.5">
              Get a Quote
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full text-royal-900 transition hover:bg-royal-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-white transition-all duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <ul className="container-x flex flex-col gap-1 py-6">
          {navLinks.map((link, i) => (
            <li key={link.to} style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-4 py-4 font-display text-2xl transition ${
                    isActive ? 'bg-royal-50 text-royal-800' : 'text-royal-950 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="container-x space-y-3 border-t border-slate-100 py-6">
          <a href={telLink} className="btn-royal w-full">
            <Phone className="h-4 w-4" /> Call {site.phone}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
