import { RevealGroup, RevealItem } from '../animation/Reveal'
import { faqs } from '../data/site'
import { SectionHead } from './SectionHead'

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap">
        <SectionHead eyebrow="Questions" title="Frequently asked questions.">
          Quick answers about booking, services and visiting Monish Hair Solution.
        </SectionHead>
        <RevealGroup className="faq-list" gap={0.08}>
          {faqs.map((f) => (
            <RevealItem key={f.q}>
              {/* Native <details>: keyboard + screen-reader accessible without extra JS. */}
              <details className="faq-item">
                <summary>{f.q}</summary>
                <p className="faq-body">{f.a}</p>
              </details>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
