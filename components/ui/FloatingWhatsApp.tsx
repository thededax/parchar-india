'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { BRAND } from '@/constants/content'

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1200)
    return () => clearTimeout(t)
  }, [])

  const message = encodeURIComponent("Namaste! I want to know more about Parchar India's services.")
  const href = `https://wa.me/${BRAND.whatsapp}?text=${message}`

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90]"
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
        >
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp with Parchar India"
            className="group inline-flex items-center gap-2.5 rounded-full bg-vintage-maroon/95 backdrop-blur-sm text-vintage-cream border border-vintage-amber/50 px-3.5 py-3 sm:px-5 sm:py-3 shadow-[0_12px_32px_-8px_rgba(25,17,13,0.45)] hover:bg-vintage-amber hover:text-vintage-maroon hover:border-vintage-maroon hover:-translate-y-0.5 transition-all duration-300"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]" />
            </span>
            <MessageCircle className="w-5 h-5 text-vintage-amber group-hover:text-vintage-maroon transition-colors shrink-0" strokeWidth={2} />
            <span className="hidden sm:inline font-lato font-bold text-xs uppercase tracking-[0.16em] whitespace-nowrap">
              WhatsApp
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
