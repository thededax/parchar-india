'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { BRAND } from '@/constants/content'

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 3000)
    return () => clearTimeout(t)
  }, [])

  const message = encodeURIComponent("Namaste! I want to know more about Parchar India's services.")
  const href = `https://wa.me/${BRAND.whatsapp}?text=${message}`

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] flex items-center gap-3"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          {/* Expanded label (desktop hover only) */}
          <AnimatePresence>
            {expanded && (
              <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-block bg-vintage-maroon text-vintage-cream font-lato font-bold text-sm px-4 py-3 brutalist-border brutalist-shadow whitespace-nowrap uppercase tracking-widest"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                Chat with Parchar India
              </motion.a>
            )}
          </AnimatePresence>

          {/* WhatsApp button */}
          <div className="relative">
            {/* Pulse rings */}
            <span
              className="absolute inset-0 rounded-full animate-pulse-ring"
              style={{ backgroundColor: '#25D366', opacity: 0.4 }}
            />
            <span
              className="absolute inset-0 rounded-full animate-pulse-ring-2"
              style={{ backgroundColor: '#25D366', opacity: 0.3 }}
            />

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp with Parchar India"
              onMouseEnter={() => setExpanded(true)}
              onMouseLeave={() => setExpanded(false)}
              className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full brutalist-border z-10"
              style={{ backgroundColor: '#25D366' }}
            >
              <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
