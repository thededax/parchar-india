'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global error caught:', error)
  }, [error])

  return (
    <section
      className="min-h-[60vh] flex flex-col items-center justify-center px-5 py-28 bg-vintage-cream text-center"
      aria-label="Error page"
    >
      <div className="max-w-lg mx-auto">
        <div className="inline-block brutalist-border px-4 py-2 mb-8 bg-vintage-maroon -rotate-1">
          <span className="font-lato font-black text-[11px] uppercase tracking-[0.3em] text-vintage-amber">
            Something Went Wrong
          </span>
        </div>

        <h2
          className="font-cinzel font-black text-vintage-maroon uppercase leading-none mb-6"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Oops!<br />
          <span className="text-vintage-amber-d">An Error Occurred</span>
        </h2>

        <p className="font-lato text-vintage-charcoal/80 text-lg mb-8 leading-relaxed">
          We encountered an unexpected error. Please try again or return to the homepage.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={reset}
            className="bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-8 py-4 brutalist-border brutalist-shadow active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="border-4 border-vintage-maroon text-vintage-maroon font-lato font-black uppercase tracking-widest px-8 py-4 hover:bg-vintage-maroon hover:text-vintage-cream transition-colors inline-flex items-center justify-center"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  )
}
