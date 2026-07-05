'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service if applicable
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-vintage-cream px-5">
      <div className="text-center space-y-6 max-w-md brutalist-border bg-vintage-cream-l p-8">
        <h2 className="font-cinzel font-black text-vintage-maroon text-2xl uppercase">Something went wrong!</h2>
        <p className="font-lato text-vintage-charcoal/70">
          We encountered an unexpected error. Please try again or contact support if the issue persists.
        </p>
        <button
          onClick={() => reset()}
          className="bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-8 py-3 brutalist-border hover:bg-vintage-amber hover:text-vintage-maroon transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
