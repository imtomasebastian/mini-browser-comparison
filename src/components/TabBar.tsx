import { useRef, useState } from 'react'
import { Reorder } from 'framer-motion'
import { Tab } from './Tab'
import type { TabVariant, SpringTransition } from '../transitions'
import { IconShopify, IconG2 } from './icons'
import styles from './TabBar.module.css'

interface TabData {
  id: string
  icon: React.ReactNode
  label: string
  collapsedWidth: number
}

const INITIAL_TABS: TabData[] = [
  {
    id: 'shopify',
    icon: <IconShopify />,
    label: 'Shopify App Store',
    collapsedWidth: 69,
  },
  {
    id: 'g2',
    icon: <IconG2 />,
    label: 'G2 Software Reviews',
    collapsedWidth: 88,
  },
]

interface DraggableTabProps {
  tab: TabData
  variant: TabVariant
  activeTabId: string
  onActivate: (id: string) => void
  layoutTransition: SpringTransition
  bounceStiffness: number
  bounceDamping: number
  onTransitionComplete: () => void
}

function DraggableTab({
  tab,
  variant,
  activeTabId,
  onActivate,
  layoutTransition,
  bounceStiffness,
  bounceDamping,
  onTransitionComplete,
}: DraggableTabProps) {
  const isDragging = useRef(false)

  return (
    <Reorder.Item
      as="div"
      value={tab}
      onDragStart={() => {
        isDragging.current = true
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDragging.current = false
        }, 0)
      }}
      transition={{ layout: layoutTransition }}
      dragTransition={{ bounceStiffness, bounceDamping }}
    >
      <Tab
        variant={variant}
        active={tab.id === activeTabId}
        icon={tab.icon}
        label={tab.label}
        collapsedWidth={tab.collapsedWidth}
        onClick={() => {
          if (!isDragging.current) onActivate(tab.id)
        }}
        layoutTransition={layoutTransition}
        onTransitionComplete={onTransitionComplete}
      />
    </Reorder.Item>
  )
}

interface TabBarProps {
  variant: TabVariant
  layoutTransition: SpringTransition
  onTransitionComplete: () => void
  bounceStiffness: number
  bounceDamping: number
}

export function TabBar({
  variant,
  layoutTransition,
  onTransitionComplete,
  bounceStiffness,
  bounceDamping,
}: TabBarProps) {
  const [tabs, setTabs] = useState<TabData[]>(INITIAL_TABS)
  const [activeTabId, setActiveTabId] = useState('shopify')

  return (
    <Reorder.Group
      as="div"
      axis="x"
      values={tabs}
      onReorder={setTabs}
      className={styles.tabBar}
    >
      {tabs.map((tab) => (
        <DraggableTab
          key={tab.id}
          tab={tab}
          variant={variant}
          activeTabId={activeTabId}
          onActivate={setActiveTabId}
          layoutTransition={layoutTransition}
          bounceStiffness={bounceStiffness}
          bounceDamping={bounceDamping}
          onTransitionComplete={onTransitionComplete}
        />
      ))}
    </Reorder.Group>
  )
}
