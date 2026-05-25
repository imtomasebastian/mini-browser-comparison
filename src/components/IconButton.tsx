import { motion } from 'framer-motion'
import type { SpringTransition } from '../transitions'
import styles from './IconButton.module.css'

interface Props {
  layoutTransition?: SpringTransition
  onClick?: () => void
}

export function IconButton({ layoutTransition, onClick }: Props) {
  return (
    <motion.button
      className={styles.button}
      layout
      whileTap={{ scale: 0.9 }}
      transition={{ layout: layoutTransition }}
      onClick={onClick}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M5 7L8 10L11 7"
          stroke="var(--color-icon-button-icon)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.button>
  )
}
