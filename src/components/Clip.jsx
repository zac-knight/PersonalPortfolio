import { useEffect, useRef, useState } from 'react'
import { prefersReduced } from '../lib/motion'

// A silent loop of the app in use. Plays only while at least half on screen.
// People who prefer less motion get a play button instead.
export default function Clip({ clip, title, controls = false, onTime }) {
  const ref = useRef(null)
  const [reduced] = useState(prefersReduced)

  useEffect(() => {
    const video = ref.current
    if (reduced || !video) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) video.play().catch(() => {}) // blocked autoplay just leaves the poster
        else video.pause()
      },
      { threshold: [0, 0.5] }
    )
    io.observe(video)
    return () => io.disconnect()
  }, [reduced])

  return (
    <video
      ref={ref}
      onTimeUpdate={e => onTime?.(e.currentTarget.currentTime)}
      src={clip.src}
      poster={clip.poster}
      muted
      loop
      playsInline
      preload="none"
      controls={controls || reduced}
      aria-label={`${title} being used`}
      className="absolute inset-0 w-full h-full object-contain"
    />
  )
}
