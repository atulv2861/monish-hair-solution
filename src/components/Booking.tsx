import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { Reveal, RevealGroup, RevealItem } from '../animation/Reveal'
import { slideInLeft } from '../animation/presets'
import { bookingServices, timeSlots, whatsappNumber } from '../data/site'
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  isValidWhatsAppNumber,
  todayLocalISO,
  type BookingDetails,
} from '../lib/whatsapp'

type Status = { kind: 'error' | 'ok'; text: string } | null

export function Booking() {
  const [status, setStatus] = useState<Status>(null)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!isValidWhatsAppNumber(whatsappNumber)) {
      setStatus({
        kind: 'error',
        text: 'Online booking is not active yet. Please set VITE_WHATSAPP_NUMBER (see .env.example).',
      })
      return
    }
    const data = new FormData(e.currentTarget)
    const field = (k: keyof BookingDetails) => String(data.get(k) ?? '')
    const details: BookingDetails = {
      name: field('name'),
      phone: field('phone'),
      service: field('service'),
      date: field('date'),
      time: field('time'),
      notes: field('notes'),
    }
    window.open(
      buildWhatsAppUrl(whatsappNumber, buildBookingMessage(details)),
      '_blank',
      'noopener,noreferrer',
    )
    setStatus({ kind: 'ok', text: 'Opening WhatsApp with your request…' })
  }

  return (
    <section className="section booking" id="booking">
      <div className="wrap booking-layout">
        <Reveal variants={slideInLeft}>
          <div className="eyebrow">Your next great look</div>
          <h2>Book your appointment.</h2>
          <p>
            Choose your service and preferred time. Submit the form to send your appointment request
            directly to Monish Saloon on WhatsApp.
          </p>
          <p className="gold">Ayodhya, Uttar Pradesh</p>
        </Reveal>

        <RevealGroup className="form-wrap" gap={0.06}>
          <form className="form" onSubmit={onSubmit} aria-describedby="booking-status">
            <RevealItem className="field">
              <label htmlFor="customer">Your name</label>
              <input id="customer" name="name" required placeholder="Enter your name" />
            </RevealItem>
            <RevealItem className="field">
              <label htmlFor="phone">Mobile number</label>
              <input
                id="phone"
                name="phone"
                required
                inputMode="tel"
                pattern="[0-9+ ]{10,15}"
                placeholder="Your phone number"
              />
            </RevealItem>
            <RevealItem className="field">
              <label htmlFor="service">Select service</label>
              <select id="service" name="service" required defaultValue="">
                <option value="">Choose a service</option>
                {bookingServices.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </RevealItem>
            <RevealItem className="field">
              <label htmlFor="date">Preferred date</label>
              <input id="date" name="date" type="date" required min={todayLocalISO()} />
            </RevealItem>
            <RevealItem className="field full">
              <label htmlFor="time">Preferred time</label>
              <select id="time" name="time" required defaultValue="">
                <option value="">Choose a time</option>
                {timeSlots.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </RevealItem>
            <RevealItem className="field full">
              <label htmlFor="notes">Anything we should know? (optional)</label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="Tell us your preferred style or requirements"
              />
            </RevealItem>
            <RevealItem className="full">
              <motion.button
                className="btn submit"
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Send booking request on WhatsApp ↗
              </motion.button>
            </RevealItem>
            <div id="booking-status" className="full" role="status" aria-live="polite">
              <AnimatePresence mode="wait">
                {status && (
                  <motion.p
                    key={status.text}
                    className={`status ${status.kind}`}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {status.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <small className="full note">
              Your request is not confirmed until the salon replies.
            </small>
          </form>
        </RevealGroup>
      </div>
    </section>
  )
}
