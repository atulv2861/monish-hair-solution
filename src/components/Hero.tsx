import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ease, fadeUp, stagger } from '../animation/presets'
import { images, whatsappNumber } from '../data/site'
import { whatsappBookingUrl } from '../lib/whatsapp'

const WA_ICON =
  'M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.6 1.1 2.8c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.100.2-1.200-.1-.1-.2-.2-.5-.3Z'

/** One headline line, masked so the text rises out of an invisible slot. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="mask">
      <motion.span
        style={{ display: 'block' }}
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setSlide((i) => (i + 1) % images.heroSlides.length), 5500)
    return () => clearInterval(id)
  }, [slide])

  // Parallax: background drifts slower than the page. Disabled for reduced-motion users.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90])

  const waUrl = whatsappBookingUrl(whatsappNumber)

  return (
    <section className="hero" id="home" ref={ref}>
      <motion.div className="hero-bg" style={{ y }} aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={slide}
            src={images.heroSlides[slide].src}
            alt=""
            className="hero-slide"
            // Ken Burns: each slide fades in while slowly zooming out.
            initial={{ opacity: 0, scale: 1.16 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 7, ease: 'linear' } }}
            exit={{ opacity: 0, transition: { duration: 1.4 } }}
          />
        </AnimatePresence>
      </motion.div>
      <div className="hero-overlay" aria-hidden="true" />

      <motion.div
        className="wrap hero-content"
        variants={stagger(0.12, 0.2)}
        initial="hidden"
        animate="show"
      >
        <motion.div className="eyebrow" variants={fadeUp}>
          Men's Grooming &amp; Hair Solutions · Ayodhya
        </motion.div>
        <h1>
          <Line delay={0.35}>Look sharp.</Line>
          <Line delay={0.5}>
            <em>Feel</em> confident.
          </Line>
        </h1>
        <motion.p variants={fadeUp}>
          More than a haircut — it's your style statement. Premium grooming, expert hair solutions
          and a refined salon experience at Monish Hair Solution.
        </motion.p>
        <motion.div className="actions" variants={fadeUp}>
          <motion.a
            className="btn hero-cta"
            href={waUrl ?? '#booking'}
            {...(waUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={WA_ICON} />
            </svg>
            Book Appointment
          </motion.a>
          <motion.a
            className="btn outline hero-ghost"
            href="#services"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Services
          </motion.a>
        </motion.div>
        <motion.div className="hero-note" variants={fadeUp}>
          PRECISION · STYLE · CONFIDENCE
        </motion.div>
      </motion.div>
    </section>
  )
}
