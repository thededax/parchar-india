'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import {
  COMMERCIAL_BRANDS,
  COMMERCIAL_VIDEOS,
  VIDEO_CATEGORIES,
  VIDEO_FORMATS,
  type CommercialBrand,
  type CommercialVideoItem,
  type VideoCategory,
  type VideoFormat,
} from '@/constants/videoPortfolio'
import { VideoPlaybackProvider } from './VideoPlaybackContext'
import VideoReelCard from './VideoReelCard'

export interface CommercialReelsShowcaseProps {
  initialCategory?: 'All' | VideoCategory
  initialBrand?: 'All' | CommercialBrand
  initialFormat?: 'All' | VideoFormat
  videos?: readonly CommercialVideoItem[]
}

export default function CommercialReelsShowcase({
  initialCategory = 'All',
  initialBrand = 'All',
  initialFormat = 'All',
  videos = COMMERCIAL_VIDEOS,
}: CommercialReelsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | VideoCategory
  >(initialCategory)
  const [selectedBrand, setSelectedBrand] = useState<'All' | CommercialBrand>(
    initialBrand
  )
  const [selectedFormat, setSelectedFormat] = useState<'All' | VideoFormat>(
    initialFormat
  )

  useEffect(() => {
    setSelectedCategory(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    setSelectedBrand(initialBrand)
  }, [initialBrand])

  useEffect(() => {
    setSelectedFormat(initialFormat)
  }, [initialFormat])

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        video.categories.includes(selectedCategory)
      const matchesBrand =
        selectedBrand === 'All' || video.brand === selectedBrand
      const matchesFormat =
        selectedFormat === 'All' || video.format === selectedFormat
      return matchesCategory && matchesBrand && matchesFormat
    })
  }, [videos, selectedCategory, selectedBrand, selectedFormat])

  const isFiltered =
    selectedCategory !== 'All' ||
    selectedBrand !== 'All' ||
    selectedFormat !== 'All'

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('All')
    setSelectedBrand('All')
    setSelectedFormat('All')
  }, [])

  return (
    <VideoPlaybackProvider>
      <div className="max-w-7xl mx-auto">
        {/* Multi-Axis Vintage Editorial Filter Bar (Non-sticky so small mobile viewports stay unobstructed) */}
        <div
          className="bg-vintage-cream-l brutalist-border-thin brutalist-shadow-sm p-4 sm:p-6 mb-8 space-y-5"
          aria-label="Commercial reel filters"
        >
          {/* Category Row */}
          <div className="space-y-2">
            <span className="block font-lato font-black text-[10px] uppercase tracking-[0.26em] text-vintage-amber-d">
              Category
            </span>
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                aria-pressed={selectedCategory === 'All'}
                className={`font-lato font-black text-[11px] uppercase tracking-wider px-3.5 py-2 min-h-[40px] brutalist-border-thin transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-vintage-maroon text-vintage-cream'
                    : 'bg-vintage-cream text-vintage-maroon hover:bg-vintage-maroon hover:text-vintage-cream'
                }`}
              >
                All
              </button>
              {VIDEO_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`font-lato font-black text-[11px] uppercase tracking-wider px-3.5 py-2 min-h-[40px] brutalist-border-thin transition-colors ${
                    selectedCategory === category
                      ? 'bg-vintage-maroon text-vintage-cream'
                      : 'bg-vintage-cream text-vintage-maroon hover:bg-vintage-maroon hover:text-vintage-cream'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-4 border-t border-vintage-maroon/15">
            {/* Brand Row */}
            <div className="space-y-2">
              <span className="block font-lato font-black text-[10px] uppercase tracking-[0.26em] text-vintage-amber-d">
                Brand
              </span>
              <div
                role="group"
                aria-label="Filter by brand"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  onClick={() => setSelectedBrand('All')}
                  aria-pressed={selectedBrand === 'All'}
                  className={`font-lato font-bold text-[11px] uppercase tracking-wider px-3 py-1.5 min-h-[38px] border border-vintage-maroon transition-colors ${
                    selectedBrand === 'All'
                      ? 'bg-vintage-forest text-vintage-cream border-vintage-forest'
                      : 'bg-vintage-cream text-vintage-charcoal hover:bg-vintage-cream-d'
                  }`}
                >
                  All Brands
                </button>
                {COMMERCIAL_BRANDS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setSelectedBrand(brand)}
                    aria-pressed={selectedBrand === brand}
                    className={`font-lato font-bold text-[11px] uppercase tracking-wider px-3 py-1.5 min-h-[38px] border border-vintage-maroon transition-colors ${
                      selectedBrand === brand
                        ? 'bg-vintage-forest text-vintage-cream border-vintage-forest'
                        : 'bg-vintage-cream text-vintage-charcoal hover:bg-vintage-cream-d'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Format Row */}
            <div className="space-y-2">
              <span className="block font-lato font-black text-[10px] uppercase tracking-[0.26em] text-vintage-amber-d">
                Format
              </span>
              <div
                role="group"
                aria-label="Filter by format"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  onClick={() => setSelectedFormat('All')}
                  aria-pressed={selectedFormat === 'All'}
                  className={`font-lato font-bold text-[11px] uppercase tracking-wider px-3 py-1.5 min-h-[38px] border border-vintage-maroon transition-colors ${
                    selectedFormat === 'All'
                      ? 'bg-vintage-amber text-vintage-charcoal border-vintage-maroon'
                      : 'bg-vintage-cream text-vintage-charcoal hover:bg-vintage-cream-d'
                  }`}
                >
                  All Formats
                </button>
                {VIDEO_FORMATS.map((format) => (
                  <button
                    key={format}
                    type="button"
                    onClick={() => setSelectedFormat(format)}
                    aria-pressed={selectedFormat === format}
                    className={`font-lato font-bold text-[11px] uppercase tracking-wider px-3 py-1.5 min-h-[38px] border border-vintage-maroon transition-colors ${
                      selectedFormat === format
                        ? 'bg-vintage-amber text-vintage-charcoal border-vintage-maroon'
                        : 'bg-vintage-cream text-vintage-charcoal hover:bg-vintage-cream-d'
                    }`}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Count & Reset Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-vintage-maroon/15">
            <p
              aria-live="polite"
              className="font-lato font-bold text-xs sm:text-sm uppercase tracking-wider text-vintage-charcoal"
            >
              Showing {filteredVideos.length} of {videos.length} commercial
              reels
            </p>

            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 font-lato font-black text-[11px] uppercase tracking-widest px-4 py-2 min-h-[38px] bg-vintage-cream text-vintage-maroon border border-vintage-maroon hover:bg-vintage-maroon hover:text-vintage-cream transition-colors"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Reels Grid or Clean Empty State */}
        {filteredVideos.length === 0 ? (
          <div className="bg-vintage-cream-l brutalist-border-thin brutalist-shadow-sm p-8 sm:p-12 text-center max-w-xl mx-auto">
            <h3 className="font-cinzel font-bold text-vintage-maroon text-xl uppercase mb-2">
              No Matching Commercial Reels
            </h3>
            <p className="font-cormorant italic text-vintage-charcoal/85 text-lg mb-6">
              Try clearing one of the active category, brand, or format filters
              to explore the full showcase.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 bg-vintage-maroon text-vintage-cream font-lato font-black text-xs uppercase tracking-widest px-6 py-3 brutalist-border-thin hover:bg-vintage-charcoal transition-colors"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVideos.map((video, index) => (
              <VideoReelCard
                key={video.driveId}
                video={video}
                priorityPoster={index < 4}
                showCategoryBadges
              />
            ))}
          </div>
        )}
      </div>
    </VideoPlaybackProvider>
  )
}
