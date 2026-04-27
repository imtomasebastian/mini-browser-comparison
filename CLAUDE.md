# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working in this repository.

## Project

Mini browser window component — built incrementally, one visual group at a time. Never one-shot full implementations.

## Stack

- React 19, TypeScript, Vite
- Framer Motion for all animations
- Designs extracted via Paper MCP + `/paper-extract` skill

## Commands

```
npm run dev      # dev server
npm run build    # tsc + vite build
npm run lint     # eslint
```

## Styling

Use CSS Modules for all static styles — one `.module.css` per component file. Shared design values (colors, shadows, radii, spacing) live in `src/tokens.css` as CSS custom properties and are imported once via `src/index.css`. Never hardcode hex values or magic numbers in component files. Inline `style` props and Framer Motion `animate` props are reserved for values that are actually animated or computed at runtime (e.g. `width`, `opacity`).

## Interactive States

Prefer CSS for interactive states (`:hover`, `:active`, `:focus`) over React state. React state for hover triggers re-renders which can interrupt in-flight Framer Motion layout animations, causing child element glitches. Use CSS pseudo-classes unless the state needs to drive JS logic (e.g. conditionally rendering elements).

## Animations

Before implementing any animation, research Framer Motion best practices and performance implications. Restructuring DOM or changing CSS to enable a more performant animation is encouraged. Before any bigger animation or implementation, use `/grill-me` to explore all approaches and edge cases first.

## Progress

Session progress is tracked in `PROGRESS.md`. Run `/wrap` before `/exit` or `/clear` to update it.

## Testing

No automated tests — visual/manual testing only. Use `/agent-browser` only when explicitly asked or completely stuck; user confirms most things manually.
