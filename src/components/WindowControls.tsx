import { motion } from 'framer-motion'
import type { TabVariant, SpringTransition } from '../transitions'
import styles from './WindowControls.module.css'

interface WindowControlsProps {
  variant: TabVariant
  layoutTransition: SpringTransition
  onFullscreenClick?: () => void
  onMinimizeClick?: () => void
  onCloseClick?: () => void
}

export function WindowControls({
  variant,
  layoutTransition,
  onFullscreenClick,
  onMinimizeClick,
  onCloseClick,
}: WindowControlsProps) {
  return (
    <motion.div
      className={styles.controls}
      layout
      transition={{ layout: layoutTransition }}
    >
      <button
        type="button"
        className={`${styles.button} ${styles.close}`}
        onClick={onCloseClick}
      >
        <svg
          className={styles.icon}
          width="8"
          height="8"
          viewBox="0 0 8 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.646 1.646C5.842 1.451 6.158 1.451 6.353 1.646C6.549 1.842 6.548 2.158 6.353 2.353L4.71 3.996L6.36 5.646C6.555 5.842 6.555 6.158 6.36 6.353C6.165 6.549 5.849 6.548 5.653 6.353L4.003 4.703L2.353 6.353C2.158 6.549 1.842 6.549 1.646 6.353C1.451 6.158 1.451 5.842 1.646 5.646L3.296 3.996L1.653 2.353C1.458 2.158 1.458 1.842 1.653 1.646C1.849 1.451 2.165 1.451 2.36 1.646L4.003 3.289L5.646 1.646Z"
            fill="#74060E"
          />
        </svg>
      </button>

      <button
        type="button"
        className={`${styles.button} ${styles.minimize}`}
        onClick={onMinimizeClick}
      >
        <svg
          className={styles.icon}
          width="8"
          height="8"
          viewBox="0 0 8 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.5 3.5C6.776 3.5 7 3.724 7 4C7 4.276 6.776 4.5 6.5 4.5H1.5C1.224 4.5 1 4.276 1 4C1 3.724 1.224 3.5 1.5 3.5H6.5Z"
            fill="#9C6011"
          />
        </svg>
      </button>

      <button
        type="button"
        className={`${styles.button} ${styles.fullscreen}`}
        onClick={onFullscreenClick}
      >
        {variant === 'expanded' ? (
          <svg
            className={styles.icon}
            width="8"
            height="8"
            viewBox="0 0 8 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M7.5 4L4 7.5V5C4 4.448 4.448 4 5 4H7.5Z" fill="#2C7E2D" />
            <path d="M4 3C4 3.552 3.552 4 3 4H0.5L4 0.5V3Z" fill="#2C7E2D" />
          </svg>
        ) : (
          <svg
            className={styles.icon}
            width="8"
            height="8"
            viewBox="0 0 8 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.207 6.5H5.5C6.052 6.5 6.5 6.052 6.5 5.5V2.207L2.207 6.5Z"
              fill="#2D7D2D"
            />
            <path
              d="M2.5 1.5C1.948 1.5 1.5 1.948 1.5 2.5V5.793L5.793 1.5H2.5Z"
              fill="#2D7D2D"
            />
          </svg>
        )}
      </button>
    </motion.div>
  )
}
