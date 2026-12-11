import { motion, type HTMLMotionProps, type Variants } from 'motion/react'
import { fadeUp, stagger, viewportOnce } from './presets'

type RevealProps = HTMLMotionProps<'div'> & {
  /** Seconds to wait before this element animates in (fadeUp only). */
  delay?: number
  variants?: Variants
}

/** Scroll-triggered entrance for a single block. Plays once. */
export function Reveal({ delay = 0, variants = fadeUp, ...rest }: RevealProps) {
  return (
    <motion.div
      variants={variants}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      {...rest}
    />
  )
}

type RevealGroupProps = HTMLMotionProps<'div'> & { gap?: number; delayChildren?: number }

/** Scroll-triggered container: children using <RevealItem> animate in one after another. */
export function RevealGroup({ gap = 0.09, delayChildren = 0, ...rest }: RevealGroupProps) {
  return (
    <motion.div
      variants={stagger(gap, delayChildren)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      {...rest}
    />
  )
}

/** Child of <RevealGroup>; inherits initial/whileInView from the parent. */
export function RevealItem({ variants = fadeUp, ...rest }: RevealProps) {
  return <motion.div variants={variants} {...rest} />
}
