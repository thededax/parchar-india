'use client'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import SectionLabel from '@/components/ui/SectionLabel'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'
import { BRAND } from '@/constants/content'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react'

const SERVICE_OPTIONS = [
  { value: 'brand-story-partnership', label: 'Brand Story Partnership' },
  { value: 'social-media', label: 'Social Media Management' },
  { value: 'content-creation', label: 'Content Creation & Reels' },
  { value: 'brand-identity', label: 'Brand Identity & Design' },
  { value: 'digital-advertising', label: 'Digital Advertising (Meta & Google)' },
  { value: 'website-design', label: 'Website Design & Development' },
  { value: 'marketing-strategy', label: 'Marketing Strategy & AI Growth Systems' },
  { value: 'custom', label: 'Custom Scope / Free 30-Min Call' },
]

type InvalidField = 'name' | 'contact' | 'message' | 'consent' | null

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_ALLOWLIST_REGEX = /^[+\d\s().-]+$/

function sanitizeServiceParam(value: string | null): string {
  if (!value) return ''
  const normalized = value.trim().toLowerCase()
  return SERVICE_OPTIONS.some((opt) => opt.value === normalized) ? normalized : ''
}

function isValidContactValue(value: string): boolean {
  const trimmed = value.trim()
  if (EMAIL_REGEX.test(trimmed)) return true
  if (!PHONE_ALLOWLIST_REGEX.test(trimmed)) return false
  const digits = trimmed.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}

