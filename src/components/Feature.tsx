import { motion } from 'motion/react'
import { RevealGroup, RevealItem } from '../animation/Reveal'
import { clipReveal, slideInRight } from '../animation/presets'
import { featurePoints, images } from '../data/site'

export function Feature() {
  return (
    <section className="section feature">
      <div className="wrap feature-media">
        {/* Trigger lives on this unclipped parent: a fully clipped element never counts as in view. */}
        <RevealGroup>
          <RevealItem variants={clipReveal} className="feature-clip">
            <motion.img
              src={images.feature}
              alt="Barber styling a client's hair"
              loading="lazy"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.8 }}
            />
          </RevealItem>
        </RevealGroup>
      </div>
      <RevealGroup className="wrap" gap={0.12}>
        <RevealItem>
          <div className="eyebrow">A better grooming experience</div>
        </RevealItem>
        <RevealItem>
          <h2>Confidence starts with the details.</h2>
        </RevealItem>
        <RevealItem>
          <p>
            Our focus is simple: understand your style, recommend what works for you, and deliver a
            clean, comfortable grooming experience.
          </p>
        </RevealItem>
        <ul>
          {featurePoints.map((p) => (
            <motion.li key={p} variants={slideInRight}>
              {p}
            </motion.li>
          ))}
        </ul>
        <RevealItem>
          <a className="btn" href="#booking">
            Schedule a visit
          </a>
        </RevealItem>
      </RevealGroup>
    </section>
  )
}
