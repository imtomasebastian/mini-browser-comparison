import { useState } from 'react'
import styles from './Tab.module.css'

export type TabVariant = 'expanded' | 'collapsed' | 'minimized'

export interface TabProps {
  variant: TabVariant
  active: boolean
  icon: React.ReactNode
  label: string
  collapsedWidth: number
  onClick?: () => void
}

export function Tab({
  variant,
  active,
  icon,
  label,
  collapsedWidth,
  onClick,
}: TabProps) {
  const [hovered, setHovered] = useState(false)

  const isMinimized = variant === 'minimized'
  const isCollapsedInactive = variant === 'collapsed' && !active

  const width = isMinimized ? 40 : isCollapsedInactive ? collapsedWidth : 'auto'

  const tabClass = [
    styles.tab,
    active ? styles.active : '',
    hovered ? styles.hovered : '',
    isMinimized ? styles.minimized : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      role="tab"
      aria-selected={active}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={tabClass}
      style={{ width }}
    >
      <div className={styles.icon}>{icon}</div>

      {!isMinimized && <span className={styles.label}>{label}</span>}

      {!isMinimized && (
        <div
          aria-hidden="true"
          className={`${styles.fadeOverlay} ${isCollapsedInactive ? styles.visible : ''}`}
        />
      )}
    </div>
  )
}
