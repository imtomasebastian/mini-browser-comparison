import { motion } from 'framer-motion'
import type { TabVariant, SpringTransition } from '../transitions'
import { LAYOUT_TRANSITION } from '../transitions'
import styles from './AppIcon.module.css'
import {
  RADIUS_APP_ICON_EXPANDED,
  RADIUS_APP_ICON_COLLAPSED,
  SHADOW_APP_ICON_INNER,
  SHADOW_APP_ICON_OUTER_SMILE,
  SHADOW_APP_ICON_OUTER_COMPETITOR,
} from '../tokens'

const SIZES: Record<TabVariant, { size: number; radius: number }> = {
  expanded: { size: 56, radius: RADIUS_APP_ICON_EXPANDED },
  collapsed: { size: 44, radius: RADIUS_APP_ICON_COLLAPSED },
  minimized: { size: 44, radius: RADIUS_APP_ICON_COLLAPSED },
}

// The square is its own layout node so it FLIPs as a uniform scale (it's
// square, so scaleX === scaleY) — fixing the height "snap" that came from
// animating the differently-shaped .iconWrapper. Leaving rows disable it.
interface AppIconProps {
  variant: TabVariant
  layoutTransition?: SpringTransition
  leaving?: boolean
}

export function AppIconSmile({
  variant,
  layoutTransition = LAYOUT_TRANSITION,
  leaving = false,
}: AppIconProps) {
  const { size, radius } = SIZES[variant]
  return (
    <div className={styles.smileWrapper} style={{ width: size, height: size }}>
      <motion.div
        className={styles.outerShadow}
        style={{ boxShadow: SHADOW_APP_ICON_OUTER_SMILE }}
        initial={{ borderRadius: radius }}
        animate={{ borderRadius: radius }}
        layout={!leaving}
        transition={{
          layout: layoutTransition,
          borderRadius: layoutTransition,
        }}
      />
      <motion.div
        className={styles.smile}
        style={{ boxShadow: SHADOW_APP_ICON_INNER }}
        initial={{ borderRadius: radius }}
        animate={{ borderRadius: radius }}
        layout={!leaving}
        transition={{
          layout: layoutTransition,
          borderRadius: layoutTransition,
        }}
      >
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.icon}
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M35.774 23.332H34.411C34.14 23.332 33.907 23.429 33.711 23.626C33.533 23.804 33.421 24.015 33.415 24.255C33.411 24.402 33.39 25.262 33.342 25.805C33.194 27.381 32.672 28.648 31.775 29.607C30.885 30.559 29.627 31.038 28 31.046C26.371 31.039 25.112 30.56 24.221 29.607C23.325 28.648 22.802 27.381 22.654 25.805C22.606 25.262 22.585 24.402 22.581 24.255C22.575 24.015 22.463 23.804 22.285 23.626C22.089 23.429 21.856 23.332 21.585 23.332H20.222C19.951 23.332 19.718 23.429 19.521 23.626C19.343 23.804 19.227 23.981 19.227 24.291C19.227 24.291 19.275 25.706 19.3 25.989C19.521 28.5 20.387 30.499 21.899 31.988C23.397 33.463 25.42 34.207 27.968 34.22C28.008 34.221 28.018 34.221 28.029 34.221C30.577 34.207 32.6 33.463 34.097 31.988C35.609 30.499 36.475 28.5 36.696 25.989C36.722 25.706 36.77 24.291 36.77 24.291C36.77 23.981 36.653 23.804 36.476 23.626C36.279 23.429 36.046 23.332 35.774 23.332Z"
            fill="white"
          />
        </svg>
      </motion.div>
    </div>
  )
}

