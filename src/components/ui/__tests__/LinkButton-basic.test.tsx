import { render, screen } from '@testing-library/react'
import LinkButton from '../LinkButton'

describe('LinkButton Component - Basic Tests', () => {
  it('renders without crashing', () => {
    render(<LinkButton href="/test">Test Button</LinkButton>)
    expect(screen.getByText('Test Button')).toBeTruthy()
  })

  it('renders as link element', () => {
    render(<LinkButton href="/test">Test Button</LinkButton>)
    const link = screen.getByText('Test Button')
    expect(link.tagName).toBe('A')
    expect(link.getAttribute('href')).toBe('/test')
  })

  it('has default styling classes', () => {
    render(<LinkButton href="/test">Test Button</LinkButton>)
    const link = screen.getByText('Test Button')
    expect(link.className).toContain('inline-flex')
    expect(link.className).toContain('items-center')
    expect(link.className).toContain('font-medium')
  })

  it('applies primary variant styling', () => {
    render(<LinkButton href="/test" variant="primary">Primary Button</LinkButton>)
    const link = screen.getByText('Primary Button')
    expect(link.className).toContain('bg-blue-600')
    expect(link.className).toContain('text-white')
  })

  it('applies secondary variant styling', () => {
    render(<LinkButton href="/test" variant="secondary">Secondary Button</LinkButton>)
    const link = screen.getByText('Secondary Button')
    expect(link.className).toContain('text-blue-600')
  })

  it('renders arrow icon when icon is arrow', () => {
    render(<LinkButton href="/test" icon="arrow">Button with Arrow</LinkButton>)
    const link = screen.getByText('Button with Arrow')
    const svg = link.querySelector('svg')
    expect(svg).toBeTruthy()
  })

  it('does not render icon when icon is none', () => {
    render(<LinkButton href="/test" icon="none">Button without Icon</LinkButton>)
    const link = screen.getByText('Button without Icon')
    const svg = link.querySelector('svg')
    expect(svg).toBeFalsy()
  })

  it('applies custom className', () => {
    render(<LinkButton href="/test" className="custom-test">Custom Button</LinkButton>)
    const link = screen.getByText('Custom Button')
    expect(link.className).toContain('custom-test')
  })

  it('has correct accessibility role', () => {
    render(<LinkButton href="/test">Accessible Button</LinkButton>)
    const link = screen.getByRole('link', { name: 'Accessible Button' })
    expect(link).toBeTruthy()
  })
})
