export type TabVariant = 'expanded' | 'collapsed' | 'minimized'

export type SpringTransition = {
  type: 'spring'
  stiffness: number
  damping: number
  mass?: number
}

export const REORDER_TRANSITION: SpringTransition = {
  type: 'spring',
  stiffness: 400,
  damping: 35,
}

export const LAYOUT_TRANSITION: SpringTransition = {
  type: 'spring',
  stiffness: 400,
  damping: 35,
}

const MINIMIZE_TRANSITION: SpringTransition = {
  type: 'spring',
  stiffness: 400,
  damping: 35,
}

const RESTORE_TRANSITION: SpringTransition = {
  type: 'spring',
  stiffness: 400,
  damping: 35,
}

const TRANSITION_MAP: Partial<
  Record<`${TabVariant}->${TabVariant}`, SpringTransition>
> = {
  'expanded->minimized': MINIMIZE_TRANSITION,
  'minimized->expanded': RESTORE_TRANSITION,
}

// Leave choreography (divider fade + row-2 "hint of leaving" slide/fade).
export const LEAVE_FADE = 0.2 // seconds
export const LEAVE_Y = 16 // px — downward drift on collapse

export function getSpringSettleTime(
  transition: SpringTransition,
  threshold = 0.01
): number {
  const { stiffness, damping, mass = 1 } = transition
  const omega = Math.sqrt(stiffness / mass)
  const zeta = damping / (2 * Math.sqrt(stiffness * mass))
  return -Math.log(threshold) / (zeta * omega)
}

export function getLayoutTransition(
  prev: TabVariant,
  current: TabVariant
): SpringTransition {
  return TRANSITION_MAP[`${prev}->${current}`] ?? LAYOUT_TRANSITION
}
