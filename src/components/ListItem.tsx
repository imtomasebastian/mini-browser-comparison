import type { TabVariant } from '../transitions'
import { AppIconSmile, AppIconCompetitor } from './AppIcon'
import { PrimaryButton } from './PrimaryButton'
import { SecondaryButton } from './SecondaryButton'
import { IconStar, IconDot, IconBuiltForShopify } from './icons'
import styles from './ListItem.module.css'

const PADDING: Record<TabVariant, number> = {
  expanded: 24,
  collapsed: 20,
  minimized: 20,
}

interface ListItemProps {
  icon: 'smile' | 'competitor'
  title: string
  rating: number
  ratingCount: string
  subtitleItems: string[]
  badge?: boolean
  isPrimary: boolean
  variant: TabVariant
}

export function ListItem({
  icon,
  title,
  rating,
  ratingCount,
  subtitleItems,
  badge,
  isPrimary,
  variant,
}: ListItemProps) {
  return (
    <div className={styles.listItem} style={{ padding: PADDING[variant] }}>
      <div className={styles.iconWrapper}>
        {icon === 'smile' ? (
          <AppIconSmile variant={variant} />
        ) : (
          <AppIconCompetitor variant={variant} />
        )}
      </div>
      <div className={styles.appDescription}>
        <div className={styles.appTitle}>
          <span className={styles.appName}>{title}</span>
          <div className={styles.titleFadeOverlay} />
          <div className={styles.appSubtitle}>
            <span className={styles.subtitleText}>{rating}</span>
            <IconStar />
            <span className={styles.subtitleText}>({ratingCount})</span>
            {subtitleItems.flatMap((item, i) => [
              <IconDot key={`dot-${i}`} />,
              <span key={`item-${i}`} className={styles.subtitleText}>
                {item}
              </span>,
            ])}
          </div>
        </div>
        {badge && (
          <div className={styles.badge}>
            <IconBuiltForShopify />
            <span className={styles.badgeText}>Built for Shopify</span>
          </div>
        )}
      </div>
      {isPrimary ? (
        <PrimaryButton variant={variant} />
      ) : (
        <SecondaryButton variant={variant} />
      )}
    </div>
  )
}
