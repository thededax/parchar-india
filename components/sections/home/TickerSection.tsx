'use client'
import MarqueeTicker from '@/components/ui/MarqueeTicker'
import { TICKER_STORIES_TOP, TICKER_STORIES_BOTTOM } from '@/constants/content'

export default function TickerSection() {
  // Two slow, opposite-drifting story ribbons: sensory micro-scenes above, quiet truths below
  return (
    <section
      className="py-0 overflow-hidden border-t-8 border-b-8 border-vintage-maroon"
      aria-label="Small stories from Parchar India"
    >
      {/* Lane 1: warm literary micro-stories drifting left */}
      <MarqueeTicker
        items={TICKER_STORIES_TOP}
        direction="left"
        speed={110}
        className="bg-vintage-maroon py-3.5 sm:py-4 border-b border-vintage-amber/30"
        itemClassName="font-cormorant italic font-medium text-[18px] sm:text-[21px] tracking-[0.015em] text-vintage-cream"
        separator="✦"
        separatorClassName="text-vintage-amber opacity-90"
      />
      {/* Lane 2: crisp letterpress truths drifting right */}
      <MarqueeTicker
        items={TICKER_STORIES_BOTTOM}
        direction="right"
        speed={125}
        className="bg-vintage-amber py-3.5 sm:py-4"
        itemClassName="font-cinzel font-bold text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-vintage-maroon"
        separator="◆"
        separatorClassName="text-vintage-maroon opacity-75"
      />
    </section>
  )
}
