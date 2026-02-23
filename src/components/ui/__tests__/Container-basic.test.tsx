import { render, screen } from '@testing-library/react'
import Container from '../Container'

describe('Container Component - Basic Tests', () => {
  it('renders without crashing', () => {
    render(<Container>Test content</Container>)
    expect(screen.getByText('Test content')).toBeTruthy()
  })

  it('renders as div element', () => {
    render(<Container>Test content</Container>)
    const textElement = screen.getByText('Test content')
    expect(textElement.parentElement?.tagName).toBe('DIV')
  })

  it('has default max-width class', () => {
    render(<Container>Test content</Container>)
    const textElement = screen.getByText('Test content')
    const containerElement = textElement.parentElement
    expect(containerElement?.className).toContain('max-w-7xl')
  })

  it('has responsive padding classes', () => {
    render(<Container>Test content</Container>)
    const textElement = screen.getByText('Test content')
    const containerElement = textElement.parentElement
    expect(containerElement?.className).toContain('px-4')
    expect(containerElement?.className).toContain('sm:px-6')
    expect(containerElement?.className).toContain('lg:px-8')
  })

  it('applies size variant correctly', () => {
    render(<Container size="sm">Small container</Container>)
    const textElement = screen.getByText('Small container')
    const containerElement = textElement.parentElement
    expect(containerElement?.className).toContain('max-w-4xl')
  })

  it('applies custom className', () => {
    render(<Container className="custom-test">Custom container</Container>)
    const textElement = screen.getByText('Custom container')
    const containerElement = textElement.parentElement
    expect(containerElement?.className).toContain('custom-test')
  })

  it('renders multiple children', () => {
    render(
      <Container>
        <div>Child 1</div>
        <span>Child 2</span>
      </Container>
    )
    expect(screen.getByText('Child 1')).toBeTruthy()
    expect(screen.getByText('Child 2')).toBeTruthy()
  })
})
