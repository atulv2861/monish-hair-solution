import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders every section of the page', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Look sharp\./)
    for (const name of [/hair solution studio/, /Grooming, perfected/, /Style in every detail/]) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { name: /Book your appointment/ })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Book/i }).length).toBeGreaterThan(0)
  })

  it('toggles the mobile menu with correct aria state', async () => {
    render(<App />)
    const btn = screen.getByRole('button', { name: /open menu/i })
    expect(btn).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(btn)
    expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  it('opens WhatsApp with the booking details when the form is submitted', async () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    render(<App />)
    await userEvent.type(screen.getByLabelText(/your name/i), 'Ravi')
    await userEvent.type(screen.getByLabelText(/mobile number/i), '9876543210')
    await userEvent.selectOptions(screen.getByLabelText(/select service/i), 'Hair Colour')
    await userEvent.type(screen.getByLabelText(/preferred date/i), '2099-01-01')
    await userEvent.selectOptions(screen.getByLabelText(/preferred time/i), '10:00 AM – 12:00 PM')
    await userEvent.click(screen.getByRole('button', { name: /send booking request/i }))
    expect(await screen.findByRole('status')).toHaveTextContent(/Opening WhatsApp/)
    expect(open).toHaveBeenCalledTimes(1)
    const [url, target] = open.mock.calls[0]
    expect(String(url)).toMatch(/^https:\/\/wa\.me\/919336569912\?text=/)
    expect(String(url)).toContain(encodeURIComponent('Name: Ravi'))
    expect(target).toBe('_blank')
  })

  it('shows the privacy policy and terms pages from the hash route', () => {
    window.location.hash = '#/privacy'
    const { unmount } = render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Privacy Policy')
    unmount()
    window.location.hash = '#/terms'
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Terms of Use')
    window.location.hash = ''
  })
})
