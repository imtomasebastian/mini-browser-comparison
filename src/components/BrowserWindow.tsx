import { motion } from 'framer-motion'
import type { SpringTransition, TabVariant } from '../transitions'
import {
  LAYOUT_TRANSITION,
  LEAVE_FADE,
  LEAVE_Y,
  getSpringSettleTime,
} from '../transitions'
import { ListItem } from './ListItem'
import styles from './BrowserWindow.module.css'
import { RADIUS_BROWSER_WINDOW, SHADOW_BROWSER_WINDOW } from '../tokens'

interface BrowserWindowProps {
  variant: TabVariant
  layoutTransition?: SpringTransition
  // The card's content width in the expanded state. The leaving row is pinned
  // to this so it stays a fixed, frozen layout while the shrinking card clips
  // it from left + right + bottom ("window closing over static content").
  expandedCardWidth: number
}

export function BrowserWindow({
  variant,
  layoutTransition = LAYOUT_TRANSITION,
  expandedCardWidth,
}: BrowserWindowProps) {
  const isExpanded = variant === 'expanded'

  // Collapse: leave immediately (delay 0). Expand: hold the fade-in until the
  // shell has nearly finished opening so content returns *as room appears*.
  const leaveDelay = isExpanded
    ? Math.max(0, getSpringSettleTime(layoutTransition) - LEAVE_FADE)
    : 0

  return (
    <motion.div
      className={styles.browserWindow}
      layout
      style={{
        borderRadius: RADIUS_BROWSER_WINDOW,
        boxShadow: SHADOW_BROWSER_WINDOW,
      }}
      transition={{ layout: layoutTransition }}
    >
      <ListItem
        icon="smile"
        title="Smile: Loyalty Program Rewards"
        rating={4.9}
        ratingCount="4,126"
        subtitleItems={['Free to install', 'Free trial available']}
        badge
        isPrimary
        variant={variant}
        layoutTransition={layoutTransition}
      />

      {/* Divider — split pattern: outer owns FLIP position, inner fades. */}
      <motion.div
        className={styles.dividerWrapper}
        layout
        transition={{ layout: layoutTransition }}
      >
        <motion.div
          className={styles.divider}
          initial={false}
          animate={{ opacity: isExpanded ? 1 : 0 }}
          transition={{
            opacity: {
              duration: LEAVE_FADE,
              ease: 'linear',
              delay: leaveDelay,
            },
          }}
        />
      </motion.div>

      {/* Row #2 — split pattern: outer owns FLIP *position only* (size is pinned
          to expandedCardWidth + frozen variant, so there's nothing to scale),
          inner does the "hint of leaving" (opacity + downward drift). The
          ListItem has its internal FLIP disabled (`leaving`) so this wrapper is
          the only layout node in the subtree and never fights the `y` transform.
          Pinned width + `align-self: center` (.leavingRow) make the card clip
          this static row evenly from left + right + bottom on collapse. */}
      <motion.div
        className={styles.leavingRow}
        style={{ width: expandedCardWidth }}
        layout="position"
        transition={{ layout: layoutTransition }}
      >
        <motion.div
          initial={false}
          animate={{ opacity: isExpanded ? 1 : 0, y: isExpanded ? 0 : LEAVE_Y }}
          transition={{
            opacity: {
              duration: LEAVE_FADE,
              ease: 'linear',
              delay: leaveDelay,
            },
            y: { duration: LEAVE_FADE, ease: 'easeOut', delay: leaveDelay },
          }}
        >
          <ListItem
            icon="competitor"
            title="Competitor: Loyal Rewards Program"
            rating={4.2}
            ratingCount="591"
            subtitleItems={['Free to install']}
            isPrimary={false}
            variant="expanded"
            layoutTransition={layoutTransition}
            leaving
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
