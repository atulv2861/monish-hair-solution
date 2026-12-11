import type { Transition, Variants } from 'motion/react'

/**
 * Single source of truth for motion. Components must import from here
 * instead of inventing durations/easings (see .claude/skills/saloon-motion).
 * Only animate transform / opacity / clip-path — never layout properties.
 */
export const ease = [0.22, 1, 0.36, 1] as const // easeOutExpo-ish: fast start, soft landing

export const duration = { fast: 0.25, base: 0.7, slow: 1.1 } as const

export const spring: Transition = { type: 'spring', stiffness: 260, damping: 24 }

/** Fade + rise. Pass `custom={delaySeconds}` to offset a single element. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease, delay },
  }),
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: duration.base, ease } },
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: duration.base, ease } },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: duration.base, ease } },
}

/** Curtain reveal for images: wipes open from the bottom. */
export const clipReveal: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: duration.slow, ease } },
}

/** Parent that staggers children which use any of the variants above. */
export const stagger = (gap = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
})

/** Fire once, when ~20% of the element is visible, slightly before the fold. */
export const viewportOnce = { once: true, amount: 0.2, margin: '0px 0px -60px 0px' } as const
