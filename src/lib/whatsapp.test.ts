import { describe, expect, it } from 'vitest'
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  isValidWhatsAppNumber,
  todayLocalISO,
} from './whatsapp'

const details = {
  name: ' Ravi ',
  phone: '98765 43210',
  service: 'Beard Grooming',
  date: '2026-12-20',
  time: '4:00 PM – 6:00 PM',
  notes: '',
}

describe('isValidWhatsAppNumber', () => {
  it('accepts 10–15 digits only', () => {
    expect(isValidWhatsAppNumber('919876543210')).toBe(true)
    expect(isValidWhatsAppNumber('91XXXXXXXXXX')).toBe(false)
    expect(isValidWhatsAppNumber('+919876543210')).toBe(false)
    expect(isValidWhatsAppNumber('12345')).toBe(false)
    expect(isValidWhatsAppNumber(undefined)).toBe(false)
    expect(isValidWhatsAppNumber('')).toBe(false)
  })
})

describe('buildBookingMessage', () => {
  it('trims input and defaults empty notes to None', () => {
    const msg = buildBookingMessage(details)
    expect(msg).toContain('Name: Ravi\n')
    expect(msg).toContain('Notes: None')
  })
})

describe('buildWhatsAppUrl', () => {
  it('encodes the message exactly once', () => {
    const url = buildWhatsAppUrl('919876543210', 'a&b=c\nd')
    expect(url).toBe('https://wa.me/919876543210?text=a%26b%3Dc%0Ad')
  })
  it('omits the query when there is no message', () => {
    expect(buildWhatsAppUrl('919876543210')).toBe('https://wa.me/919876543210')
  })
})

describe('todayLocalISO', () => {
  it('returns YYYY-MM-DD', () => {
    expect(todayLocalISO(new Date(2026, 11, 11, 23, 30))).toBe('2026-12-11')
  })
})
