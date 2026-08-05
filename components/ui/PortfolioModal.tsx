'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { X, ArrowRight } from 'lucide-react'
import { PORTFOLIO_ITEMS } from '@/constants/content'

interface PortfolioModalProps {
  item: typeof PORTFOLIO_ITEMS[0]
  onClose: () => void
}

export default function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const ctx = gsap.context(() => {
      gsap.fromTo(modalRef.current,
        { clipPath: 'circle(0% at 50% 50%)' },
        { clipPath: 'circle(150% at 50% 50%)', duration: 0.8, ease: 'power4.out' }
      )
    })
    
    return () => {
      document.body.style.overflow = ''
      ctx.revert()
    }
  }, [])

  const handleClose = () => {
    gsap.to(modalRef.current, {
      clipPath: 'circle(0% at 50% 50%)',
      duration: 0.5,
      ease: 'power4.in',
      onComplete: onClose,
    })
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center"
      onClick={handleClose}
      onKeyDown={(e) => e.key === 'Escape' && handleClose()}
      tabIndex={0}
      role="button"
      aria-label="Close modal background"
    >
      <div
        ref={modalRef}
        className="absolute inset-0 bg-vintage-charcoal/98 flex items-center justify-center p-6 md:p-12 overflow-y-auto"
        style={{ clipPath: 'circle(0% at 50% 50%)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 z-10 w-12 h-12 brutalist-border bg-vintage-amber text-vintage-maroon flex items-center justify-center hover:bg-vintage-cream transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="max-w-3xl w-full my-auto py-12">
          <span className="font-lato font-black text-[10px] uppercase tracking-[0.3em] text-vintage-amber mb-4 block">
            {item.category}
          </span>
          <h2 className="font-cinzel font-black text-vintage-cream uppercase leading-none mb-6"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
          >
            {item.title}
          </h2>
          <div className="brutalist-border bg-vintage-maroon p-6 mb-8 inline-block">
            <span className="font-lato font-black text-[10px] uppercase tracking-[0.3em] text-vintage-amber block mb-1">Key Result</span>
            <span className="font-cinzel font-black text-vintage-cream text-3xl">{item.result}</span>
          </div>
          <p className="font-lato text-vintage-cream/80 text-lg leading-relaxed mb-8">
            {item.description}
          </p>
          <h3 className="font-cinzel font-black text-vintage-amber uppercase mb-4">What We Did</h3>
          <ul className="space-y-3 mb-8">
            <li className="flex items-start gap-3 font-lato text-vintage-cream/70">
              <span className="text-vintage-amber mt-1">◆</span>
              Complete brand strategy & market positioning
            </li>
            <li className="flex items-start gap-3 font-lato text-vintage-cream/70">
              <span className="text-vintage-amber mt-1">◆</span>
              Content creation and social media management
            </li>
            <li className="flex items-start gap-3 font-lato text-vintage-cream/70">
              <span className="text-vintage-amber mt-1">◆</span>
              Targeted digital advertising campaigns
            </li>
            <li className="flex items-start gap-3 font-lato text-vintage-cream/70">
              <span className="text-vintage-amber mt-1">◆</span>
              Performance analytics and optimization
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 mb-8">
            {item.tags.map(tag => (
              <span key={tag} className="font-lato font-black text-[9px] uppercase tracking-widest bg-vintage-amber text-vintage-charcoal px-3 py-1">
                {tag}
              </span>
            ))}
          </div>
          <Link
            href={`/contact?service=${item.category.toLowerCase().replace(/\s+/g, '-')}`}
            className="inline-flex items-center gap-3 bg-vintage-amber text-vintage-maroon font-lato font-black uppercase tracking-widest px-8 py-4 brutalist-border hover:bg-vintage-cream transition-colors"
            onClick={handleClose}
          >
            Start a similar project
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
