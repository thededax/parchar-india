import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section
      className="min-h-[70vh] flex flex-col items-center justify-center px-5 py-28 bg-vintage-cream text-center"
      aria-label="Page not found"
    >
      <div className="max-w-lg mx-auto">
        <div className="inline-block brutalist-border px-4 py-2 mb-8 bg-vintage-maroon -rotate-1">
          <span className="font-lato font-black text-[11px] uppercase tracking-[0.3em] text-vintage-amber">
            404 · Page Not Found
          </span>
        </div>

        <h1
          className="font-cinzel font-black text-vintage-maroon uppercase leading-none mb-6"
          style={{ fontSize: 'clamp(2.25rem, 6vw, 4rem)' }}
        >
          This Chapter<br />
          <span className="text-vintage-amber-d">Isn&apos;t Written Yet</span>
        </h1>

        <p className="font-lato text-vintage-charcoal/80 text-lg mb-8 leading-relaxed">
          The page you are looking for may have moved or does not exist. Return home or explore our work.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-vintage-maroon text-vintage-cream font-lato font-black uppercase tracking-widest px-8 py-4 brutalist-border brutalist-shadow active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link
            href="/portfolio"
            className="border-4 border-vintage-maroon text-vintage-maroon font-lato font-black uppercase tracking-widest px-8 py-4 hover:bg-vintage-maroon hover:text-vintage-cream transition-colors inline-flex items-center justify-center"
          >
            View Case Studies
          </Link>
        </div>
      </div>
    </section>
  )
}
