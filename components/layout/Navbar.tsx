'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, BRAND } from '@/constants/content'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-vintage-cream/95 backdrop-blur-md ${
          scrolled
            ? 'border-b-4 border-vintage-maroon shadow-brutalist'
            : 'border-b-2 border-vintage-maroon/25'
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 h-[72px] flex items-center justify-between gap-2 lg:gap-4"
          aria-label="Main navigation"
        >
          {/* Logo Lockup — PI Monogram (never distorted) + Crisp Wordmark */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-2 lg:gap-2.5 group focus-visible:outline-vintage-amber"
            aria-label="Parchar India home"
          >
            <div className="relative w-9 h-9 lg:w-10 lg:h-10 flex-shrink-0">
              <Image
                src="/brand-mark.webp"
                alt="Parchar India PI monogram"
                width={40}
                height={40}
                unoptimized
                className="object-contain w-9 h-9 lg:w-10 lg:h-10"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-cinzel font-black text-vintage-maroon text-xs sm:text-sm lg:text-base tracking-[0.12em] lg:tracking-[0.14em] uppercase whitespace-nowrap">
                Parchar <span className="text-vintage-forest">India</span>
              </span>
              <span className="font-lato font-bold text-[8.5px] sm:text-[9px] lg:text-[10px] tracking-[0.16em] lg:tracking-[0.2em] uppercase text-vintage-amber-d mt-0.5 whitespace-nowrap">
                {BRAND.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1" role="list">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`font-lato font-black text-[10px] lg:text-[11px] uppercase tracking-wider lg:tracking-widest px-2.5 lg:px-3.5 py-2.5 whitespace-nowrap transition-all duration-200 relative group inline-block ${
                      isActive
                        ? 'text-vintage-cream bg-vintage-maroon'
                        : 'text-vintage-maroon hover:text-vintage-amber-d'
                    }`}
                  >
                    {link.label}
                    {!isActive && (
                      <span className="absolute bottom-1 left-2.5 right-2.5 lg:left-3.5 lg:right-3.5 h-[2px] bg-vintage-amber scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center flex-shrink-0">
            <Link
              href="/contact"
              className="bg-vintage-maroon text-vintage-cream font-lato font-black text-[10px] lg:text-[11px] uppercase tracking-wider lg:tracking-widest px-3.5 lg:px-5 py-2.5 whitespace-nowrap brutalist-border-thin brutalist-shadow-sm active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors"
            >
              Start Your Story
            </Link>
          </div>

          {/* Mobile Menu Button — >= 44x44px tap target */}
          <button
            type="button"
            className="md:hidden flex items-center justify-center w-11 h-11 border-2 border-vintage-maroon bg-vintage-cream text-vintage-maroon hover:bg-vintage-maroon hover:text-vintage-cream transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-vintage-maroon flex flex-col pt-[72px] overflow-y-auto"
          >
            <nav className="flex flex-col p-6 sm:p-8 gap-3 flex-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, i) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname === link.href || pathname.startsWith(`${link.href}/`)
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.25 }}
                  >
                    <Link
                      href={link.href}
                      className={`font-cinzel font-black uppercase text-2xl sm:text-3xl py-2.5 min-h-[48px] flex items-center justify-between border-b border-vintage-cream/15 transition-colors ${
                        isActive
                          ? 'text-vintage-amber'
                          : 'text-vintage-cream hover:text-vintage-amber'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-lato text-xs tracking-widest opacity-60">{link.number}</span>
                    </Link>
                  </motion.div>
                )
              })}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 + 0.08, duration: 0.25 }}
                className="mt-auto pt-8 pb-6"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center w-full min-h-[48px] text-center bg-vintage-amber text-vintage-maroon font-lato font-black uppercase tracking-widest px-8 py-4 brutalist-border hover:bg-vintage-cream transition-colors"
                >
                  Start Your Story
                </Link>
                <p
                  lang="hi"
                  className="font-devanagari text-vintage-amber-l text-sm mt-5 text-center"
                >
                  {BRAND.taglineHindi}
                </p>
                <p className="font-lato text-vintage-cream/70 text-xs uppercase tracking-widest mt-1 text-center">
                  {BRAND.tagline}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
