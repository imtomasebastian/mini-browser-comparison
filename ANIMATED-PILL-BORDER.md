# Animated Pill Border — Build Recipe

A single point/comet of light that sweeps **clockwise around a pill (stadium) border at
constant speed**, with a hard leading edge and a soft trailing tail. Pure
`requestAnimationFrame` + a CSS `conic-gradient` driven by three custom properties
(`--angle`, `--x`, `--y`). No Framer Motion, no SVG, no canvas.

Originally reverse-engineered from the Attio.com hero pill. This doc is the corrected,
working version — copy the two files, tune four numbers, done.

---

## 1. The one big idea

A `conic-gradient` can't draw "a dot at point P." It draws an **angular wedge** radiating
from a center point. The lit border is wherever that wedge crosses the 1px ring. So you make
the wedge ride the perimeter using **two co-located tricks**:

| Segment            | Trick                                                                       | What moves |
| ------------------ | --------------------------------------------------------------------------- | ---------- |
| **Straight edges** | translate the gradient _center_ along the pill's midline; angle is constant | `--x`      |
| **Rounded ends**   | pin the center **exactly at the cap's arc-center**; rotate the wedge        | `--angle`  |

Why this gives constant speed: on a straight, the lit spot tracks the center 1:1
(`speed = dx/dt`). On a cap, the center sits _at the circle's center_, so the wedge
intersection rides the arc at radius `r` (`speed = r·dφ/dt`). Make both equal to
`perimeter / duration` and the light never changes pace.

