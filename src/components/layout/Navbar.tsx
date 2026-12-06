import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, PhoneCall, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { LanguageSwitch } from '../common/LanguageSwitch'
import { Logo } from '../common/Logo'

interface NavbarProps {
  onOpenCallback: () => void
}

export function Navbar({ onOpenCallback }: NavbarProps) {
  const { t } = useLanguage()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/process', label: t.nav.process },
    { to: '/criteria', label: t.nav.criteria },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-alabaster/92 backdrop-blur-md border-b border-stone-border/90 shadow-[0_6px_28px_rgba(15,45,78,0.08)]'
          : 'bg-alabaster/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-lg bg-pine px-4 py-2.5 text-sm font-semibold text-alabaster shadow-lg"
      >
        {t.nav.skipToContent}
      </a>

      {/* Subtle brass reading progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] origin-left bg-gradient-to-r from-brass via-brass-light to-pine"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-20">
        <Link to="/" className="rounded-lg focus-visible:outline-offset-4" aria-label="Huurbaken Home">
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-pine bg-parchment font-semibold'
                    : 'text-muted hover:text-pine hover:bg-parchment/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitch idSuffix="desktop" />
          <button
            type="button"
            onClick={onOpenCallback}
            className="inline-flex items-center gap-2 rounded-full border border-pine/20 bg-white px-4 py-2.5 text-sm font-medium text-pine hover:border-pine/50 hover:bg-parchment/60 transition-all cursor-pointer"
          >
            <PhoneCall className="h-4 w-4 text-brass" aria-hidden="true" />
            <span>{t.nav.callbackCta}</span>
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-alabaster hover:bg-pine-light transition-all shadow-sm hover:shadow-md"
          >
            <span>{t.nav.primaryCta}</span>
            <ArrowUpRight className="h-4 w-4 text-brass-light" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile/Tablet controls */}
        <div className="flex lg:hidden items-center gap-2.5">
          <LanguageSwitch idSuffix="mobile-bar" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-border bg-white text-pine hover:bg-parchment transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-stone-border bg-alabaster shadow-xl"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 sm:px-6 py-5 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-pine text-alabaster'
                        : 'text-pine hover:bg-parchment'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-4 mt-3 border-t border-stone-border grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenCallback()
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-pine/25 bg-white px-4 py-3 text-sm font-semibold text-pine min-h-[48px] cursor-pointer"
                >
                  <PhoneCall className="h-4 w-4 text-brass" aria-hidden="true" />
                  <span>{t.nav.callbackCta}</span>
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-pine px-4 py-3 text-sm font-semibold text-alabaster min-h-[48px]"
                >
                  <span>{t.nav.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-brass-light" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

