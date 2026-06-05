import { motion } from 'framer-motion'
import styles from './Tab.module.css'
import { SHADOW_TAB_ACTIVE } from '../tokens'
import { LAYOUT_TRANSITION, getSpringSettleTime } from '../transitions'
import type { TabVariant, SpringTransition } from '../transitions'

export type { TabVariant }

export interface TabProps {
  variant: TabVariant
  active: boolean
  icon: React.ReactNode
  label: string
  collapsedWidth: number
  onClick?: () => void
  layoutTransition?: SpringTransition
  onTransitionComplete?: () => void
}

const OVERLAY_FADE = 0.05

export function Tab({
  variant,
  active,
  icon,
  label,
  collapsedWidth,
  onClick,
  layoutTransition = LAYOUT_TRANSITION,
  onTransitionComplete,
}: TabProps) {
  const isMinimized = variant === 'minimized'
  const isCollapsedInactive = variant === 'collapsed' && !active

  const width = isMinimized ? 40 : isCollapsedInactive ? collapsedWidth : 'auto'

  const tabClass = [styles.tab, active ? styles.active : '']
    .filter(Boolean)
    .join(' ')

  return (
    <motion.div
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={tabClass}
      layout
      style={{
        width,
        borderRadius: 10,
        boxShadow: active ? SHADOW_TAB_ACTIVE : undefined,
      }}
      transition={{ layout: layoutTransition }}
      onLayoutAnimationComplete={onTransitionComplete}
    >
      <motion.div
        layout
        className={styles.icon}
        transition={{ layout: layoutTransition }}
      >
        {icon}
      </motion.div>

      <motion.span
        layout
        className={styles.label}
        transition={{ layout: layoutTransition }}
      >
        {label}
      </motion.span>

      <motion.div
        aria-hidden="true"
        layout
        className={styles.fadeOverlay}
        transition={{ layout: layoutTransition }}
      >
        <motion.div
          className={styles.fadeOverlayGradient}
          animate={{ opacity: isCollapsedInactive || isMinimized ? 1 : 0 }}
          initial={false}
          transition={{
            opacity: {
              duration: OVERLAY_FADE,
              ease: 'linear',
              delay:
                isCollapsedInactive || isMinimized
                  ? 0
                  : Math.max(
                      0,
                      getSpringSettleTime(layoutTransition) - OVERLAY_FADE
                    ),
            },
          }}
        />
      </motion.div>
    </motion.div>
  )
}
