import { motion } from 'framer-motion'
import styles from './Tab.module.css'
import { LAYOUT_TRANSITION } from '../transitions'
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

const SHADOW_ACTIVE = '#15182814 0px 1px 2px, #1518280a 0px 2px 6px'
const SHADOW_NONE =
  '0px 0px 0px 0px rgba(21,24,40,0), 0px 0px 0px 0px rgba(21,24,40,0)'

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

  const tabClass = [
    styles.tab,
    active ? styles.active : '',
    isMinimized ? styles.minimized : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <motion.div
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={tabClass}
      layout
      style={{ width, borderRadius: 10 }}
      animate={{ boxShadow: active ? SHADOW_ACTIVE : SHADOW_NONE }}
      transition={{ layout: layoutTransition }}
      onLayoutAnimationComplete={onTransitionComplete}
    >
      <motion.div layout className={styles.icon}>
        {icon}
      </motion.div>

      {!isMinimized && (
        <motion.span layout className={styles.label}>
          {label}
        </motion.span>
      )}

      {!isMinimized && (
        <motion.div
          aria-hidden="true"
          layout
          className={styles.fadeOverlay}
          animate={{ opacity: isCollapsedInactive ? 1 : 0 }}
          initial={false}
          transition={{
            layout: layoutTransition,
            opacity: { duration: 0.15, ease: 'linear' },
          }}
        />
      )}
    </motion.div>
  )
}
