import { Reveal } from '../animation/Reveal'

interface Props {
  eyebrow: string
  title: string
  children: React.ReactNode
}

export function SectionHead({ eyebrow, title, children }: Props) {
  return (
    <Reveal className="section-head">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      <p>{children}</p>
    </Reveal>
  )
}
