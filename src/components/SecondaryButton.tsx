import type { TabVariant } from '../transitions'
import styles from './SecondaryButton.module.css'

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

export function SecondaryButton({ variant }: { variant: TabVariant }) {
  return (
    <div className={styles.outer} style={{ width: WIDTHS[variant] }}>
      <div
        className={styles.inner}
        style={{ paddingInline: PADDING_INLINE[variant] }}
      >
        <span className={styles.label}>Install</span>
      </div>
    </div>
  )
}