> **The center never changes Y.** Both straight-edge midlines _and_ both cap centers sit at
> `y = h/2`. So `--y = h/2` for the entire loop — it's a constant, not an animated value.
> (Earlier versions wiggled `--y` by ±1px; that does nothing. Don't.)

---

## 2. The geometry that makes speed constant

A pill of width `w`, height `h` has corner radius `r = h/2`. Its perimeter is \*\*two straights

- two semicircles** (each rounded end is a *full* 180° semicircle, **not\*\* a quarter circle):

```
L = w - 2r          // length of one straight edge
C = π·r             // arc length of one semicircle end (180° sweep!)
P = 2L + 2C         // total perimeter
```

Drive a single arc-length cursor `s` linearly in time and map it to position:

```
s = ((elapsed % DURATION) / DURATION) * P     // 0 → P, linear ⇒ constant speed
```

| s range         | Segment         | Center (x, y)        | head conic angle     |
| --------------- | --------------- | -------------------- | -------------------- |
| `[0, L)`        | top straight    | `(r + s, h/2)`       | `0°` (points up)     |
| `[L, L+C)`      | right cap       | `(w-r, h/2)`         | `0° → 180°`          |
| `[L+C, 2L+C)`   | bottom straight | `(w-r-(s-L-C), h/2)` | `180°` (points down) |
| `[2L+C, 2L+2C)` | left cap        | `(r, h/2)`           | `180° → 360°`        |

Conic angle convention: **0° = up, increasing clockwise** (90° = right, 180° = down).

> ⚠️ **The bug that cost us hours:** budgeting each cap as `π·r/2` (a quarter circle) while
> the angle still sweeps a full 180°. That makes the caps run **exactly 2× too fast**. A pill
> end is a semicircle — the cap arc length is `π·r`, full stop.

`--angle` is derived, not hand-tuned: **`--angle = headConic − HEAD`** (see §3). It is
continuous (mod 360) across every boundary, so there's no visible jump.

---

## 3. The comet gradient (hard front, soft tail)

The light travels clockwise, and **clockwise = increasing gradient-stop position** on every
segment. So the comet shape is fixed in "gradient space" and the same stops produce a hard
front / soft tail all the way around:

```
0°   ─ transparent (far tail tip)
  ╲  soft fade-in  (this is the TRAILING tail)
50°  ─ solid
62°  ─ solid  ← HEAD: the leading point, sits perpendicular to the edge
64°  ─ transparent  ← 2° HARD cut = the LEADING edge
360° ─ transparent (rest of the circle is dark)
```

- **Hard leading edge** = a tiny (≈2°) drop at the _high_ end of the lit band.
- **Soft trailing tail** = a long (≈50°) fade-in _before_ the band.
- **`HEAD`** (= 62 here) is the gradient position of that hard edge. The JS sets
  `--angle = headConic − HEAD` so the head lands exactly perpendicular to the current edge.
  **If you move the hard-edge stop in CSS, change `HEAD` in the TSX to match.** They are the
  same number — that's the one coupling between the two files.

Keep the **total lit window < ~70°** (here ≈64°). Go wider and the tail bleeds — see §6.

---

## 4. DOM + the 1px ring trick

```
.outer   position: relative; width set per variant; the pill's border-radius
  .inset   position: absolute; inset: -1px   ← bleeds 1px outside .outer; carries the gradient
  .inner   position: relative                ← solid bg covers the center, leaving a 1px ring
    <span>Label</span>
```

`.inset` and `.inner` are **siblings**. `.inset` paints the conic gradient and extends 1px
past `.outer` on every side. `.inner` sits on top with a solid background and covers
everything except a ~1px frame — and _that frame is the only place the gradient shows_. That
frame is your animated border.

---

## 5. Copy-paste implementation

### `PrimaryButton.tsx`

```tsx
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

    // Re-measure when the button resizes (e.g. layout/variant changes).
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
```

### `PrimaryButton.module.css`

```css
.outer {
  position: relative;
  flex-shrink: 0;
  border-radius: 24px;
  border: 1px solid var(--color-button-primary-border);
}

.inset {
  position: absolute;
  inset: -1px;
  border-radius: 9999px;
  padding: 1px;
  /* Comet: transparent tail tip (0°) → soft fade-in to solid (50°) → solid body /
     head (62°) → 2° HARD cut = leading edge (64°) → transparent rest of circle.
     The 62° hard-edge stop must stay in sync with HEAD in PrimaryButton.tsx. */
  background-image: conic-gradient(
    in oklab from var(--angle, 0deg) at var(--x, 50%) var(--y, 50%),
    oklab(64.9% 0.009 -0.187 / 0) 0deg,
    oklab(64.9% 0.009 -0.187) 50deg,
    oklab(64.9% 0.009 -0.187) 62deg,
    oklab(64.9% 0.009 -0.187 / 0) 64deg,
    oklab(64.9% 0.009 -0.187 / 0) 360deg
  );
}

.inner {
  position: relative;
  border-radius: 24px;
  height: 34px;
  background-color: var(--color-button-primary-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: clip;
}
```

(`oklab(64.9% 0.009 -0.187)` is the `#5c74ff`-family blue. The label rule is omitted here —
it's just normal text styling.)

---

## 6. Tuning knobs

| You want…              | Change                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------ |
| Longer / shorter comet | move the `50deg` fade-in stop (lower = longer tail). **Keep the lit window < ~70°.** |
| Bigger bright head     | widen the `50deg → 62deg` solid span                                                 |
| Crisper / softer front | tighten / loosen the `62 → 64` gap (≈1–2°)                                           |
| Faster / slower        | `DURATION` (ms)                                                                      |
| Brighter / dimmer      | the `oklab(…)` lightness/chroma, or layer a blurred copy underneath for glow         |

Reminder: if you move the `62deg` leading-edge stop, set `HEAD` in the TSX to the same value.

---

## 7. Pitfalls (every one of these bit us)

1. **Quarter vs semicircle.** A pill end sweeps 180° → arc `π·r`. Budgeting it as `π·r/2`
   while sweeping the full angle = corners run 2× too fast. This is _the_ speed bug.
2. **Lit window too wide → edge bleed.** A conic gradient is _global_. On a straight, a stop
   at conic angle `θ` (from vertical) lights the edge at `Δx = r·tan(θ)`. As `θ → 90°`, `tan`
   explodes: the tail stretches off the edge and smears onto the adjacent cap. Keep the whole
   lit band well under 90° (we use ~64°). Wide pills (Attio: 300px) tolerate wider bands;
   small pills do not.
3. **Fade to `… / 0`, never the `transparent` keyword.** In oklab, interpolating a color to
   the CSS `transparent` keyword passes through a hue shift. Fade to the _same color at alpha
   0_ (`oklab(… / 0)`) instead.
4. **`--y` is constant.** Don't animate it. All four segment centers are at `y = h/2`.
5. **The hard cut is only as crisp as the radius allows.** 2° subtends `r·2·π/180 ≈ 0.035·r`
   px of arc — crisp on the caps, slightly softer at the far end of a straight (same `tan`
   cause as #2). Acceptable for small pills; reduce to ~1° if needed.
6. **Tail length differs straight-vs-cap.** On caps the tail is `r·θ`; on straights `r·tan θ`.
   Identical only near the head. Negligible while the window stays small; visible if you push
   the tail long.

---

## 8. Adapting to other shapes / sizes

- **Different width/height:** nothing to change — `w`, `h`, `r` are measured at runtime via
  `offsetWidth/Height`, and the `ResizeObserver` re-measures on resize. Works across the
  expanded/collapsed widths here for free.
- **Rounded rectangle (radius < h/2)** instead of a full pill: the perimeter becomes
  `straights + 4 quarter-circle corners`. You'd split into 8 segments (4 straights of the
  remaining edge length + 4 quarter arcs of `π·r/2`, each sweeping 90°) and pin the center at
  each corner's arc-center during its quarter. Same principle, more segments.
- **Two-color comet (like Attio's teal→blue):** add intermediate solid stops between the
  fade-in and the head, e.g. `colorA 50°, colorB 62°`.
- **Glow:** duplicate `.inset`, blur the copy (`filter: blur(…)`), place it behind.

---

## 9. References

- Attio.com hero pill — the original technique (inspect the header pill in DevTools).
- MDN `conic-gradient()` — the `from <angle> at <x> <y>` syntax and stop interpolation.
- This repo: `src/components/PrimaryButton.tsx` + `.module.css` are the live implementation.
