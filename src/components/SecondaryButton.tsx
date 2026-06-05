import { motion } from 'framer-motion'
import type { TabVariant, SpringTransition } from '../transitions'
import { LAYOUT_TRANSITION } from '../transitions'
import styles from './SecondaryButton.module.css'
import { RADIUS_PILL } from '../tokens'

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

export function SecondaryButton({
  variant,
  layoutTransition = LAYOUT_TRANSITION,
  leaving = false,
}: {
  variant: TabVariant
  layoutTransition?: SpringTransition
  leaving?: boolean
}) {
  return (
    <motion.div
      className={styles.outer}
      initial={false}
      animate={{ width: WIDTHS[variant] }}
      layout={leaving ? false : 'position'}
      style={{ borderRadius: RADIUS_PILL }}
      transition={{ width: layoutTransition, layout: layoutTransition }}
    >
      <div
        className={styles.inner}
        style={{ paddingInline: PADDING_INLINE[variant] }}
      >
        <span className={styles.label}>Install</span>
      </div>
    </motion.div>
  )
}
