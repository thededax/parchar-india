'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ExternalLink, Loader2, Pause, Play } from 'lucide-react'
import type { CommercialVideoItem } from '@/constants/videoPortfolio'
import { useOptionalVideoPlayback } from './VideoPlaybackContext'

export interface VideoReelCardProps {
  video: CommercialVideoItem
  priorityPoster?: boolean
  showCategoryBadges?: boolean
}

function formatDuration(durationSeconds: number): string {
  const totalSeconds = Math.max(0, Math.round(durationSeconds))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export default function VideoReelCard({
  video,
  priorityPoster = false,
  showCategoryBadges = true,
}: VideoReelCardProps) {
  const playback = useOptionalVideoPlayback()
  const videoRef = useRef<HTMLVideoElement>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    playback?.registerVideo(video.driveId, el)
    return () => {
      playback?.registerVideo(video.driveId, null)
    }
  }, [playback, video.driveId])

  useEffect(() => {
    if (
      hasError &&
      playback &&
      playback.activeVideoId !== null &&
      playback.activeVideoId !== video.driveId
    ) {
      setHasError(false)
    }
  }, [hasError, playback, video.driveId])

  const handleTogglePlay = useCallback(() => {
    if (hasError) return

    const el = videoRef.current
    if (el && el.paused && el.readyState < 3) {
      setIsBuffering(true)
    }

    if (playback) {
      playback.togglePlay(video.driveId)
      return
    }

    if (!el) return
    if (el.paused) {
      const result = el.play()
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          setIsBuffering(false)
        })
      }
    } else {
      el.pause()
    }
  }, [hasError, playback, video.driveId])

  const handleCloseFallback = useCallback(() => {
    setHasError(false)
    setIsPlaying(false)
    setIsBuffering(false)
    playback?.notifyPause(video.driveId)
  }, [playback, video.driveId])

  return (
    <article
      data-drive-id={video.driveId}
      className="group flex flex-col bg-vintage-cream-l brutalist-border-thin brutalist-shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
    >
      {/* 9:16 Vertical Media Stage */}
      <div
        onClick={!hasError ? handleTogglePlay : undefined}
        className={`relative aspect-[9/16] w-full overflow-hidden bg-vintage-charcoal border-b-2 border-vintage-maroon select-none ${
          !hasError ? 'cursor-pointer' : ''
        }`}
      >
        <video
          ref={videoRef}
          preload="none"
          playsInline
          src={video.streamUrl}
          data-drive-id={video.driveId}
          aria-label={video.title}
          onPlay={() => {
            setIsPlaying(true)
            setHasPlayedOnce(true)
            playback?.notifyPlay(video.driveId)
          }}
          onPlaying={() => {
            setIsPlaying(true)
            setIsBuffering(false)
          }}
          onWaiting={() => {
            setIsBuffering(true)
          }}
          onCanPlay={() => {
            setIsBuffering(false)
          }}
          onPause={() => {
            setIsPlaying(false)
            setIsBuffering(false)
            playback?.notifyPause(video.driveId)
          }}
          onEnded={() => {
            setIsPlaying(false)
            setIsBuffering(false)
            setHasPlayedOnce(false)
            playback?.notifyPause(video.driveId)
          }}
          onError={() => {
            setHasError(true)
            setIsPlaying(false)
            setIsBuffering(false)
            playback?.notifyPlay(video.driveId)
          }}
          className={
            hasError
              ? 'hidden'
              : 'w-full h-full object-cover bg-vintage-charcoal'
          }
        />

        {/* Crisp Poster Thumbnail Overlay until first playback */}
        <Image
          src={video.posterUrl}
          alt={`${video.title} — ${video.brand}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          loading={priorityPoster ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          unoptimized
          className={`object-cover transition-opacity duration-300 ${
            !isPlaying && !hasPlayedOnce && !hasError
              ? 'opacity-100'
              : 'opacity-0 pointer-events-none'
          }`}
        />

        {/* Subtle vintage gradient scrim when paused for contrast */}
        {!isPlaying && !hasError && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-vintage-charcoal/55 via-transparent to-vintage-charcoal/30"
          />
        )}

        {/* Duration Badge */}
        {!hasError && (
          <span className="pointer-events-none absolute top-3 right-3 z-20 bg-vintage-charcoal/85 text-vintage-cream border border-vintage-amber/70 font-lato font-bold text-[10px] tracking-wider px-2 py-0.5 tabular-nums">
            {formatDuration(video.durationSeconds)}
          </span>
        )}

        {/* Buffering indicator */}
        {isBuffering && !hasError && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 bg-vintage-charcoal/85 text-vintage-amber-l border border-vintage-amber/60 px-2 py-0.5 font-lato font-bold text-[10px] uppercase tracking-wider"
          >
            <Loader2 size={12} className="animate-spin" />
            <span>Loading</span>
          </div>
        )}

        {/* Dedicated Play / Pause Button */}
        {!hasError && (
          <button
            type="button"
            aria-label={
              isPlaying ? `Pause ${video.title}` : `Play ${video.title}`
            }
            aria-pressed={isPlaying}
            onClick={(e) => {
              e.stopPropagation()
              handleTogglePlay()
            }}
            className={
              isPlaying
                ? 'absolute bottom-3 right-3 z-20 w-11 h-11 rounded-full bg-vintage-charcoal/85 text-vintage-cream border-2 border-vintage-amber/90 flex items-center justify-center hover:bg-vintage-maroon transition-colors'
                : 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-vintage-maroon/95 text-vintage-cream border-2 border-vintage-amber brutalist-shadow-sm flex items-center justify-center transition-transform duration-200 group-hover:scale-105'
            }
          >
            {isPlaying ? (
              <Pause
                size={18}
                className="fill-vintage-cream text-vintage-cream"
                aria-hidden="true"
              />
            ) : (
              <Play
                size={24}
                className="ml-1 fill-vintage-amber text-vintage-amber"
                aria-hidden="true"
              />
            )}
          </button>
        )}

        {/* Graceful Google Drive Preview Fallback */}
        {hasError && (
          <div className="absolute inset-0 z-30 flex flex-col bg-vintage-charcoal">
            <iframe
              src={video.previewUrl}
              title={video.title}
              allow="autoplay"
              className="w-full flex-1 border-0"
            />
            <div className="px-3 py-2 bg-vintage-charcoal border-t border-vintage-amber/40 flex items-center justify-between gap-2">
              <a
                href={video.driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-lato font-bold text-[10px] uppercase tracking-wider text-vintage-amber-l hover:text-vintage-cream transition-colors"
              >
                <span>Open in Google Drive</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCloseFallback}
                className="font-lato font-bold text-[10px] uppercase tracking-wider text-vintage-cream/85 hover:text-vintage-cream px-2 py-1 border border-vintage-cream/30"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Uncluttered Vintage Editorial Metadata */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="inline-block bg-vintage-maroon text-vintage-cream font-lato font-black text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
              {video.brand}
            </span>
            <span className="font-lato font-bold text-[10px] uppercase tracking-wider text-vintage-amber-d">
              {video.format}
            </span>
          </div>

          <h3 className="font-cinzel font-bold text-vintage-maroon text-base sm:text-lg leading-snug">
            {video.title}
          </h3>

          <p className="font-cormorant italic text-vintage-charcoal/80 text-sm leading-snug mt-1">
            {video.styleNote}
          </p>
        </div>

        {showCategoryBadges && video.categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-vintage-maroon/15">
            {video.categories.map((cat) => (
              <span
                key={cat}
                className="font-lato font-bold text-[10px] uppercase tracking-wider text-vintage-forest border border-vintage-forest/30 bg-vintage-cream px-2 py-0.5"
              >
                {cat}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
