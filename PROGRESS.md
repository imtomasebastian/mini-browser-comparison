# PROGRESS.md

## Session 2026-06-05

**Built this session:**

- **AppIcon box-shadow distortion fixed** — split `SHADOW_APP_ICON_SMILE` (6 layers, above `correctBoxShadow`'s 5-layer hard limit) into `SHADOW_APP_ICON_INNER` (4 inset layers) and `SHADOW_APP_ICON_OUTER_SMILE/COMPETITOR` (2 outer layers). Updated `tokens.ts` and `tokens.css`.
- **AppIcon DOM restructured — sibling approach** — replaced the root `motion.div` wrapper with a plain `div` (`smileWrapper`/`competitorWrapper`) holding two sibling `motion.div`s: `outerShadow` (outer drop-shadow + ring) and the icon layer. Each sibling independently FLIPs 56→44, giving each its own FLIP scale ≈1.27 so `correctBoxShadow` fires correctly on both.
- **AppIcon borderRadius transition fixed** — `correctBorderRadius` only corrects the current target value for scale distortion; it does NOT interpolate from the old value to the new one. Added `initial={{ borderRadius: radius }}` + `animate={{ borderRadius: radius }}` + `borderRadius: layoutTransition` in the transition object on both siblings so the radius smoothly interpolates 14→10 in sync with the FLIP spring. `initial` prevents mount animation.

**Current state:** AppIcon Smile and Competitor both animate cleanly on expand/collapse — no shadow distortion, no borderRadius snap, no mount animation. The sibling structure gives each shadow layer its own FLIP node. `npm run build` + `npm run lint` pass clean.

**Up next:**

- **Clean up AppIcon naming** — `outerShadow` class shared by both icon types; consider splitting to `smileOuter`/`competitorOuter` or a shared `.iconOuter` — user deferred to a future pass
- **Dial in springs** — now that all distortion is resolved, tune the spring values against the complete animating shell
- **Minimized variant** — still no trigger button wired up

## Session 2026-06-04 (cont.)

**Built this session:**

- **Framer Motion scale-correction fix — `src/tokens.ts` created.** Diagnosed that CSS variables (`var(--radius-…)`) silently break `correctBorderRadius` / `correctBoxShadow`: those functions do raw string parsing, not `getComputedStyle`. Created `tokens.ts` with raw JS constants (plain numbers for radius, fully-expanded strings for shadows). Updated 8 components (`BrowserWindow`, `MiniBrowser`, `Tab`, `AppIcon`, `IconButton`, `PrimaryButton`, `SecondaryButton`, `ListItem`) to import from `tokens.ts` and use the values in their Framer Motion `style` props. Added `/* keep in sync with tokens.ts */` comments to matching custom properties in `tokens.css`.
- **Border-radius distortion fixed everywhere.** All `layout`-animated components now pass numeric radius values — `correctBorderRadius` works correctly.
- **Box-shadow distortion fixed for 2-layer shadows** (`BrowserWindow`, active `Tab`). `AppIconSmile` still distorts: Framer Motion's `correctBoxShadow` has a hard limit — it skips correction for any shadow with more than 5 parsed tokens, and `SHADOW_APP_ICON_SMILE` has 6 layers.

**Current state:** All border-radius distortion resolved. Box-shadow clean on the browser window frame and active tab. AppIcon Smile (Row #1) still shows box-shadow distortion during expand/collapse — a hard internal limit in `correctBoxShadow` (`>5 tokens → return original`), no fix possible within the `layout` FLIP pipeline. AppIcon Competitor (Row #2) is frozen, unaffected. `npm run build` + `npm run lint` pass clean.

**Up next:**

- **Fix AppIcon Smile (Row #1) box-shadow distortion** — `correctBoxShadow` skips any shadow with more than 5 parsed tokens (`if (shadow.length > 5) return original`) and there is no way to pass a 6-layer shadow that the function will accept. The animation strategy for AppIcon needs to change so that no CSS scale transform is applied and `correctBoxShadow` is never invoked.

## Session 2026-06-04

**Built this session:**

- **Phase 3 complete — expand/collapse layout animation wired through the content subtree.** `BrowserWindow`, divider, and both `ListItem`s now FLIP on the shared `activeTransition` spring (same as the BrowserBar). Divider fades (split pattern); the leaving row gets a "hint of leaving" (opacity + 16px downward drift) with direction-aware timing (`leaveDelay = isExpanded ? max(0, settleTime − LEAVE_FADE) : 0`). Buttons animate real `width` (comet rAF untouched). Added `LEAVE_FADE`/`LEAVE_Y` to `transitions.ts`.
- **Phase 3.1 complete — killed inner distortion + fixed the icon snap + anchored the leaving row.** Established the "two layout flavors" rule: full `layout` for structural boxes whose box/clip must track (`.listItem`, `.appDescription`, `.appTitle`) + the square icon (uniform scale); `layout="position"` for text/leaf nodes + buttons (scale stays 1, so glyphs never squish and real-width drives the comet without fighting). The Smile **icon square** now owns its own `layout` (uniform 56→44, no more height snap); `.iconWrapper` dropped to position-only. `.appName` lost `align-self: stretch` → constant content-width like Tab's `.label`.
- **Leaving (Competitor) row now exits instead of reflowing** — frozen `variant="expanded"`, pinned to `expandedCardWidth` (544 = shell 552 − padding 8), `align-self: center`, leave wrapper `layout="position"`. The narrowing card clips it evenly left/right/bottom ("window closing over static content"); no icon pop at t=0.

**Current state:** Full content area animates on collapse/expand on the shared spring. Row 1 reflows crisply (padding 24→20, Install button 86→70, icon 56→44 uniform, text/badge undistorted); the divider fades; Row 2 fades + drifts and is clipped as a frozen snapshot. `npm run build` + `npm run lint` pass clean. Awaiting the user's visual verification pass (Row-1 text sharpness, Install comet at-rest + during-toggle, icon uniformity, Competitor clip symmetry). One known visual gap remains: Framer auto-corrects `border-radius` during layout, but it can distort mid-animation; box-shadow may distort similarly — not yet addressed.

**Up next:**

- **Fix border-radius distortion** during the layout animation (AppIcon square 14→10, `.browserWindow` radius, button pills) — verify Framer's built-in `borderRadius` correction is actually engaged everywhere, and counter-scale or restructure where it isn't.
- **Possibly fix box-shadow distortion** — the `.browserWindow` and AppIcon shadows ride the parent `scale` and will smear/stretch during the FLIP; investigate whether to lift shadows onto a non-scaling layer or accept the transient.
- **After that:** dial in springs against the full animating shell (width + height + content together).
- Housekeeping: `CONIC-GRADIENT-HANDOFF.md` (untracked, obsolete) still pending deletion.

## Session 2026-06-01 (cont.)

**Built this session:**

- **Phase 2 complete — PrimaryButton conic-gradient comet animation.** Rewrote the rAF `tick` to an arc-length parametrization (single cursor `s ∈ [0, P)`, `P = 2L + 2πr`) so the light sweeps the pill at genuinely constant speed. Fixed the root-cause speed bug: caps were budgeted as `πr/2` (quarter circle) while the angle swept a full 180° → corners ran exactly 2× too fast; now budgeted as `πr` (semicircle).
- Reshaped the gradient into a comet — asymmetric stops give a hard leading edge + soft trailing tail (clockwise travel = increasing gradient-stop position, so the hard cut at the high end always leads); widened the lit band (~20° → ~64°) to lengthen the line. Removed the now-useless `--y` jitter (`--y = h/2` always) and the orphaned `lerp` helper. `--angle` is now derived as `headConic − HEAD` (no magic numbers).
- Wrote `ANIMATED-PILL-BORDER.md` (repo root) — full copy-paste build recipe (mental model, geometry, both source files, tuning knobs, pitfalls). Corrected the `reference_animated_border.md` memory (it documented the old buggy quarter-circle / Y-jitter model) to point at the new guide.

**Current state:** Phase 2 done and visually confirmed. The "Install" pill border has a single comet of light sweeping clockwise at constant speed (4s loop), hard front / soft tail, working at both 86px (expanded) and 70px (collapsed) via the `ResizeObserver`. `npm run build` + `npm run lint` pass clean. Phase 1 DOM and BrowserBar layout animation remain as before. No expand/collapse layout animation on BrowserWindow/ListItem/PrimaryButton yet — that's Phase 3.

**Up next:**

- **Phase 3: Expand/collapse layout animation** — `BrowserWindow` → `motion.div layout`; `ListItem` root → `motion.div layout`; `PrimaryButton` outer → `motion.div layout` (also handles the 86→70px width change — verify it doesn't disturb the rAF border loop); thread `layoutTransition` down from `MiniBrowser`; same `activeTransition` spring as BrowserBar.
- **After Phase 3:** dial in springs against the full shell (width + height animating together).
- Housekeeping: `CONIC-GRADIENT-HANDOFF.md` is now obsolete (describes the old broken state) — delete it (untracked, left in place this session).

## Session 2026-06-01

**Built this session:**

- Fixed 7 Phase 1 DOM layout issues identified from visual review: AppIcon Competitor restructured to `container → single SVG` (clipPath + rect stroke, no intermediate div); `iconWrapper` div added for top-alignment of icon; `titleFadeOverlay` div added inside `.appTitle` with oklab white gradient; `min-width: 0` on `.appDescription` and `.appTitle` (fix for button pushed out of bounds in collapsed); `min-height: 0` on `.browserWindow` (fix for BrowserWindow not shrinking with shell in collapsed); SecondaryButton label color fixed to `var(--color-tab-label)` (#4a4d5e); button `paddingInline` for collapsed fixed to 16px in both PrimaryButton and SecondaryButton
- Upgraded both fade overlays to oklab interpolation — `Tab.module.css` fadeOverlayGradient now uses `in oklab` + `oklch(from var(--tab-current-bg) l c h / 0)` for the transparent stop (CSS relative color syntax), replacing `transparent` (which is black at alpha 0 and causes a dark fringe in sRGB); ListItem titleFadeOverlay was already using oklab correctly

**Current state:** Phase 1 DOM is complete and visually verified. Shell collapses from 552×269px to 386×156px with BrowserWindow clipping correctly to show only the first ListItem. AppIcons top-align, buttons stay in bounds, fade overlays are perceptually clean. All gradients now use oklab interpolation with correct transparent stops. No BrowserWindow/ListItem/PrimaryButton layout animation yet — Phase 3. No conic-gradient rAF animation on PrimaryButton yet — Phase 2.

**Up next:**

- **Phase 2: PrimaryButton conic-gradient rAF animation** — `useEffect` rAF loop driving `--angle` CSS custom property on `.inset`; `ResizeObserver` for `--x` range (wide pill compensation); no Framer Motion, pure JS + CSS custom properties (see `reference_animated_border.md` in memory)
- **Phase 3: Expand/collapse layout animation** — `BrowserWindow` → `motion.div layout`; `ListItem` root → `motion.div layout`; `PrimaryButton` outer → `motion.div layout` (also handles 86→70px width change); thread `layoutTransition` prop down from `MiniBrowser`; same `activeTransition` spring as BrowserBar
- **After Phase 3:** Dial in springs against the full shell (both width + height animating together)

## Session 2026-05-30

**Built this session:**

- Added 15 new design tokens to `tokens.css` — list bg, app title/subtitle colors, badge, button colors, icon colors, app icon shadow, browser window shadow/radius
- `AppIcon.tsx` + `AppIcon.module.css` — Smile (yellow, 56→44px) and Competitor (blue, 56→44px) icons with variant-driven sizing; inner clipping frame on Competitor
- `icons.tsx` extended — `IconStar`, `IconDot`, `IconBuiltForShopify` added
- `PrimaryButton.tsx` + `PrimaryButton.module.css` — "Install" pill with static conic-gradient `Inset` layer (no animation yet), 86px expanded / 70px collapsed
- `SecondaryButton.tsx` + `SecondaryButton.module.css` — greyed-out "Install", `opacity: 0.5`, same outer structure
- `ListItem.tsx` + `ListItem.module.css` — app row: icon + text block (name, rating, subtitle, optional Built-for-Shopify badge) + button
- `BrowserWindow.tsx` + `BrowserWindow.module.css` — white card, `flex: 1`, `overflow: clip`, two ListItems + divider
- `MiniBrowser.tsx` — added `SHELL_HEIGHTS` (`expanded: 269`, `collapsed: 156`, `minimized: 44`), height added to shell inline style alongside width, `<BrowserWindow />` mounted below browserBar
- `MiniBrowser.module.css` — `.shell` gets `flex-direction: column`, `gap: 4px`, `overflow: hidden`

**Current state:** Full Phase 1 DOM is built and renders. Shell now has height (FLIP will animate both width + height simultaneously). BrowserWindow (white card with two app list rows) appears below the BrowserBar. Toggling expanded ↔ collapsed changes shell from 552×269px to 386×156px — the second ListItem clips behind the shell edge in collapsed. Dev server is running at http://localhost:5175/. No layout animation on BrowserWindow children yet — Phase 3 task. No conic-gradient rAF animation on PrimaryButton yet — Phase 2 task.

**Up next:**

- **User: visually verify Phase 1 DOM** — check layout, spacing, sizes against Paper design; report any corrections needed
- **Phase 2: PrimaryButton conic-gradient rAF animation** — `useEffect` rAF loop driving `--angle` CSS custom property on `.inset`; `ResizeObserver` for `--x` range (wide pill compensation); no Framer Motion, pure JS + CSS custom properties (see `reference_animated_border.md` in memory)
- **Phase 3: Expand/collapse layout animation** — `BrowserWindow` → `motion.div layout`; `ListItem` root → `motion.div layout`; `PrimaryButton` outer → `motion.div layout` (also handles 86→70px width change); thread `layoutTransition` prop down from `MiniBrowser`; same `activeTransition` spring as BrowserBar
- **After Phase 3:** Dial in springs against the full shell (both width + height animating together)

## Session 2026-05-27

**Built this session:**

- Research only — no code written; analyzed Attio's animated conic-gradient pill border technique for future button border animation

**Current state:** Same as 2026-05-25. Full browser pill animates as one unit. No content area yet.

**Future plan — Animated border button:** Attio's technique uses `conic-gradient` with three animated CSS custom properties (`--angle`, `--x`, `--y`) driven by a `requestAnimationFrame` loop. Moving `--x` across the element width (rather than just rotating `--angle`) compensates for the uneven angular velocity of a conic-gradient on a wide/short shape. For variable-width buttons, `--x` range and `--y` center must be measured at runtime via `ResizeObserver`. No Framer Motion — pure JS + CSS custom properties. Full research saved in memory: `reference_animated_border.md`.

**Up next:**

- **Prep Paper design for browser content area**, then extract and build it — decided: collapsed = content disappears entirely (shell stays at 44px, same as today); expanded = BrowserBar + content area at a fixed height; same `SHELL_HEIGHTS` pattern as `SHELL_WIDTHS`; `overflow: hidden` on shell clips content as shell shrinks; `AnimatePresence` on content area for graceful exit animation (layer on after initial build)
- Wire up `minimized` variant — Minimize button is the natural trigger; `SHELL_WIDTHS.minimized` already at 258px
- Rebuild animation speed control — `devAnimationSpeed.ts` patching `rAF` + `performance.now` + `Element.prototype.animate`, imported first in `main.tsx`, wired to DialKit "speed" slider
- Dial in all springs once full shell shape is established

## Session 2026-05-25

**Built this session:**

- Extracted `IconButton` from Paper MCP — 28×28px, 3 states (Default/Hover/Pressed), chevron SVG, `[transform:scale(0.9)]` annotation on Pressed state; added 4 tokens to `tokens.css`
- Created `IconButton.tsx` + `IconButton.module.css` — `motion.button` with `whileTap={{ scale: 0.9 }}`, CSS `:hover`/`:active` for background states, composed into `MiniBrowser` BrowserBar on the right
- Extended layout animation to the whole shell — shell and browserBar converted to `motion.div` with `layout`; `WindowControls` root converted to `motion.div` with `layout`; `IconButton` given `layout` prop; all elements share the same `activeTransition` spring so shell, controls, tabs, and icon button animate as one unit
- Lifted `activeTransition` + `prevVariant` state and DialKit springs from `TabBar` up to `MiniBrowser` — `TabBar` is now a pure presentational component receiving `layoutTransition`, `onTransitionComplete`, `bounceStiffness`, `bounceDamping` as props
- Added `SHELL_WIDTHS` constants — `expanded: 552`, `collapsed: 386`, `minimized: 258` (minimized not yet wired)
- Fixed inner tab content spring mismatch — `motion.div` (icon) and `motion.span` (label) inside `Tab` were missing `transition={{ layout: layoutTransition }}`; caused visible desync when counter-correcting multiple parent FLIP scales, especially after drag-to-reorder

**Current state:** Full browser pill animates as a single unit on expand/collapse — shell, traffic lights, tabs, and chevron all move with the same spring. Clicking the green fullscreen button collapses the shell from 552px → 386px and expands back, with WindowControls anchored left and IconButton anchored right throughout. Drag-to-reorder and all tab interactions remain intact. `minimized` variant still has no trigger button.

**Up next:**

- Wire up `minimized` variant — decide which button triggers it (Minimize button is the obvious candidate); `SHELL_WIDTHS.minimized` is already defined at 258px
- Rebuild animation speed control — `devAnimationSpeed.ts` (patches `rAF` + `performance.now` + `Element.prototype.animate`), wired to DialKit "speed" slider; import as first import in `main.tsx`
- Dial in all springs — tune `layout`, `minimize`, `restore`, `reorder`, `bounceStiffness`, `bounceDamping` against the complete UI

## Session 2026-05-22

**Built this session:**

- Extracted `WindowControls` from Paper MCP — all states (Close/Minimize/Fullscreen × Default/Hover/Pressed, Fullscreen has 6 states for Expanded/Collapsed variants), exact SVG icons and color tokens
- Created `WindowControls.tsx` — 3 inline traffic light buttons, CSS-only `:hover` on container for simultaneous icon reveal, variant-aware Fullscreen icon (collapse vs expand arrows), granular callbacks (`onFullscreenClick`/`onMinimizeClick`/`onCloseClick`), Close + Minimize are no-ops for now
- Created `MiniBrowser.tsx` — master composition root; owns `variant` state (moved from `App.tsx`); Fullscreen toggles `expanded ↔ collapsed`; BrowserBar flex row (WindowControls + TabBar, gap 16px, padding-left 12px)
- Added 9 traffic light color tokens to `tokens.css` (default/hover/pressed per button)
- Simplified `App.tsx` to `<MiniBrowser />` + dev tools only; removed variant switcher scaffolding
- Fixed icon z-index bleed during drag-to-reorder — icon `z-index: 1` was escaping `.tab`'s boundary and competing with FM's drag `z-index: 1` on `Reorder.Item`; fixed with `isolation: isolate` on `.tab`

**Current state:** Full mini-browser pill is visible — red/orange/green traffic lights on the left, tabs in the middle. Hovering any traffic light reveals all three icons simultaneously (CSS-only). Clicking the green button animates the tab bar between expanded ↔ collapsed. All tab interactions (drag-to-reorder, active switching, variant animations) intact. `IconButton` (chevron) not yet composed into the BrowserBar — TabBar still fills the full right side.

**Up next:**

- Build `IconButton` component (28×28 chevron, 3 states from Paper — extract via `/paper-extract`), compose into MiniBrowser BrowserBar on the right
- Wire up `minimized` variant — decide what it triggers (currently no button triggers it); the `minimized` state exists in the codebase but is now decoupled from WindowControls
- Rebuild animation speed control — `devAnimationSpeed.ts` (patches `rAF` + `performance.now` + `Element.prototype.animate`), wired to DialKit "speed" slider
- Plan future Fullscreen hover dropdown (timed hover → dropdown with corner/position options, macOS-style) — no-op for now but architecture is ready

## Session 2026-05-21

**Built this session:**

- Fixed FadeOverlay opacity snap — root cause was FLIP timing race (`layout` + `animate` on same element causes FM to see `from === to` for opacity); fixed by splitting into outer `motion.div` with `layout` (FLIP correction) and inner `motion.div` with `animate={{ opacity }}` only
- Added direction-aware fade timing — overlay fades in immediately on collapse, fades out at the end of the expand animation using a spring-derived delay (`getSpringSettleTime` in `transitions.ts`); delay auto-adjusts when spring constants change
- Added `getSpringSettleTime(transition, threshold?)` to `transitions.ts` — computes settle time from spring physics formula `t_s = -ln(ε) / (ζ·ωn)` so overlay timing always matches the layout spring
- Moved `box-shadow` from FM `animate` to CSS (`.tab.active`) — was needlessly animated; now instant like all other active/inactive style changes; removed `SHADOW_ACTIVE`/`SHADOW_NONE` constants and `animate` prop from tab root

**Current state:** FadeOverlay animates correctly in all directions. On collapse the gradient appears immediately; on expand it stays visible and fades out right as the spring settles (~263ms for stiffness 400, damping 35 at 1% threshold). The wrapper split (`fadeOverlay` outer + `fadeOverlayGradient` inner) is the canonical pattern for animating non-layout values on elements that also need FLIP correction. `OVERLAY_FADE` is 0.05s after user tuning.

**Up next:**

- Rebuild animation speed control — `devAnimationSpeed.ts` (patches `rAF` + `performance.now` + `Element.prototype.animate`), wired to DialKit "speed" slider; fix guard (`if (scale !== 1)`) for WAAPI `fill` mode; import as first import in `main.tsx`
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)
- **Dial in all springs** — tune against complete UI

## Session 2026-05-20

**Built this session:**

- Fixed minimized animation — removed `{!isMinimized && ...}` conditional guards from label and FadeOverlay (both now always in DOM); deleted `.tab.minimized` CSS class; FadeOverlay opacity condition extended to `isCollapsedInactive || isMinimized`; `overflow: clip` naturally clips label as tab shrinks to 40px
- Investigated FadeOverlay opacity bug — during expand animations (collapsed→expanded, minimized→expanded), opacity snaps to 0 immediately instead of animating; root cause not yet resolved; reverted all attempted fixes back to committed state (`a7e6afb`)
- Explored animation slow-mo tooling — built `devAnimationSpeed.ts` (patches `rAF` + `performance.now` + `Element.prototype.animate`), wired to DialKit "speed" slider; also reverted — will rebuild after FadeOverlay is fixed

**Current state:** Back to clean committed state (`a7e6afb`). Minimized animation is fixed (label clips naturally, FadeOverlay covers right edge). FadeOverlay opacity animates correctly on collapse but snaps to 0 immediately on expand — the `layout` + `animate={{ opacity }}` interaction on the same element appears to be the root cause (Framer Motion docs warn about this pattern). Priority order changed: build full BrowserBar first, then tune springs against the complete UI. Intro animation moved to hold.

**Up next:**

- **Fix FadeOverlay opacity on expand** — try wrapper element pattern (outer `motion.div` with `layout` for FLIP, inner `motion.div` with `animate={{ opacity }}` only); our `Element.prototype.animate` patch was inadvertently disrupting WAAPI `fill` mode, so fix that guard too (`if (scale !== 1)`) when rebuilding speed control
- **Rebuild animation speed control** — after FadeOverlay is fixed; import `devAnimationSpeed.ts` as first import in `main.tsx` (before Framer Motion evaluates, so rAF patch lands in time)
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)
- **Dial in all springs** — tune against complete UI
- ~~Intro animation~~ — hold / maybe later

## Session 2026-05-07 (cont.)

**Built this session:**

- Fixed coupling bug — `Reorder.Item` was hardwired to `reorderTransition` always, meaning it never participated in variant transition springs; now it uses `layoutTransition` (same as `Tab`), so both animate together during expand/collapse/minimize and both reset to the reorder spring after `onLayoutAnimationComplete` fires. `reorderTransition` prop removed from `DraggableTab`.

**Current state:** Spring coupling is correct. During any variant transition, Tab and Reorder.Item move with the same spring. At rest (and during drag), both use the reorder spring. DialKit panel has 6 controls — 4 springs + 2 drag sliders — all still at placeholder values.

**Up next:** (same as below)

## Session 2026-05-07

**Built this session:**

- Installed DialKit — `Springs` panel wired into `TabBar` with live controls for all 4 springs (`layout`, `reorder`, `minimize`, `restore`) plus `bounceStiffness`/`bounceDamping` sliders for drag snap-back
- `DialRoot` added to `App.tsx` (DEV-only, top-right); `SpringTransition` type updated with `mass?: number` for DialKit compatibility
- Fixed StrictMode bug — `prevVariant` was a `useRef` mutated during render, causing transitions to silently not fire in StrictMode's double-invoke; changed to `useState` (React-safe, same timing)
- Fixed ESLint `react-hooks/refs` errors from the above; established habit of running both `npm run build` and `npm run lint` after changes

**Current state:** All springs are tunable live via the DialKit panel. Workflow: adjust sliders → click variant button → observe → repeat → copy final values back to `transitions.ts`. All springs still at placeholder values (`stiffness: 400, damping: 35`) — nothing tuned yet. Spring map: `layout` handles expand↔collapse, `minimize`/`restore` handle transitions to/from minimized, `reorder` is the resting/drag state. `collapsed↔minimized` falls through to `layout` for now.

**Up next:**

- **Dial in all springs** — tune `layout`, `minimize`, `restore`, `reorder`, `bounceStiffness`, `bounceDamping` for feel; add new map entries for `collapsed↔minimized` if needed
- **Fix minimized animation** — tab labels disappear abruptly; needs `AnimatePresence` for label exit
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)
- **Intro animation (build last)**

## Session 2026-05-06

**Built this session:**

- Created `src/transitions.ts` — single source of truth for all springs (`LAYOUT_TRANSITION`, `REORDER_TRANSITION`, `MINIMIZE_TRANSITION`, `RESTORE_TRANSITION`), lookup-based `getLayoutTransition(prev, current)` with all 6 variant→variant slots defined, `TabVariant` type moved here from `Tab.tsx`
- Directional springs architecture — `TabBar` detects variant change inline during render (setState-during-render pattern), sets `activeTransition` via `useState`, resets to `REORDER_TRANSITION` via `onLayoutAnimationComplete` on Tab's root `motion.div`
- `Reorder.Item` now always uses `REORDER_TRANSITION` (decoupled from variant transition spring)
- `Tab` accepts `layoutTransition` + `onTransitionComplete` props; FadeOverlay uses same `layoutTransition`
- Fixed fast refresh warning — `Tab.tsx` no longer exports constants, only types and the component

**Current state:** Directional springs architecture is fully wired. All 6 transition slots exist in the map but currently share the same placeholder spring values (`stiffness: 400, damping: 35`) — behavior is identical to before, nothing visually changed yet. Architecture is ready for tuning. Minimized label hide/show animation is still wrong (labels disappear abruptly, not as intended).

**Up next:**

- **Dial in springs with DialKit** — assign DialKit controls to `LAYOUT_TRANSITION`, `REORDER_TRANSITION`, `MINIMIZE_TRANSITION`, `RESTORE_TRANSITION` and tune each for feel
- **Fix minimized animation** — tab labels are not hiding the intended way when entering Minimized; likely needs `AnimatePresence` for label exit
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)
- **Intro animation (build last)**

## Session 2026-04-28

**Built this session:**

- Consolidated `REORDER_TRANSITION` and `LAYOUT_TRANSITION` into a single exported `LAYOUT_TRANSITION` constant — `Tab.tsx` exports it, `TabBar.tsx` imports it; coupling between Tab width and Reorder.Item position animation is intentional and kept
- Added `dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}` to `Reorder.Item` for independent snap-back control on drag release
- Investigated `layout="position"` on `Reorder.Item` to decouple springs — tried and reverted; coupling is by design

**Current state:** TabBar animations work correctly with one shared spring (`stiffness: 400, damping: 35`). Springs are structurally clean but not yet tuned for feel. Architecture is ready for directional springs. Drag snap-back is independently controllable via `dragTransition`.

**Up next:**

- **Directional springs** — implement `prevVariant` ref + `getLayoutTransition(prev, current)` in `TabBar`, `activeTransition` as `useState`, thread computed transition as prop into `Tab`, add `onLayoutAnimationComplete` on `Tab`'s `motion.div` to reset to no-bounce reorder spring after each variant transition. Design goal: expand/collapse has bounce (underdamped), reorder has no bounce. ~35-45 lines. Reorder stays enabled in all states including minimized — the reset handles it.
- **Minimized variant animation** — wire up `AnimatePresence` for label exit when entering Minimized
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)
- **Intro animation (build last)** — separate intro shell component using real `Tab` components but plain divs instead of `Reorder`, driven by variant state chain with timeouts, `layout` animations for GPU performance; real `TabBar` mounts after with `initial={false}`

