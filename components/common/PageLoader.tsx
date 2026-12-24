'use client'

import { useEffect, useState } from 'react'

const MIN_VISIBLE_MS = 2100
const SWIPE_MS = 1100

// Must stay in sync with --loader-slices in globals.css, which sets each
// slice's background-size so the pieces line up into one logo.
const SLICE_COUNT = 12

type Phase = 'visible' | 'exiting' | 'done'

export function PageLoader() {
  const [phase, setPhase] = useState<Phase>('visible')

  useEffect(() => {
    const minimum = new Promise<void>((resolve) => setTimeout(resolve, MIN_VISIBLE_MS))
    const loaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) =>
            window.addEventListener('load', () => resolve(), { once: true })
          )

    let swipeTimer: ReturnType<typeof setTimeout>
    Promise.all([minimum, loaded]).then(() => {
      setPhase('exiting')
      swipeTimer = setTimeout(() => setPhase('done'), SWIPE_MS)
    })

    return () => clearTimeout(swipeTimer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = phase === 'done' ? '' : 'hidden'
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      id="page-loader"
      role="status"
      aria-label="Loading MechVision3D"
      data-exiting={phase === 'exiting' || undefined}
    >
      {/* Without JS the exit never fires, so hide the overlay outright. */}
      <noscript>
        <style>{`#page-loader{display:none}`}</style>
      </noscript>

      <div className="loader-mark">
        {Array.from({ length: SLICE_COUNT }).map((_, i) => (
          <span
            key={i}
            className="loader-slice"
            style={{
              left: `${(i * 100) / SLICE_COUNT}%`,
              width: `${100 / SLICE_COUNT}%`,
              backgroundPosition: `${(i / (SLICE_COUNT - 1)) * 100}% 0`,
              animationDelay: `${i * 80}ms`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
