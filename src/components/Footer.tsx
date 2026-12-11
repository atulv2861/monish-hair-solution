import type { CSSProperties, ReactNode } from 'react'
import { RevealGroup, RevealItem } from '../animation/Reveal'
import { credit, navLinks, quickLinks, salonInfo, socials, whatsappNumber } from '../data/site'
import { whatsappBookingUrl } from '../lib/whatsapp'
import { Brand } from './Chrome'
import { SOCIAL_ICONS } from './social-icons'

const YEAR = new Date().getFullYear()

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

const PIN =
  'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z'
const CLOCK = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.2 13.4-5.2-3.1V6h1.5v5.4l4.5 2.7-.8 1.3Z'
const PHONE =
  'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <RevealItem>
      <h4>{title}</h4>
      {children}
    </RevealItem>
  )
}

export function Footer() {
  const bookingUrl = whatsappBookingUrl(whatsappNumber)
  return (
    <footer
      className="site-footer"
      style={{ '--footer-bg': `url(${salonInfo.footerBg})` } as CSSProperties}
    >
      <RevealGroup className="wrap footer-grid" gap={0.12}>
        <RevealItem>
          <Brand />
          <p className="footer-about">
            <strong>Monish Hair Solution</strong> — {salonInfo.about}
          </p>
          <a
            className="btn footer-cta"
            href={bookingUrl ?? '#booking'}
            {...(bookingUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            WhatsApp Booking ↗
          </a>
        </RevealItem>

        <Column title="Other Pages">
          <ul className="footer-list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Quick Links">
          <ul className="footer-list">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Contact">
          <ul className="footer-list with-icons">
            {salonInfo.phones.map((n) => (
              <li key={n.tel}>
                <Icon d={PHONE} />
                <a href={`tel:${n.tel}`}>{n.display}</a>
              </li>
            ))}
            <li>
              <Icon d={CLOCK} />
              <span>{salonInfo.hours}</span>
            </li>
            <li>
              <Icon d={PIN} />
              <span>{salonInfo.address}</span>
            </li>
          </ul>
          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.name}
                className={`footer-social brand-${s.name.toLowerCase()}`}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={SOCIAL_ICONS[s.name]} />
                </svg>
              </a>
            ))}
          </div>
        </Column>
      </RevealGroup>
      <div className="footer-bottom">
        <div className="wrap footer-bottom-row">
          <span>© {YEAR} Monish Hair Solution, Ayodhya. All rights reserved.</span>
          <span>
            Design &amp; Developed by{' '}
            <a href={credit.url} target="_blank" rel="noopener noreferrer">
              {credit.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