## Session 2026-04-26

**Built this session:**

- Wired up Framer Motion `layout` animations on `Tab` — width transitions driven by `motion.div layout` on root, `border-radius` and `box-shadow` moved to `style`/`animate` props for correct distortion handling
- `DraggableTab` component in `TabBar` — wraps `Reorder.Item` with an `isDragging` ref so drag-end no longer fires `onClick` and accidentally activates the dragged tab
- Moved hover to pure CSS (`:hover` pseudo-class) — eliminated React hover state that was causing mid-animation layout re-measurements and child element glitches
- FadeOverlay: synced its `layout` correction spring to match the parent Tab's spring (fixes right-edge drift during Active→Inactive Collapsed transition); added fast linear opacity transition (0.15s) separate from the width spring

**Current state:** TabBar animations are working and bug-free. Expanding/collapsing/switching active tabs all animate correctly. Drag-to-reorder works without activating the dragged tab. FadeOverlay tracks the right edge throughout animations and fades quickly. Child elements (icon, label) move correctly without distortion. Springs are not yet intentionally tuned — all using the default `stiffness: 400, damping: 35` placeholder.

**Up next:**

- **Tune animation springs** — deliberately set separate springs for: tab width change, `Reorder.Item` drag-snap, FadeOverlay layout correction. Each likely needs different stiffness/damping.
- **Minimized variant animation** — wire up `AnimatePresence` for label exit when entering Minimized; tune the minimize/restore transition
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)

