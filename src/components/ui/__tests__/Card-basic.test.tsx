import { render, screen } from '@testing-library/react'
import Card from '../Card'

describe('Card Component - Basic Tests', () => {
  it('renders without crashing', () => {
    render(<Card>Test content</Card>)
    expect(screen.getByText('Test content')).toBeTruthy()
  })

  it('renders as div element', () => {
    render(<Card>Test content</Card>)
    const textElement = screen.getByText('Test content')
    expect(textElement.parentElement?.tagName).toBe('DIV')
  })

  it('has basic styling classes', () => {
    render(<Card>Test content</Card>)
    const textElement = screen.getByText('Test content')
    const cardElement = textElement.parentElement
    expect(cardElement?.className).toContain('rounded-lg')
    expect(cardElement?.className).toContain('shadow-lg')
  })

  it('applies variant styling', () => {
    render(<Card variant="project">Project card</Card>)
    const textElement = screen.getByText('Project card')
    const cardElement = textElement.parentElement
    expect(cardElement?.className).toContain('overflow-hidden')
  })

  it('applies custom className', () => {
    render(<Card className="custom-test">Custom card</Card>)
    const textElement = screen.getByText('Custom card')
    const cardElement = textElement.parentElement
    expect(cardElement?.className).toContain('custom-test')
  })

  it('disables hover when hover prop is false', () => {
    render(<Card hover={false}>No hover card</Card>)
    const textElement = screen.getByText('No hover card')
    const cardElement = textElement.parentElement
    expect(cardElement?.className).not.toContain('hover:shadow-xl')
  })

  it('renders multiple children', () => {
    render(
      <Card>
        <div>Child 1</div>
        <span>Child 2</span>
      </Card>
    )
    expect(screen.getByText('Child 1')).toBeTruthy()
    expect(screen.getByText('Child 2')).toBeTruthy()
  })
})
