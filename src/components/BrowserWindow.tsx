import type { TabVariant } from '../transitions'
import { ListItem } from './ListItem'
import styles from './BrowserWindow.module.css'

interface BrowserWindowProps {
  variant: TabVariant
}

export function BrowserWindow({ variant }: BrowserWindowProps) {
  return (
    <div className={styles.browserWindow}>
      <ListItem
        icon="smile"
        title="Smile: Loyalty Program Rewards"
        rating={4.9}
        ratingCount="4,126"
        subtitleItems={['Free to install', 'Free trial available']}
        badge
        isPrimary
        variant={variant}
      />
      <div className={styles.divider} />
      <ListItem
        icon="competitor"
        title="Competitor: Loyal Rewards Program"
        rating={4.2}
        ratingCount="591"
        subtitleItems={['Free to install']}
        isPrimary={false}
        variant={variant}
      />
    </div>
  )
}