export function AppIconCompetitor({
  variant,
  layoutTransition = LAYOUT_TRANSITION,
  leaving = false,
}: AppIconProps) {
  const { size, radius } = SIZES[variant]
  return (
    <div
      className={styles.competitorWrapper}
      style={{ width: size, height: size }}
    >
      <motion.div
        className={styles.outerShadow}
        style={{ boxShadow: SHADOW_APP_ICON_OUTER_COMPETITOR }}
        initial={{ borderRadius: radius }}
        animate={{ borderRadius: radius }}
        layout={!leaving}
        transition={{
          layout: layoutTransition,
          borderRadius: layoutTransition,
        }}
      />
      <motion.div
        className={styles.competitor}
        style={{ boxShadow: SHADOW_APP_ICON_INNER }}
        initial={{ borderRadius: radius }}
        animate={{ borderRadius: radius }}
        layout={!leaving}
        transition={{
          layout: layoutTransition,
          borderRadius: layoutTransition,
        }}
      >
        <svg
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.icon}
        >
          <defs>
            <clipPath id="competitorClip">
              <rect x="4" y="4" width="48" height="48" rx="10" />
            </clipPath>
            <linearGradient
              id="competitorFade"
              x1="24.5"
              y1="0"
              x2="24.5"
              y2="49"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="white" />
              <stop offset="0.8" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect
            x="4.5"
            y="4.5"
            width="47"
            height="47"
            rx="9.5"
            stroke="white"
            strokeWidth="1"
          />
          <g clipPath="url(#competitorClip)">
            <g opacity={0.24} transform="translate(4 4) scale(0.9796)">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M34 3.5H45.5V15H49V34H45.5V45.5H34V49H15V45.5H3.5V34H0V15H3.5V3.5H15V0H34V3.5ZM16 48H24V45.5H16V48ZM25 48H33V45.5H25V48ZM5.207 44.5H15V43.231C13.164 42.299 11.483 41.106 10.008 39.698L5.207 44.5ZM16 44.5H18.083C17.371 44.272 16.677 44.006 16 43.706V44.5ZM33 43.706C32.324 44.006 31.629 44.272 30.917 44.5H33V43.706ZM38.991 39.698C37.516 41.105 35.835 42.299 34 43.231V44.5H43.793L38.991 39.698ZM16 42.606C18.438 43.753 21.144 44.423 24 44.493V37.989C20.973 37.879 18.2 36.773 16 34.987V42.606ZM33 34.987C30.8 36.773 28.027 37.879 25 37.989V44.493C27.856 44.423 30.562 43.753 33 42.606V34.987ZM4.5 43.793L9.301 38.991C7.894 37.516 6.7 35.835 5.768 34H4.5V43.793ZM43.232 34C42.3 35.836 41.105 37.516 39.698 38.991L44.5 43.793V34H43.232ZM10.716 38.99C11.995 40.207 13.434 41.256 15 42.102V34.707L10.716 38.99ZM34 42.102C35.565 41.256 37.005 40.207 38.283 38.99L34 34.707V42.102ZM6.896 34C7.743 35.565 8.792 37.005 10.009 38.283L14.293 34H6.896ZM38.99 38.283C40.207 37.004 41.257 35.565 42.103 34H34.707L38.99 38.283ZM16.381 34C18.447 35.768 21.095 36.874 24 36.988V34H16.381ZM25 36.988C27.905 36.874 30.553 35.768 32.619 34H25V36.988ZM1 33H3.5V25H1V33ZM4.5 33H5.293C4.993 32.323 4.728 31.628 4.5 30.916V33ZM4.507 25C4.577 27.856 5.246 30.562 6.393 33H14.013C12.227 30.8 11.121 28.027 11.011 25H4.507ZM16.707 33H20.258C19.488 32.615 18.778 32.13 18.145 31.561L16.707 33ZM37.989 25C37.879 28.027 36.773 30.8 34.987 33H42.607C43.754 30.562 44.423 27.856 44.493 25H37.989ZM44.5 30.916C44.272 31.628 44.007 32.323 43.707 33H44.5V30.916ZM45.5 33H48V25H45.5V33ZM30.854 31.561C30.221 32.13 29.511 32.615 28.742 33H32.293L30.854 31.561ZM18.855 30.852C20.24 32.084 22.029 32.87 24 32.984V25.707L18.855 30.852ZM25 32.984C26.971 32.87 28.759 32.083 30.145 30.852L25 25.707V32.984ZM12.011 25C12.125 27.904 13.232 30.552 15 32.618V25H12.011ZM34 32.618C35.768 30.552 36.875 27.904 36.989 25H34V32.618ZM16 32.293L17.439 30.854C16.869 30.221 16.385 29.51 16 28.741V32.293ZM33 28.741C32.615 29.511 32.13 30.221 31.561 30.854L33 32.293V28.741ZM16.016 25C16.13 26.971 16.916 28.759 18.148 30.145L23.293 25H16.016ZM30.852 30.145C32.083 28.759 32.87 26.971 32.984 25H25.707L30.852 30.145ZM1 24H3.5V16H1V24ZM6.393 16C5.246 18.438 4.577 21.144 4.507 24H11.011C11.121 20.973 12.227 18.2 14.013 16H6.393ZM15 16.381C13.232 18.447 12.125 21.095 12.011 24H15V16.381ZM25.707 24H32.984C32.87 22.029 32.084 20.24 30.852 18.855L25.707 24ZM34 24H36.989C36.875 21.095 35.768 18.447 34 16.381V24ZM34.987 16C36.773 18.2 37.879 20.973 37.989 24H44.493C44.423 21.144 43.754 18.438 42.607 16H34.987ZM45.5 24H48V16H45.5V24ZM18.148 18.855C16.916 20.24 16.13 22.029 16.016 24H23.293L18.148 18.855ZM24 16.015C22.029 16.129 20.24 16.916 18.855 18.148L24 23.293V16.015ZM25 23.293L30.145 18.148C28.759 16.916 26.971 16.129 25 16.015V23.293ZM16 20.258C16.385 19.489 16.869 18.778 17.439 18.145L16 16.707V20.258ZM31.561 18.145C32.13 18.778 32.615 19.488 33 20.258V16.707L31.561 18.145ZM4.5 18.083C4.728 17.371 4.993 16.676 5.293 16H4.5V18.083ZM43.707 16C44.007 16.676 44.272 17.371 44.5 18.083V16H43.707ZM18.145 17.439C18.778 16.869 19.489 16.385 20.258 16H16.707L18.145 17.439ZM28.742 16C29.511 16.384 30.221 16.869 30.854 17.439L32.293 16H28.742ZM4.5 15H5.768C6.7 13.164 7.894 11.483 9.301 10.008L4.5 5.207V15ZM24 12.011C21.095 12.125 18.447 13.232 16.381 15H24V12.011ZM25 15H32.619C30.553 13.232 27.905 12.125 25 12.011V15ZM34.707 15H42.103C41.257 13.434 40.207 11.995 38.99 10.716L34.707 15ZM39.698 10.008C41.106 11.483 42.3 13.164 43.232 15H44.5V5.207L39.698 10.008ZM10.009 10.716C8.792 11.995 7.743 13.435 6.896 15H14.293L10.009 10.716ZM15 6.896C13.435 7.743 11.995 8.792 10.716 10.009L15 14.293V6.896ZM34 14.293L38.283 10.009C37.005 8.792 35.565 7.743 34 6.896V14.293ZM24 4.506C21.144 4.576 18.438 5.246 16 6.393V14.012C18.2 12.226 20.973 11.12 24 11.01V4.506ZM25 11.01C28.027 11.12 30.8 12.226 33 14.012V6.393C30.562 5.246 27.856 4.576 25 4.506V11.01ZM10.008 9.301C11.483 7.894 13.164 6.7 15 5.768V4.5H5.207L10.008 9.301ZM34 5.768C35.835 6.7 37.516 7.894 38.991 9.301L43.793 4.5H34V5.768ZM16 5.293C16.676 4.993 17.371 4.728 18.083 4.5H16V5.293ZM30.917 4.5C31.629 4.728 32.324 4.993 33 5.293V4.5H30.917ZM16 3.5H24V1H16V3.5ZM25 3.5H33V1H25V3.5Z"
                fill="url(#competitorFade)"
              />
            </g>
          </g>
        </svg>
      </motion.div>
    </div>
  )
}