export default function ContactPageClient() {
  const searchParams = useSearchParams()
  const prefilledService = searchParams.get('service')

  const [form, setForm] = useState({
    name: '',
    contact: '',
    business: '',
    service: sanitizeServiceParam(prefilledService),
    message: '',
    consent: false,
    botField: '',
  })

  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [invalidField, setInvalidField] = useState<InvalidField>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const heroRef = useRef<HTMLHeadingElement>(null)
  const copiedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (copiedTimeoutRef.current) {
        clearTimeout(copiedTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!heroRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.from(heroRef.current!, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: sanitizeServiceParam(prefilledService),
    }))
  }, [prefilledService])

  const handleFieldChange = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrorMessage('')
    setInvalidField(null)
    setFormState((prev) => (prev === 'error' ? 'idle' : prev))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email)
      if (copiedTimeoutRef.current) {
        clearTimeout(copiedTimeoutRef.current)
      }
      setCopiedEmail(true)
      copiedTimeoutRef.current = setTimeout(() => {
        setCopiedEmail(false)
        copiedTimeoutRef.current = null
      }, 2500)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const buildWhatsAppFallbackUrl = () => {
    const selectedLabel =
      SERVICE_OPTIONS.find((o) => o.value === form.service)?.label || form.service || 'General Inquiry'
    const text = [
      `Namaste Parchar India!`,
      form.name ? `Name: ${form.name}` : '',
      form.business ? `Business: ${form.business}` : '',
      form.contact ? `Contact: ${form.contact}` : '',
      `Interested in: ${selectedLabel}`,
      form.message ? `Story/Goals: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    const whatsappDigits = BRAND.whatsapp.replace(/\D/g, '')
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (formState === 'sending') return

    setErrorMessage('')
    setInvalidField(null)

    if (form.name.trim().length < 2) {
      setFormState('error')
      setInvalidField('name')
      setErrorMessage('Please enter your name (at least 2 characters).')
      return
    }

    if (!isValidContactValue(form.contact)) {
      setFormState('error')
      setInvalidField('contact')
      setErrorMessage('Please enter a valid phone/WhatsApp number (7–15 digits) or email address.')
      return
    }

    if (form.message.trim().length < 5) {
      setFormState('error')
      setInvalidField('message')
      setErrorMessage('Please share a brief note about your business and goals (at least 5 characters).')
      return
    }

    if (!form.consent) {
      setFormState('error')
      setInvalidField('consent')
      setErrorMessage('Please confirm consent so we can process your inquiry under our Privacy Policy.')
      return
    }

    setFormState('sending')

    try {
      const payload = new URLSearchParams()
      payload.append('form-name', 'contact')
      payload.append('bot-field', form.botField)
      payload.append('name', form.name.trim())
      payload.append('contact', form.contact.trim())
      payload.append('business', form.business.trim())
      payload.append('service', form.service)
      payload.append('message', form.message.trim())
      payload.append('consent', form.consent ? 'yes' : 'no')

      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      })

      if (!res.ok) {
        throw new Error(`Submission returned status ${res.status}`)
      }

      setFormState('sent')
    } catch {
      setFormState('error')
      setErrorMessage(
        'Form submission endpoint is currently unreachable from this environment. Please send your inquiry directly via WhatsApp or email below — nothing you typed is lost.'
      )
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-cream-grid pt-28 pb-12 sm:pt-32 sm:pb-16 px-5 md:px-8 overflow-hidden" aria-label="Contact hero">
        {/* Symmetrically centered ornamental frame */}
        <div
          className="hidden sm:block absolute inset-x-6 md:inset-x-12 top-24 bottom-6 border border-vintage-amber/75 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <SectionLabel className="mb-8">Get In Touch</SectionLabel>
          <h1
            ref={heroRef}
            className="font-cinzel font-black text-vintage-maroon uppercase leading-none mb-5"
            style={{ fontSize: 'clamp(2.25rem, 6.5vw, 4.75rem)' }}
          >
            Start Your Story
          </h1>
          <p className="font-cormorant italic text-vintage-charcoal/80 text-xl md:text-2xl max-w-xl mx-auto mb-3">
            Every strong brand partnership starts with an honest 30-minute conversation.
          </p>
          <p lang="hi" className="font-devanagari text-vintage-maroon font-bold text-base">
            {BRAND.taglineHindi}
          </p>
        </div>
      </section>

      {/* Contact grid — extra pb-24 clearance so FloatingWhatsApp never overlaps controls */}
      <section
        className="pt-16 pb-28 px-5 md:px-8 bg-halftone border-t-8 border-vintage-maroon"
        aria-label="Contact options and form"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-12">
          {/* Left — Info + Copyable Email + WhatsApp */}
          <div className="md:col-span-5 space-y-7">
            <div>
              <h2 className="font-cinzel font-black text-vintage-maroon text-2xl uppercase mb-6">
                Direct Desk
              </h2>

              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-vintage-maroon flex items-center justify-center flex-shrink-0 brutalist-border-thin">
                    <Phone size={18} className="text-vintage-amber" aria-hidden />
                  </div>
                  <div>
                    <p className="font-lato font-black text-[10px] uppercase tracking-[0.28em] text-vintage-amber-d">
                      Phone
                    </p>
                    <a
                      href={`tel:${BRAND.phone}`}
                      className="font-lato font-bold text-vintage-charcoal hover:text-vintage-maroon transition-colors"
                    >
                      {BRAND.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-vintage-maroon flex items-center justify-center flex-shrink-0 brutalist-border-thin">
                    <Mail size={18} className="text-vintage-amber" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="font-lato font-black text-[10px] uppercase tracking-[0.28em] text-vintage-amber-d">
                      Email
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="font-lato font-bold text-vintage-charcoal hover:text-vintage-maroon transition-colors break-all"
                      >
                        {BRAND.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 text-[10px] font-lato font-black uppercase tracking-wider px-2.5 py-1 border border-vintage-maroon/40 bg-vintage-cream-l text-vintage-maroon hover:bg-vintage-maroon hover:text-vintage-cream transition-colors"
                        aria-label="Copy email address"
                      >
                        {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                        {copiedEmail ? 'Copied' : 'Copy'}
                      </button>
                      <span className="sr-only" role="status" aria-live="polite">
                        {copiedEmail ? `${BRAND.email} copied to clipboard` : ''}
                      </span>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-vintage-maroon flex items-center justify-center flex-shrink-0 brutalist-border-thin">
                    <MapPin size={18} className="text-vintage-amber" aria-hidden />
                  </div>
                  <div>
                    <p className="font-lato font-black text-[10px] uppercase tracking-[0.28em] text-vintage-amber-d">
                      Studio Location
                    </p>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-lato font-bold text-vintage-charcoal hover:text-vintage-maroon underline underline-offset-4 transition-colors"
                    >
                      {BRAND.addressLine}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <OrnamentalDivider />

            {/* WhatsApp card */}
            <div className="brutalist-border p-6 bg-vintage-maroon relative overflow-hidden text-vintage-cream">
              <div className="absolute inset-0 bg-halftone opacity-10 pointer-events-none" />
              <div className="relative z-10">
                <h3 className="font-cinzel font-black text-vintage-cream text-xl uppercase mb-2">
                  Prefer WhatsApp?
                </h3>
                <p className="font-lato text-vintage-cream/85 text-sm mb-4">
                  Message us directly in English, Hindi, or Hinglish for quick discovery call scheduling.
                </p>

                <div className="inline-flex items-center gap-2 mb-5 bg-vintage-charcoal/40 px-3 py-2">
                  <span className="pulse-dot" />
                  <span className="font-lato font-bold text-vintage-cream text-xs">
                    Replies within 24 hours (usually &lt; 1 hour)
                  </span>
                </div>

                <div>
                  <a
                    href={buildWhatsAppFallbackUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 bg-whatsapp text-white font-lato font-black uppercase tracking-widest px-6 py-3.5 min-h-[44px] text-xs sm:text-sm brutalist-border-thin hover:bg-green-700 transition-colors w-full sm:w-auto"
                  >
                    <MessageCircle size={18} />
                    Chat Now on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Business hours */}
            <div className="brutalist-border p-5 bg-vintage-cream">
              <h3 className="font-cinzel font-black text-vintage-maroon uppercase mb-3">
                Studio Hours
              </h3>
              <ul className="space-y-1.5 font-lato text-sm text-vintage-charcoal/80">
                <li className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
                  <span>Monday — Friday</span>
                  <span className="font-bold text-vintage-maroon">9:00 AM — 7:00 PM IST</span>
                </li>
                <li className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
                  <span>Saturday</span>
                  <span className="font-bold text-vintage-maroon">10:00 AM — 4:00 PM IST</span>
                </li>
                <li className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
                  <span>Sunday</span>
                  <span className="font-bold text-vintage-charcoal/50">Closed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right — Single-Screen 5-Field Semantic Form */}
          <div className="md:col-span-7 brutalist-border p-6 sm:p-8 bg-vintage-cream brutalist-shadow">
            {formState === 'sent' ? (
              <div
                className="flex flex-col items-center justify-center py-10 text-center"
                role="status"
                aria-live="polite"
              >
                <div className="w-24 h-24 mb-5 relative">
                  <Image
                    src="/brand-lockup.svg"
                    alt="Parchar India"
                    fill
                    unoptimized
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
                <CheckCircle size={44} className="text-vintage-forest mb-4" />
                <h2 className="font-cinzel font-black text-vintage-maroon text-2xl uppercase mb-2">
                  Story Inquiry Received
                </h2>
                <p className="font-lato text-vintage-charcoal/85 mb-2 max-w-md">
                  Thank you, <strong>{form.name}</strong>. We have received your message and will reply within <strong>24 hours</strong>.
                </p>
                <div className="flex items-center gap-2 mt-4 mb-6 bg-vintage-maroon px-4 py-2 brutalist-border-thin">
                  <span className="pulse-dot" />
                  <span className="font-lato font-bold text-vintage-cream text-xs">
                    24-Hour Reply Guarantee
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setForm({
                      name: '',
                      contact: '',
                      business: '',
                      service: '',
                      message: '',
                      consent: false,
                      botField: '',
                    })
                    setErrorMessage('')
                    setInvalidField(null)
                    setFormState('idle')
                  }}
                  className="font-lato font-black text-xs uppercase tracking-widest text-vintage-maroon underline underline-offset-4 hover:text-vintage-amber-d py-2"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden" aria-hidden="true">
                  <label>
                    Don&apos;t fill this out if you&apos;re human:{' '}
                    <input
                      name="bot-field"
                      value={form.botField}
                      onChange={(e) => handleFieldChange('botField', e.target.value)}
                    />
                  </label>
                </p>

                <div className="border-b-2 border-vintage-maroon/15 pb-4">
                  <h2 className="font-cinzel font-black text-vintage-maroon text-xl sm:text-2xl uppercase">
                    Tell Us About Your Business
                  </h2>
                  <p className="font-lato text-vintage-charcoal/75 text-sm mt-1">
                    5 quick fields. Direct human reply within 24 hours.
                  </p>
                </div>

                {/* 1. Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-lato font-black text-[11px] uppercase tracking-[0.22em] text-vintage-maroon mb-1.5"
                  >
                    1. Your Name <span className="text-vintage-amber-d">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-invalid={invalidField === 'name'}
                    aria-describedby={invalidField === 'name' ? 'contact-form-error' : undefined}
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className="w-full bg-vintage-cream-l border-2 border-vintage-maroon/30 focus:border-vintage-maroon px-4 py-3 font-lato text-vintage-charcoal outline-none transition-colors placeholder:text-vintage-charcoal/40"
                    placeholder="e.g., Ananya Verma"
                  />
                </div>

                {/* 2. Phone / Email */}
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block font-lato font-black text-[11px] uppercase tracking-[0.22em] text-vintage-maroon mb-1.5"
                  >
                    2. Phone / WhatsApp or Email <span className="text-vintage-amber-d">*</span>
                  </label>
                  <input
                    id="contact-info"
                    name="contact"
                    type="text"
                    required
                    aria-invalid={invalidField === 'contact'}
                    aria-describedby={invalidField === 'contact' ? 'contact-form-error' : undefined}
                    value={form.contact}
                    onChange={(e) => handleFieldChange('contact', e.target.value)}
                    className="w-full bg-vintage-cream-l border-2 border-vintage-maroon/30 focus:border-vintage-maroon px-4 py-3 font-lato text-vintage-charcoal outline-none transition-colors placeholder:text-vintage-charcoal/40"
                    placeholder="+91 98XXX XXXXX or you@business.com"
                  />
                </div>

                {/* 3. Business / Brand Name */}
                <div>
                  <label
                    htmlFor="contact-business"
                    className="block font-lato font-black text-[11px] uppercase tracking-[0.22em] text-vintage-maroon mb-1.5"
                  >
                    3. Business / Brand Name
                  </label>
                  <input
                    id="contact-business"
                    name="business"
                    type="text"
                    autoComplete="organization"
                    value={form.business}
                    onChange={(e) => handleFieldChange('business', e.target.value)}
                    className="w-full bg-vintage-cream-l border-2 border-vintage-maroon/30 focus:border-vintage-maroon px-4 py-3 font-lato text-vintage-charcoal outline-none transition-colors placeholder:text-vintage-charcoal/40"
                    placeholder="e.g., Bhagalpur Silk House"
                  />
                </div>

                {/* 4. Service / Plan */}
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block font-lato font-black text-[11px] uppercase tracking-[0.22em] text-vintage-maroon mb-1.5"
                  >
                    4. How Can We Help?
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    className="w-full bg-vintage-cream-l border-2 border-vintage-maroon/30 focus:border-vintage-maroon px-4 py-3 font-lato text-vintage-charcoal outline-none transition-colors"
                  >
                    <option value="">Select a service or plan...</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 5. Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-lato font-black text-[11px] uppercase tracking-[0.22em] text-vintage-maroon mb-1.5"
                  >
                    5. Your Story & Goals <span className="text-vintage-amber-d">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    aria-invalid={invalidField === 'message'}
                    aria-describedby={invalidField === 'message' ? 'contact-form-error' : undefined}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    className="w-full bg-vintage-cream-l border-2 border-vintage-maroon/30 focus:border-vintage-maroon px-4 py-3 font-lato text-vintage-charcoal outline-none transition-colors resize-y placeholder:text-vintage-charcoal/40"
                    placeholder="Tell us what your business does, your city, and what kind of growth you want..."
                  />
                </div>

                {/* Required Unchecked DPDP Consent Checkbox */}
                <div className="pt-1">
                  <label
                    htmlFor="contact-consent"
                    className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm font-lato text-vintage-charcoal/85"
                  >
                    <input
                      id="contact-consent"
                      name="consent"
                      type="checkbox"
                      required
                      aria-invalid={invalidField === 'consent'}
                      aria-describedby={invalidField === 'consent' ? 'contact-form-error' : undefined}
                      checked={form.consent}
                      onChange={(e) => handleFieldChange('consent', e.target.checked)}
                      className="mt-1 w-5 h-5 accent-[#7A1E1E] flex-shrink-0 cursor-pointer"
                    />
                    <span>
                      I consent to Parchar India collecting and using the details above solely to respond to my inquiry, in line with the{' '}
                      <Link
                        href="/privacy-policy"
                        className="font-bold text-vintage-maroon underline underline-offset-2 hover:text-vintage-amber-d"
                      >
                        Privacy Policy (DPDP Act)
                      </Link>
                      . <span className="text-vintage-amber-d font-bold">*</span>
                    </span>
                  </label>
                </div>

                {/* Inline Error Feedback + WhatsApp/Email Fallback */}
                {formState === 'error' && errorMessage && (
                  <div
                    id="contact-form-error"
                    role="alert"
                    className="bg-vintage-maroon/10 border-2 border-vintage-maroon p-4 text-sm font-lato text-vintage-maroon space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                      <p className="font-bold">{errorMessage}</p>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href={buildWhatsAppFallbackUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-whatsapp text-white font-black text-xs uppercase tracking-wider px-4 py-2.5"
                      >
                        <MessageCircle size={14} />
                        Send via WhatsApp Instead
                      </a>
                      <a
                        href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`Inquiry from ${form.name || 'Website Visitor'}`)}&body=${encodeURIComponent(form.message)}`}
                        className="inline-flex items-center gap-2 bg-vintage-maroon text-vintage-cream font-black text-xs uppercase tracking-wider px-4 py-2.5"
                      >
                        <Mail size={14} />
                        Email {BRAND.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={formState === 'sending'}
                    className="w-full bg-vintage-maroon text-vintage-cream font-lato font-black text-xs sm:text-sm uppercase tracking-widest py-4 min-h-[48px] brutalist-border brutalist-shadow-sm active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors flex items-center justify-center gap-3 disabled:opacity-60"
                  >
                    <Send size={16} />
                    {formState === 'sending' ? 'Sending Your Inquiry...' : 'Send My Story Inquiry'}
                  </button>
                  <p className="font-lato text-xs text-vintage-charcoal/70 text-center mt-3">
                    24-hour reply promise · Zero spam · Direct response from our Bhagalpur studio
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
