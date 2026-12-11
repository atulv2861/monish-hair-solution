---
name: saloon-motion
description: Use when adding, changing or debugging any animation, scroll effect, hover effect or transition in the Monish Hair Solution site. Enforces the shared motion presets, performance rules and reduced-motion support.
---

# Saloon motion system

The site feels premium because motion is **consistent**: one easing, a few durations, the same entrance everywhere. Keep it that way.

## Vocabulary (`src/animation/presets.ts`)

| Need                        | Use                                                    |
| --------------------------- | ------------------------------------------------------ |
| Block fades/rises on scroll | `<Reveal>` (optionally `delay={0.2}`)                  |
| List/grid that cascades     | `<RevealGroup gap={0.1}>` + `<RevealItem>` per child   |
| Side entrances              | `variants={slideInLeft}` / `slideInRight`              |
| Card/tile pops in           | `variants={scaleIn}`                                   |
| Image curtain reveal        | `variants={clipReveal}`                                |
| Hover lift                  | `whileHover={{ y: -6 }} transition={spring}`           |
| Press feedback              | `whileTap={{ scale: 0.97 }}`                           |
| Page-load (above the fold)  | `initial` + `animate` with `ease` and explicit `delay` |

Easing is always `ease` (`[0.22, 1, 0.36, 1]`). Durations: `fast .25`, `base .7`, `slow 1.1`.

## Rules

1. **Compositor-only properties**: `opacity`, `x/y/scale/rotate`, `clipPath`. Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow` spreads on scroll.
2. **Play scroll entrances once** (`viewportOnce`). Replaying on every scroll is distracting.
3. **Above the fold animates on load; below the fold animates on view.** Never wrap the hero in `whileInView`.
4. **Stagger ≤ 0.12s per item**, and keep total cascade under ~1.2s.
5. **Parallax** uses `useScroll` + `useTransform` on a `motion.*` `style` prop (no React state in scroll handlers) and must be zeroed when `useReducedMotion()` is true.
6. **Reduced motion is mandatory.** `<MotionConfig reducedMotion="user">` in `App.tsx` covers motion/react. Pure CSS animation/transition needs an opt-out inside the `@media (prefers-reduced-motion: reduce)` block at the bottom of `global.css`.
7. Don't animate things that carry meaning/status without an accessible equivalent (e.g. the booking status uses `role="status"`).
8. **Never put the scroll trigger (`whileInView`) on an element that starts fully clipped** (`clipReveal`): it never counts as visible and stays hidden forever. Put `RevealGroup` on an unclipped parent and `RevealItem variants={clipReveal}` inside (see `Feature.tsx`).
9. Import from `motion/react`. Never `framer-motion`.

## Adding a new animated section — checklist

- [ ] Wrap heading block in `SectionHead` (already reveals).
- [ ] Use `RevealGroup`/`RevealItem` for repeated children; don't hand-roll `staggerChildren`.
- [ ] If you need a new variant, add it to `presets.ts` (with a one-line comment), don't inline it.
- [ ] Grid children: `RevealItem` renders a wrapper `div` — style `.grid > div` if layout needs the card to fill it (see `.service-grid > div` in `global.css`).
- [ ] Check at 375px and 1280px, and with OS reduced-motion on.
- [ ] `npm run check` passes.

## Verifying visually

`npm run dev`, then scroll the whole page slowly. Look for: layout shift when elements appear, content invisible after load (a missed `whileInView` trigger), jank on mid-range phones (too many simultaneous large clip-path/blur effects), and animations that replay.
