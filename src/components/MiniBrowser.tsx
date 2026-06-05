import { useState } from 'react'
import { motion } from 'framer-motion'
import { useDialKit } from 'dialkit'
import { WindowControls } from './WindowControls'
import { TabBar } from './TabBar'
import { IconButton } from './IconButton'
import { BrowserWindow } from './BrowserWindow'
import type { TabVariant, SpringTransition } from '../transitions'
import { REORDER_TRANSITION } from '../transitions'
import styles from './MiniBrowser.module.css'
import { RADIUS_TAB_BAR } from '../tokens'

const SHELL_WIDTHS: Record<TabVariant, number> = {
  expanded: 552,
  collapsed: 386,
  minimized: 258,
}

const SHELL_HEIGHTS: Record<TabVariant, number> = {
  expanded: 269,
  collapsed: 156,
  minimized: 44,
}

// Mirrors the `.shell` padding in MiniBrowser.module.css. Used to derive the
// card's content width so the leaving row can be pinned to its expanded size.
const SHELL_PADDING = 4

export function MiniBrowser() {
  const [variant, setVariant] = useState<TabVariant>('expanded')
  const [activeTransition, setActiveTransition] =
    useState<SpringTransition>(REORDER_TRANSITION)
  const [prevVariant, setPrevVariant] = useState<TabVariant>(variant)

  const springs = useDialKit('Springs', {
    layout: { type: 'spring', stiffness: 400, damping: 35 },
    reorder: { type: 'spring', stiffness: 400, damping: 35 },
    minimize: { type: 'spring', stiffness: 400, damping: 35 },
    restore: { type: 'spring', stiffness: 400, damping: 35 },
    bounceStiffness: [300, 0, 1000],
    bounceDamping: [20, 0, 100],
  })

  function getDialTransition(
    prev: TabVariant,
    current: TabVariant
  ): SpringTransition {
    if (prev === 'expanded' && current === 'minimized')
      return springs.minimize as SpringTransition
    if (prev === 'minimized' && current === 'expanded')
      return springs.restore as SpringTransition
    return springs.layout as SpringTransition
  }

  if (variant !== prevVariant) {
    setPrevVariant(variant)
    setActiveTransition(getDialTransition(prevVariant, variant))
  }

  function handleFullscreenClick() {
    setVariant((v) => (v === 'expanded' ? 'collapsed' : 'expanded'))
  }

  function handleTransitionComplete() {
    setActiveTransition(springs.reorder as SpringTransition)
  }

  return (
    <motion.div
      className={styles.shell}
      layout
      style={{
        width: SHELL_WIDTHS[variant],
        height: SHELL_HEIGHTS[variant],
        borderRadius: RADIUS_TAB_BAR,
      }}
      transition={{ layout: activeTransition }}
    >
      <motion.div
        className={styles.browserBar}
        layout
        transition={{ layout: activeTransition }}
      >
        <WindowControls
          variant={variant}
          layoutTransition={activeTransition}
          onFullscreenClick={handleFullscreenClick}
        />
        <TabBar
          variant={variant}
          layoutTransition={activeTransition}
          onTransitionComplete={handleTransitionComplete}
          bounceStiffness={springs.bounceStiffness}
          bounceDamping={springs.bounceDamping}
        />
        <IconButton layoutTransition={activeTransition} />
      </motion.div>
      <BrowserWindow
        variant={variant}
        layoutTransition={activeTransition}
        expandedCardWidth={SHELL_WIDTHS.expanded - SHELL_PADDING * 2}
      />
    </motion.div>
  )
}
