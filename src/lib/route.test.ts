import { describe, expect, it } from 'vitest'
import { routeFromHash } from './route'

describe('routeFromHash', () => {
  it('maps legal pages and falls back to home', () => {
    expect(routeFromHash('#/privacy')).toBe('privacy')
    expect(routeFromHash('#/terms')).toBe('terms')
    expect(routeFromHash('#about')).toBe('home')
    expect(routeFromHash('')).toBe('home')
  })
})
