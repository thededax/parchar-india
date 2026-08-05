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
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-vintage-cream/95 backdrop-blur-sm border-b-4 border-vintage-maroon shadow-brutalist' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between" aria-label="Main navigation">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-3 group" aria-label="Parchar India home">
            <div className="relative w-[120px] h-[40px]">
              <Image
                src="/STORYTELLER.svg"
                alt="Parchar India"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`font-lato font-black text-[11px] uppercase tracking-widest px-4 py-2 transition-all duration-200 relative group ${
                      isActive
                        ? 'text-vintage-cream bg-vintage-maroon'
                        : 'text-vintage-maroon hover:text-vintage-amber'
                    }`}
                  >
                    {link.label}
                    {!isActive && (
                      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-vintage-amber group-hover:w-full transition-all duration-300" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact"
              className="bg-vintage-maroon text-vintage-cream font-lato font-black text-[11px] uppercase tracking-widest px-5 py-2.5 brutalist-border active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors"
            >
              Start Your Story
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 border-2 border-vintage-maroon text-vintage-maroon hover:bg-vintage-maroon hover:text-vintage-cream transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-vintage-maroon flex flex-col pt-[72px]"
          >
            <nav className="flex flex-col p-8 gap-6 flex-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className={`font-cinzel font-black uppercase text-3xl transition-colors block ${
                      pathname === link.href
                        ? 'text-vintage-amber'
                        : 'text-vintage-cream hover:text-vintage-amber'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.07 + 0.1, duration: 0.3 }}
                className="mt-auto"
              >
                <Link
                  href="/contact"
                  className="inline-block w-full text-center bg-vintage-amber text-vintage-maroon font-lato font-black uppercase tracking-widest px-8 py-4 brutalist-border hover:bg-vintage-cream transition-colors"
                >
                  Start Your Story
                </Link>
                <p className="font-lato text-vintage-cream/40 text-xs uppercase tracking-widest mt-6 text-center">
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
