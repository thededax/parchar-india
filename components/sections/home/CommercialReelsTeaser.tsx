'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FEATURED_COMMERCIAL_VIDEOS } from '@/constants/videoPortfolio'
import { VideoPlaybackProvider } from '@/components/portfolio/VideoPlaybackContext'
import VideoReelCard from '@/components/portfolio/VideoReelCard'
import SectionLabel from '@/components/ui/SectionLabel'
import OrnamentalDivider from '@/components/ui/OrnamentalDivider'

export default function CommercialReelsTeaser() {
  return (
    <section
      id="commercial-reels"
      className="relative bg-cream-grid py-16 md:py-28 px-4 sm:px-5 md:px-8 border-b-4 border-vintage-maroon overflow-hidden"
      aria-label="Featured commercial reels"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <SectionLabel className="mb-5">Commercial Reels</SectionLabel>
            <h2 className="font-cinzel font-black text-h2 text-vintage-maroon uppercase leading-none">
              Real Brand<br />
              <span className="text-vintage-amber-d">Commercials</span>
            </h2>
            <p className="font-cormorant italic text-vintage-charcoal/85 text-lg sm:text-xl mt-4 leading-snug">
              A curated showcase of vertical 9:16 commercial reels produced for Tanishq, Helios, Taneira, Mia by Tanishq, and Titan Eye+. Tap any reel to play or pause.
            </p>
          </div>

          {/* Quick Category Links */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/portfolio?category=content-creation"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 bg-vintage-cream-l text-vintage-maroon brutalist-border-thin brutalist-shadow-sm font-lato font-black text-[11px] uppercase tracking-wider hover:bg-vintage-amber hover:text-vintage-charcoal transition-colors"
            >
              Content Creation
            </Link>
            <Link
              href="/portfolio?category=digital-advertising"
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 bg-vintage-cream-l text-vintage-maroon brutalist-border-thin brutalist-shadow-sm font-lato font-black text-[11px] uppercase tracking-wider hover:bg-vintage-amber hover:text-vintage-charcoal transition-colors"
            >
              Digital Advertising
            </Link>
          </div>
        </div>

        <OrnamentalDivider className="mb-10" />

        {/* Curated 6-Reel Showcase with Single-Active Playback Coordinator */}
        <VideoPlaybackProvider>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_COMMERCIAL_VIDEOS.map((video, index) => (
              <VideoReelCard
                key={video.driveId}
                video={video}
                priorityPoster={index < 3}
                showCategoryBadges
              />
            ))}
          </div>
        </VideoPlaybackProvider>

        {/* Primary Portfolio CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] bg-vintage-maroon text-vintage-cream font-lato font-black text-xs sm:text-sm uppercase tracking-widest px-6 sm:px-8 py-4 brutalist-border brutalist-shadow-sm active-press hover:bg-vintage-amber hover:text-vintage-maroon transition-colors"
          >
            <span>Explore All 22 Commercial Reels</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
