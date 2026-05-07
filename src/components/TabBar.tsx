import { useRef, useState } from 'react'
import { Reorder } from 'framer-motion'
import { useDialKit } from 'dialkit'
import { Tab } from './Tab'
import { REORDER_TRANSITION } from '../transitions'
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
  reorderTransition: SpringTransition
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
  reorderTransition,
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
      transition={{ layout: reorderTransition }}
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
}

export function TabBar({ variant }: TabBarProps) {
  const [tabs, setTabs] = useState<TabData[]>(INITIAL_TABS)
  const [activeTabId, setActiveTabId] = useState('shopify')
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
          layoutTransition={activeTransition}
          reorderTransition={springs.reorder as SpringTransition}
          bounceStiffness={springs.bounceStiffness}
          bounceDamping={springs.bounceDamping}
          onTransitionComplete={() =>
            setActiveTransition(springs.reorder as SpringTransition)
          }
        />
      ))}
    </Reorder.Group>
  )
}
