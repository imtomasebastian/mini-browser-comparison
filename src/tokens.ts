// Values used in Framer Motion style props.
// Framer Motion's scale-correction functions parse these directly (no getComputedStyle),
// so only plain numbers and fully-expanded strings work — CSS variables do not.
// Keep in sync with the matching custom properties in tokens.css.

export const RADIUS_BROWSER_WINDOW = 12
export const RADIUS_TAB_BAR = 16
export const RADIUS_BUTTON = 8
export const RADIUS_PILL = 24
export const RADIUS_BADGE = 4
export const RADIUS_APP_ICON_EXPANDED = 14
export const RADIUS_APP_ICON_COLLAPSED = 10

export const SHADOW_BROWSER_WINDOW =
  '#15182814 0px 1px 2px, #1518280a 0px 2px 6px'

export const SHADOW_TAB_ACTIVE = '#15182814 0px 1px 2px, #1518280a 0px 2px 6px'

export const SHADOW_APP_ICON_INNER =
  '#ffffff3d 0px 2px 1px -1px inset, #ffffff1f 0px 1px 2px -0.5px inset, ' +
  '#ffffff29 0px 0.5px 0.5px inset, #ffffff29 0px 8px 24px -4px inset'

const SHADOW_APP_ICON_OUTER_BASE = '#15182814 0px 2px 1px -0.5px'

export const SHADOW_APP_ICON_OUTER_SMILE = `${SHADOW_APP_ICON_OUTER_BASE}, #fcc51f 0px 0px 0px 1px`

export const SHADOW_APP_ICON_OUTER_COMPETITOR = `${SHADOW_APP_ICON_OUTER_BASE}, #2646e7 0px 0px 0px 1px`