## Session 2026-04-25 (cont.)

**Built this session:**

- Migrated all styles to CSS Modules (one `.module.css` per component) + `src/tokens.css` for design tokens
- Added Agentation annotation toolbar (`import.meta.env.DEV` guard)
- Fixed global `box-sizing: border-box` reset (tab height was 56px instead of 36px)
- Fixed per-tab `collapsedWidth` prop (Shopify=69px, G2=88px, previously all 88px)
- Fixed `--tab-current-bg` CSS variable so FadeOverlay gradient matches bg across all states (default/hover/active)
- Fixed active collapsed tab expanding to `auto` width (was stuck at `collapsedWidth`)
- Fixed label `padding-right: 4px` (applies to both tabs)
- Replaced placeholder icons with exact SVG paths extracted from Paper MCP

**Current state:** TabBar is visually correct and matches Paper design — correct sizing, colors, icons, collapsed widths, and FadeOverlay behavior. CSS is clean (Modules + tokens, no inline hardcoding). All Agentation feedback addressed. Width transitions between variants still animate via `Reorder.Item`'s built-in `layout` prop — visible but timing/easing/behavior not yet intentionally tuned.

**Up next:**

- **Layout animations** — deliberately configure `layout` animation on Tab/TabBar for variant switches (width transitions, label fade, active tab expansion). Use `/grill-me` first per CLAUDE.md.
- Add `AnimatePresence` for label exit (entering Minimized) and IconButton exit
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)

