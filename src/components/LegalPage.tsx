import { motion } from 'motion/react'
import { ease } from '../animation/presets'
import type { LegalDoc } from '../data/legal'

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <motion.main
      className="wrap legal"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
    >
      <a className="legal-back" href="#home">
        ← Back to home
      </a>
      <h1>{doc.title}</h1>
      <p className="legal-updated">Last updated: {doc.updated}</p>
      <p>{doc.intro}</p>
      {doc.sections.map((s, i) => (
        <section key={s.heading}>
          <h2>
            {i + 1}. {s.heading}
          </h2>
          {s.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
    </motion.main>
  )
}
