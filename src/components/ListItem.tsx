import { motion } from 'framer-motion'
import type { TabVariant, SpringTransition } from '../transitions'
import { LAYOUT_TRANSITION } from '../transitions'
import { AppIconSmile, AppIconCompetitor } from './AppIcon'
import { PrimaryButton } from './PrimaryButton'
import { SecondaryButton } from './SecondaryButton'
import { IconStar, IconDot, IconBuiltForShopify } from './icons'
import styles from './ListItem.module.css'
import { RADIUS_BADGE } from '../tokens'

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
  layoutTransition?: SpringTransition
  // Leaving rows (clipped + faded on collapse) disable their internal FLIP so
  // the parent's leave wrapper owns the only `layout` node in the subtree.
  leaving?: boolean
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
  layoutTransition = LAYOUT_TRANSITION,
  leaving = false,
}: ListItemProps) {
  // Text/leaf nodes correct position only (size snaps, scale stays 1) so glyphs
  // never distort under the column's scaleX. Leaving rows disable it entirely.
  const posLayout = leaving ? false : 'position'

  return (
    <motion.div
      className={styles.listItem}
      style={{ padding: PADDING[variant] }}
      layout={!leaving}
      transition={{ layout: layoutTransition }}
    >
      <motion.div
        className={styles.iconWrapper}
        layout={leaving ? false : 'position'}
        transition={{ layout: layoutTransition }}
      >
        {icon === 'smile' ? (
          <AppIconSmile
            variant={variant}
            layoutTransition={layoutTransition}
            leaving={leaving}
          />
        ) : (
          <AppIconCompetitor
            variant={variant}
            layoutTransition={layoutTransition}
            leaving={leaving}
          />
        )}
      </motion.div>
      <motion.div
        className={styles.appDescription}
        layout={!leaving}
        transition={{ layout: layoutTransition }}
      >
        <motion.div
          className={styles.appTitle}
          layout={!leaving}
          transition={{ layout: layoutTransition }}
        >
          <motion.span
            className={styles.appName}
            layout={posLayout}
            transition={{ layout: layoutTransition }}
          >
            {title}
          </motion.span>
          <motion.div
            className={styles.titleFadeOverlay}
            layout={posLayout}
            transition={{ layout: layoutTransition }}
          />
          <motion.div
            className={styles.appSubtitle}
            layout={posLayout}
            transition={{ layout: layoutTransition }}
          >
            <span className={styles.subtitleText}>{rating}</span>
            <IconStar />
            <span className={styles.subtitleText}>({ratingCount})</span>
            {subtitleItems.flatMap((item, i) => [
              <IconDot key={`dot-${i}`} />,
              <span key={`item-${i}`} className={styles.subtitleText}>
                {item}
              </span>,
            ])}
          </motion.div>
        </motion.div>
        {badge && (
          <motion.div
            className={styles.badge}
            layout={posLayout}
            style={{ borderRadius: RADIUS_BADGE }}
            transition={{ layout: layoutTransition }}
          >
            <IconBuiltForShopify />
            <span className={styles.badgeText}>Built for Shopify</span>
          </motion.div>
        )}
      </motion.div>
      {isPrimary ? (
        <PrimaryButton
          variant={variant}
          layoutTransition={layoutTransition}
          leaving={leaving}
        />
      ) : (
        <SecondaryButton
          variant={variant}
          layoutTransition={layoutTransition}
          leaving={leaving}
        />
      )}
    </motion.div>
  )
}
