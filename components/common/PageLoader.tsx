'use client'

import { useEffect, useState } from 'react'

const MIN_VISIBLE_MS = 2000
const SWIPE_MS = 900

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
    <div id="page-loader" role="status" data-exiting={phase === 'exiting' || undefined}>
      {/* Without JS the exit never fires, so hide the overlay outright. */}
      <noscript>
        <style>{`#page-loader{display:none}`}</style>
      </noscript>

      <div className="loader-mark">
        <img src="/logo.svg" alt="MechVision3D" />
        <span className="loader-nozzle" />
      </div>
    </div>
  )
}
