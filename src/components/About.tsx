import { motion } from 'motion/react'
import { Reveal, RevealGroup, RevealItem } from '../animation/Reveal'
import { fadeUp, slideInRight } from '../animation/presets'
import { about } from '../data/site'

export function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <RevealGroup className="about-text" gap={0.12}>
          <RevealItem>
            <div className="eyebrow">{about.eyebrow}</div>
          </RevealItem>
          <RevealItem>
            <h2>{about.title}</h2>
          </RevealItem>
          {about.paragraphs.map((p) => (
            <RevealItem key={p}>
              <p>{p}</p>
            </RevealItem>
          ))}
          <ul className="about-points">
            {about.points.map((pt, i) => (
              <motion.li key={pt.title} variants={fadeUp}>
                <span className="about-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <strong>{pt.title}</strong>
                  <span>{pt.text}</span>
                </div>
              </motion.li>
            ))}
          </ul>
        </RevealGroup>
        <Reveal variants={slideInRight} className="about-media">
          <img src={about.image.src} alt={about.image.alt} loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}
