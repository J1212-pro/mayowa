"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const YT_ORIGIN = "https://www.youtube-nocookie.com"

function PlayBadge() {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-lg transition group-hover/player:bg-brand group-hover/player:text-white">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
    </span>
  )
}

/**
 * YouTube in its official "no controls" mode. The iframe ignores the mouse so
 * YouTube's hover bars never appear; our own overlay is the only control and
 * drives the player through YouTube's iframe API messages. Loops so the
 * end-of-video screen never shows.
 */
function CleanYouTubePlayer({ id, title }: { id: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [playing, setPlaying] = useState(true)
  const params = new URLSearchParams({
    autoplay: "1", playsinline: "1", controls: "0", rel: "0", fs: "0", disablekb: "1",
    iv_load_policy: "3", loop: "1", playlist: id, enablejsapi: "1",
  })
  const send = (message: object) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify(message), YT_ORIGIN)

  // Follow the real player state (autoplay can be blocked by the browser).
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== YT_ORIGIN || e.source !== frame.current?.contentWindow) return
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data
        const state = data?.info?.playerState ?? (data?.event === "onStateChange" ? data.info : undefined)
        if (typeof state === "number") setPlaying(state === 1 || state === 3)
      } catch {
        // not a player message
      }
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  const toggle = () => {
    send({ event: "command", func: playing ? "pauseVideo" : "playVideo", args: [] })
    setPlaying(!playing)
  }
  return (
    <>
      <iframe
        onLoad={() => send({ event: "listening", id })}
        ref={frame}
        src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
        title={title}
        className="pointer-events-none absolute inset-0 h-full w-full border-0"
        allow="autoplay; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
        tabIndex={-1}
      />
      <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} ${title}`}
        className={`group/player absolute inset-0 flex items-center justify-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand ${playing ? "" : "bg-black/40"}`}>
        {!playing && <PlayBadge />}
      </button>
    </>
  )
}

/** Self-hosted video with no browser controls: tap to pause, tap to play. */
function CleanFilePlayer({ src, poster, title, onError }: { src?: string; poster?: string; title: string; onError: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) void v.play()
    else v.pause()
  }
  return (
    <>
      <video ref={ref} src={src} poster={poster} autoPlay loop playsInline preload="metadata"
        aria-label={title} className="absolute inset-0 h-full w-full object-contain"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={onError} />
      <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} ${title}`}
        className={`group/player absolute inset-0 flex items-center justify-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand ${playing ? "" : "bg-black/40"}`}>
        {!playing && <PlayBadge />}
      </button>
    </>
  )
}

export type VideoCardItem = {
  id: string
  title: string
  format: "short" | "video"
  src?: string
  youtubeId?: string
  poster?: string
}

export function VideoPreviewCard({ video, active, onPlay, onClose }: {
  video: VideoCardItem
  active: boolean
  onPlay: () => void
  onClose: () => void
}) {
  const [failed, setFailed] = useState(false)
  const poster = video.poster || (video.youtubeId ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg` : undefined)
  return (
    <article className="group mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
      <div className={`relative bg-black ${video.format === "short" ? "aspect-[9/16]" : "aspect-video"} ${active && video.youtubeId ? "min-h-[200px]" : ""}`}>
        {active ? video.youtubeId ? (
          <CleanYouTubePlayer id={video.youtubeId} title={video.title} />
        ) : (
          <CleanFilePlayer src={video.src} poster={video.poster} title={video.title} onError={() => setFailed(true)} />
        ) : (
          <button type="button" onClick={() => { setFailed(false); onPlay() }} aria-label={`Play ${video.title}`}
            className="absolute inset-0 block h-full w-full overflow-hidden text-left focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand">
            {poster ? <Image src={poster} alt="" fill sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 50vw, 380px" className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02]" />
              : <span className="absolute inset-0 bg-gradient-to-br from-neutral-700 via-neutral-900 to-black" />}
            <span className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-lg transition group-hover:bg-brand group-hover:text-white">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="flex items-start justify-between gap-3 px-4 py-4">
        <div className="min-w-0">
          <h3 className="break-words text-sm font-medium leading-snug">{video.title}</h3>
          <p className="mt-1 text-xs text-white/45">{video.format === "short" ? "Portrait · 9:16" : "Landscape · 16:9"}</p>
        </div>
        {active && <button type="button" onClick={onClose} aria-label={`Close ${video.title}`} className="shrink-0 rounded-lg px-2 py-1 text-xs text-white/70 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand">Close</button>}
      </div>
      {failed && <p role="alert" className="px-4 pb-4 text-sm text-white/70">This video could not load. <a href={video.src} target="_blank" rel="noopener noreferrer" className="underline">Open video</a></p>}
    </article>
  )
}

export function StandaloneVideoCard({ video }: { video: VideoCardItem }) {
  const [active, setActive] = useState(false)
  return <VideoPreviewCard video={video} active={active} onPlay={() => setActive(true)} onClose={() => setActive(false)} />
}
