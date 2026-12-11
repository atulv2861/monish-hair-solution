export interface BookingDetails {
  name: string
  phone: string
  service: string
  date: string
  time: string
  notes: string
}

/** A WhatsApp number is country code + number, digits only, 10–15 long. */
export function isValidWhatsAppNumber(value: string | undefined): value is string {
  return /^\d{10,15}$/.test(value ?? '')
}

export function buildBookingMessage(d: BookingDetails): string {
  return [
    'Hello Monish Hair Solution! I would like to request an appointment.',
    '',
    `Name: ${d.name.trim()}`,
    `Mobile: ${d.phone.trim()}`,
    `Service: ${d.service}`,
    `Date: ${d.date}`,
    `Time: ${d.time}`,
    `Notes: ${d.notes.trim() || 'None'}`,
  ].join('\n')
}

/** Message is encoded exactly once, so user input can never break out of the query string. */
export function buildWhatsAppUrl(number: string, message?: string): string {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Today's date as YYYY-MM-DD in the user's local timezone (for <input type="date" min>). */
export function todayLocalISO(now: Date = new Date()): string {
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
  return local.toISOString().split('T')[0]
}

export const GENERIC_BOOKING_MESSAGE =
  'Hello Monish Hair Solution! I would like to book an appointment.'

/** wa.me link for "WhatsApp Booking" buttons, or null while no valid number is configured. */
export function whatsappBookingUrl(number: string | undefined): string | null {
  return isValidWhatsAppNumber(number) ? buildWhatsAppUrl(number, GENERIC_BOOKING_MESSAGE) : null
}
