import { useState } from 'react'
import { Reorder } from 'framer-motion'
import { Tab } from './Tab'
import type { TabVariant } from './Tab'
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

interface TabBarProps {
  variant: TabVariant
}

export function TabBar({ variant }: TabBarProps) {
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
        <Reorder.Item as="div" key={tab.id} value={tab}>
          <Tab
            variant={variant}
            active={tab.id === activeTabId}
            icon={tab.icon}
            label={tab.label}
            collapsedWidth={tab.collapsedWidth}
            onClick={() => setActiveTabId(tab.id)}
          />
        </Reorder.Item>
      ))}
    </Reorder.Group>
  )
}
