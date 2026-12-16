'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

export interface VideoPlaybackContextValue {
  activeVideoId: string | null
  registerVideo: (id: string, element: HTMLVideoElement | null) => void
  requestPlay: (id: string) => void
  togglePlay: (id: string) => void
  notifyPlay: (id: string) => void
  notifyPause: (id: string) => void
}

const VideoPlaybackContext = createContext<VideoPlaybackContextValue | null>(
  null
)

export function VideoPlaybackProvider({ children }: { children: ReactNode }) {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)
  const activeVideoIdRef = useRef<string | null>(null)
  const videosRef = useRef<Map<string, HTMLVideoElement>>(new Map())

  useEffect(() => {
    activeVideoIdRef.current = activeVideoId
  }, [activeVideoId])

  const pauseOthers = useCallback((activeId: string) => {
    videosRef.current.forEach((otherEl, otherId) => {
      if (otherId !== activeId && !otherEl.paused) {
        otherEl.pause()
      }
    })
  }, [])

  const registerVideo = useCallback(
    (id: string, element: HTMLVideoElement | null) => {
      if (element) {
        videosRef.current.set(id, element)
      } else {
        videosRef.current.delete(id)
        setActiveVideoId((current) => (current === id ? null : current))
      }
    },
    []
  )

  const requestPlay = useCallback(
    (id: string) => {
      pauseOthers(id)
      setActiveVideoId(id)

      const target = videosRef.current.get(id)
      if (!target) return

      try {
        const playResult = target.play()
        if (playResult && typeof playResult.catch === 'function') {
          playResult.catch(() => {
            if (target.paused && !target.error) {
              setActiveVideoId((current) => (current === id ? null : current))
            }
          })
        }
      } catch {
        if (target.paused && !target.error) {
          setActiveVideoId((current) => (current === id ? null : current))
        }
      }
    },
    [pauseOthers]
  )

  const togglePlay = useCallback(
    (id: string) => {
      const target = videosRef.current.get(id)
      if (target && !target.paused) {
        target.pause()
        setActiveVideoId((current) => (current === id ? null : current))
        return
      }

      if (activeVideoIdRef.current === id && (!target || target.error)) {
        setActiveVideoId(null)
        return
      }

      requestPlay(id)
    },
    [requestPlay]
  )

  const notifyPlay = useCallback(
    (id: string) => {
      pauseOthers(id)
      setActiveVideoId(id)
    },
    [pauseOthers]
  )

  const notifyPause = useCallback((id: string) => {
    setActiveVideoId((current) => (current === id ? null : current))
  }, [])

  const value = useMemo<VideoPlaybackContextValue>(
    () => ({
      activeVideoId,
      registerVideo,
      requestPlay,
      togglePlay,
      notifyPlay,
      notifyPause,
    }),
    [
      activeVideoId,
      registerVideo,
      requestPlay,
      togglePlay,
      notifyPlay,
      notifyPause,
    ]
  )

  return (
    <VideoPlaybackContext.Provider value={value}>
      {children}
    </VideoPlaybackContext.Provider>
  )
}

export function useOptionalVideoPlayback(): VideoPlaybackContextValue | null {
  return useContext(VideoPlaybackContext)
}

export function useVideoPlayback(): VideoPlaybackContextValue {
  const ctx = useContext(VideoPlaybackContext)
  if (!ctx) {
    throw new Error(
      'useVideoPlayback must be used within a VideoPlaybackProvider'
    )
  }
  return ctx
}
