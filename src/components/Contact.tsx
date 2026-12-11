import { motion } from 'motion/react'
import { RevealGroup, RevealItem } from '../animation/Reveal'
import { spring } from '../animation/presets'
import { contactCards } from '../data/site'
import { SectionHead } from './SectionHead'

/** Dial link for a displayed phone number ("+91 93365 69912" -> "+919336569912"), else null. */
const phoneTel = (line: string) => (/^\+\d[\d ]+$/.test(line) ? line.replace(/ /g, '') : null)

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="wrap">
        <SectionHead eyebrow="Find us" title="Let's get you looking sharp.">
          Visit us in Ayodhya or get in touch to plan your appointment.
        </SectionHead>
        <RevealGroup className="contact-grid" gap={0.12}>
          {contactCards.map((c) => (
            <RevealItem key={c.title}>
              <motion.div className="contact-card" whileHover={{ y: -4 }} transition={spring}>
                <small>{c.label}</small>
                <h3>{c.title}</h3>
                <p>
                  {c.lines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {phoneTel(line) ? <a href={`tel:${phoneTel(line)}`}>{line}</a> : line}
                    </span>
                  ))}
                </p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
