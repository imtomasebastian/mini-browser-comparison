import { useState } from 'react'
import { WindowControls } from './WindowControls'
import { TabBar } from './TabBar'
import { IconButton } from './IconButton'
import type { TabVariant } from '../transitions'
import styles from './MiniBrowser.module.css'

export function MiniBrowser() {
  const [variant, setVariant] = useState<TabVariant>('expanded')

  function handleFullscreenClick() {
    setVariant((v) => (v === 'expanded' ? 'collapsed' : 'expanded'))
  }

  return (
    <div className={styles.shell}>
      <div className={styles.browserBar}>
        <WindowControls
          variant={variant}
          onFullscreenClick={handleFullscreenClick}
        />
        <TabBar variant={variant} />
        <IconButton />
      </div>
    </div>
  )
}
