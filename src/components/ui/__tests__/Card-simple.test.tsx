import { render, screen } from '@testing-library/react'
import Card from '../Card'

describe('Card Component - Simple Tests', () => {
  it('renders without crashing', () => {
    render(<Card>Test content</Card>)
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('has correct element structure', () => {
    render(<Card>Test content</Card>)
    const cardElement = screen.getByText('Test content').parentElement
    expect(cardElement).toBeInTheDocument()
    expect(cardElement?.tagName).toBe('DIV')
  })

  it('applies variant classes correctly', () => {
    render(<Card variant="project">Project card</Card>)
    const cardElement = screen.getByText('Project card').parentElement
    expect(cardElement?.className).toContain('overflow-hidden')
  })

  it('applies custom className', () => {
    render(<Card className="custom-test">Custom card</Card>)
    const cardElement = screen.getByText('Custom card').parentElement
    expect(cardElement?.className).toContain('custom-test')
  })
})
