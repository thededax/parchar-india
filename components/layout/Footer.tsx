'use client'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { safeRevealElements } from '@/lib/safeReveal'
import { NAV_LINKS, BRAND, SERVICES } from '@/constants/content'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cols = footerRef.current?.querySelectorAll('.footer-col')
    if (!cols) return
    return safeRevealElements(cols, { y: 20, duration: 0.55, stagger: 0.07 })
  }, [])

  return (
    <footer
      ref={footerRef}
      className="relative bg-vintage-forest text-vintage-cream border-t-[3px] border-vintage-amber overflow-hidden"
    >
      {/* Halftone overlay */}
      <div className="absolute inset-0 bg-halftone-maroon opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand col */}
          <div className="footer-col lg:col-span-1">
            <p className="font-cinzel font-black text-vintage-amber text-base uppercase tracking-wider mb-2">
              {BRAND.tagline}
            </p>
            <p className="font-lato text-vintage-cream/85 text-sm leading-relaxed mb-4">
              {BRAND.brandThought}
            </p>
            <p
              lang="hi"
              className="font-devanagari text-vintage-amber-l text-base mb-6"
            >
              {BRAND.taglineHindi}
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: 'Parchar India on Instagram', href: BRAND.socials.instagram },
                { icon: Facebook,  label: 'Parchar India on Facebook',  href: BRAND.socials.facebook },
                { icon: Linkedin,  label: 'Parchar India on LinkedIn',  href: BRAND.socials.linkedin },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 border-2 border-vintage-cream/40 flex items-center justify-center hover:border-vintage-amber hover:text-vintage-amber transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="font-lato font-black text-[11px] uppercase tracking-[0.3em] text-vintage-amber mb-6">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-lato text-vintage-cream/85 hover:text-vintage-amber transition-colors text-sm flex items-center gap-2 py-0.5"
                  >
                    <span className="text-vintage-amber text-xs" aria-hidden>◆</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services — Anchored directly to /services#<id> */}
          <div className="footer-col">
            <h3 className="font-lato font-black text-[11px] uppercase tracking-[0.3em] text-vintage-amber mb-6">
              Services
            </h3>
            <ul className="flex flex-col gap-3">
              {SERVICES.map(service => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="font-lato text-vintage-cream/85 hover:text-vintage-amber transition-colors text-sm flex items-center gap-2 py-0.5"
                  >
                    <span className="text-vintage-amber text-xs" aria-hidden>◆</span>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h3 className="font-lato font-black text-[11px] uppercase tracking-[0.3em] text-vintage-amber mb-6">
              Contact
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-vintage-amber mt-0.5 flex-shrink-0" aria-hidden />
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-lato text-vintage-cream/85 hover:text-vintage-amber text-sm transition-colors"
                >
                  {BRAND.addressLine}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-vintage-amber flex-shrink-0" aria-hidden />
                <a
                  href={`tel:${BRAND.phone}`}
                  aria-label="Call Parchar India"
                  className="font-lato text-vintage-cream/85 hover:text-vintage-amber text-sm transition-colors"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-vintage-amber flex-shrink-0" aria-hidden />
                <a
                  href={`mailto:${BRAND.email}`}
                  aria-label="Email Parchar India"
                  className="font-lato text-vintage-cream/85 hover:text-vintage-amber text-sm transition-colors"
                >
                  {BRAND.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 block bg-vintage-amber text-vintage-charcoal font-lato font-black text-xs uppercase tracking-widest py-3 px-4 text-center brutalist-border hover:bg-vintage-cream transition-colors"
            >
              Start Your Story
            </Link>
          </div>
        </div>

        <OrnamentalDivider className="mb-8 opacity-40" />

        {/* Bottom strip */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 text-center md:text-left">
          <p className="font-lato text-vintage-cream/70 text-xs">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-cinzel text-vintage-amber-l text-[10px] uppercase tracking-[0.25em]">
            Bhagalpur · Bihar · India · ESTD. {BRAND.established}
          </p>
          <div className="flex items-center gap-5 font-lato text-xs">
            <Link href="/privacy-policy" className="text-vintage-cream/75 hover:text-vintage-amber underline underline-offset-4 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-vintage-cream/75 hover:text-vintage-amber underline underline-offset-4 transition-colors">
              Terms
            </Link>
          </div>
        </div>

        {/* Studio credit */}
        <p className="text-center font-lato text-[11px] uppercase tracking-[0.22em] text-vintage-cream/45 mb-8">
          Built &amp; Designed by{' '}
          <span className="text-vintage-amber-l/85 font-semibold">GrowtivAI</span>
        </p>
      </div>

      {/* Giant Brand Name */}
      <div className="relative z-10 w-full overflow-hidden select-none border-t border-vintage-cream/15 pt-6 pb-24 md:pb-6 px-4">
        <p
          aria-hidden
          className="font-baskerville font-bold uppercase leading-none tracking-tight flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-6 md:gap-x-8 opacity-95"
        >
          <span className="text-vintage-cream text-[clamp(2.35rem,13vw,15rem)]">
            PARCHAR
          </span>
          <span className="text-vintage-amber text-[clamp(1.5rem,8vw,9rem)] tracking-wider">
            INDIA
          </span>
        </p>
      </div>
    </footer>
  )
}