## Session 2026-04-25

**Built this session:**

- `Tab` component — all visual states (Expanded/Collapsed/Minimized × Active/Inactive/Hover), FadeOverlay gradient for Collapsed-Inactive
- `TabBar` component — `Reorder.Group` + `Reorder.Item` wrappers (drag-to-reorder foundation), owns tab order + active tab state
- `icons.tsx` — placeholder SVGs for Shopify and G2 icons
- `App.tsx` — variant switcher (3 buttons) + TabBar mounted for visual testing
- Fixed `import type` for `TabVariant` (Vite isolatedModules requirement)

**Current state:** TabBar with two tabs renders at localhost:3456. Variant switcher buttons switch between Expanded/Collapsed/Minimized and tab states update correctly. Icons are placeholder SVGs (not from Paper yet). No `WindowControls` or `IconButton` built yet.

Width transitions between variants are animating — not explicitly configured, but `Reorder.Item` has `layout` built in (required for drag-reorder), which incidentally animates any layout change including tab width. The animations are visible but not correct yet and need tweaking (timing, easing, which properties animate).

**Up next:**

- **Fix/debug TabBar + Tabs first** — visually inspect against Paper design, fix any spacing/sizing/color issues
- Replace placeholder icons with exact SVG paths extracted via Paper MCP
- Add Framer Motion `layout` animations to Tab + TabBar (width transitions on variant change, tab swap on active change)
- Add `AnimatePresence` for label exit (entering Minimized) and IconButton exit
- Build `WindowControls` + `WindowControl` component (3 dots, 6 states, Fullscreen variant-aware)
- Build `IconButton` (28×28 chevron, 3 states, hidden in Minimized)
- Assemble full `BrowserBar` (WindowControls + TabBar + IconButton, correct container sizing per variant)

## Session 2026-04-23

**Built this session:**

- Project scaffolding and Claude Code setup (CLAUDE.md, hooks, skills, Prettier)

**Current state:** This is a fresh React 19 + Vite + TypeScript repo with nothing built yet beyond the default template. The project tooling is fully configured: Prettier format-on-edit hook, `/wrap` skill for session summaries, and CLAUDE.md documenting the build approach. No browser component code exists yet.

**Up next:**

- Extract first design from Paper using `/paper-extract`
