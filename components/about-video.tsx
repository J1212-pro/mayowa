"use client"

import Image from "next/image"
import { useRef, useState } from "react"

const SRC = "/about/mayowa-intro.mp4"
const POSTER = "/about/mayowa-intro-poster.jpg"
const TITLE = "MAYOWA intro video"

function PlayIcon() {
  return (
    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-lg transition group-hover/player:bg-brand group-hover/player:text-white">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
    </span>
  )
}

/**
 * The intro video only starts downloading once someone presses play.
 * No browser controls: tap to pause, tap to play, and the play button
 * comes back when the video ends.
 */
export function AboutVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused || v.ended) void v.play()
    else v.pause()
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_24px_60px_rgba(255,43,43,0.12)]">
      {started ? (
        <>
          <video
            ref={ref}
            src={SRC}
            poster={POSTER}
            autoPlay
            playsInline
            preload="auto"
            aria-label={TITLE}
            className="absolute inset-0 h-full w-full object-cover"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={`${playing ? "Pause" : "Play"} ${TITLE}`}
            className={`group/player absolute inset-0 flex items-center justify-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand ${playing ? "" : "bg-black/40"}`}
          >
            {!playing && <PlayIcon />}
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setStarted(true)}
          aria-label={`Play ${TITLE}, 24 seconds, with sound`}
          className="group/player absolute inset-0 block h-full w-full focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-brand"
        >
          <Image
            src={POSTER}
            alt=""
            fill
            sizes="(max-width: 767px) calc(100vw - 48px), 600px"
            className="object-cover transition-transform duration-300 motion-safe:group-hover/player:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-black/25" />
          <span className="absolute inset-0 flex items-center justify-center">
            <PlayIcon />
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
            Watch · 0:24 · sound on
          </span>
        </button>
      )}
      {failed && (
        <p role="alert" className="absolute inset-x-0 bottom-0 bg-black/80 px-4 py-3 text-sm text-white/80">
          This video could not load.{" "}
          <a href={SRC} target="_blank" rel="noopener noreferrer" className="underline">Open video</a>
        </p>
      )}
    </div>
  )
}
