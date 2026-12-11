import { motion } from 'motion/react'
import { RevealGroup, RevealItem } from '../animation/Reveal'
import { spring } from '../animation/presets'
import { services } from '../data/site'
import { SectionHead } from './SectionHead'

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <SectionHead eyebrow="What we do" title="Grooming, perfected.">
          From a fresh fade to complete hair transformation, every service is tailored to your look
          and comfort.
        </SectionHead>
        <RevealGroup className="service-grid" gap={0.1}>
          {services.map((s) => (
            <RevealItem key={s.title}>
              <motion.article className="service" whileHover={{ y: -6 }} transition={spring}>
                <div className="num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="price">{s.price}</div>
              </motion.article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
