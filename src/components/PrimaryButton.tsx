import { useEffect, useRef } from 'react'
import type { TabVariant } from '../transitions'
import styles from './PrimaryButton.module.css'

const WIDTHS: Record<TabVariant, number> = {
  expanded: 86,
  collapsed: 70,
  minimized: 70,
}

const PADDING_INLINE: Record<TabVariant, number> = {
  expanded: 22,
  collapsed: 16,
  minimized: 16,
}

const DURATION = 4000

// Gradient-space position of the comet's leading (hard) edge.
// MUST match the leading-edge stop in PrimaryButton.module.css.
const HEAD = 62

export function PrimaryButton({ variant }: { variant: TabVariant }) {
  const insetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = insetRef.current
    if (!el) return

    const elStyle = el.style
    let w = el.offsetWidth
    let h = el.offsetHeight
    let rafId: number
    let startTime: number | null = null

    const ro = new ResizeObserver(([entry]) => {
      w = (entry.target as HTMLElement).offsetWidth
      h = (entry.target as HTMLElement).offsetHeight
    })
    ro.observe(el)

    function tick(ts: number) {
      if (startTime === null) startTime = ts
      const r = h / 2
      const L = w - 2 * r // straight-edge length
      const C = Math.PI * r // semicircle arc length (a pill end is 180°, not πr/2)
      const P = 2 * L + 2 * C // full perimeter
      const s = (((ts - startTime) % DURATION) / DURATION) * P // arc-length position

      const y = r // center rides the vertical midline for every segment
      let x: number
      let headConic: number // conic direction the comet head points toward (0 = up, cw)

      if (s < L) {
        // top straight: left → right, head points up
        x = r + s
        headConic = 0
      } else if (s < L + C) {
        // right cap: head sweeps 0° → 180°
        x = w - r
        headConic = 180 * ((s - L) / C)
      } else if (s < 2 * L + C) {
        // bottom straight: right → left, head points down
        x = w - r - (s - L - C)
        headConic = 180
      } else {
        // left cap: head sweeps 180° → 360°
        x = r
        headConic = 180 + 180 * ((s - 2 * L - C) / C)
      }

      elStyle.setProperty('--angle', `${headConic - HEAD}deg`)
      elStyle.setProperty('--x', `${x}px`)
      elStyle.setProperty('--y', `${y}px`)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [])

  return (
    <div className={styles.outer} style={{ width: WIDTHS[variant] }}>
      <div className={styles.inset} ref={insetRef} />
      <div
        className={styles.inner}
        style={{ paddingInline: PADDING_INLINE[variant] }}
      >
        <span className={styles.label}>Install</span>
      </div>
    </div>
  )
}
