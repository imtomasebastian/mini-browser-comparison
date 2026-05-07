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

export function getLayoutTransition(
  prev: TabVariant,
  current: TabVariant
): SpringTransition {
  return TRANSITION_MAP[`${prev}->${current}`] ?? LAYOUT_TRANSITION
}
