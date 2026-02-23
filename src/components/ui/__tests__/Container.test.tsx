import { render, screen } from '@testing-library/react'
import Container from '../Container'

describe('Container Component', () => {
  it('renders with default props', () => {
    render(<Container>Test content</Container>)
    const containerElement = screen.getByText('Test content').parentElement
    
    expect(containerElement).toBeInTheDocument()
    expect(containerElement).toHaveClass('max-w-7xl')
    expect(containerElement).toHaveClass('mx-auto')
    expect(containerElement).toHaveClass('px-4')
    expect(containerElement).toHaveClass('sm:px-6')
    expect(containerElement).toHaveClass('lg:px-8')
  })

  it('renders with different sizes', () => {
    const { rerender } = render(<Container size="sm">Small container</Container>)
    let containerElement = screen.getByText('Small container').parentElement
    expect(containerElement).toHaveClass('max-w-4xl')

    rerender(<Container size="md">Medium container</Container>)
    containerElement = screen.getByText('Medium container').parentElement
    expect(containerElement).toHaveClass('max-w-6xl')

    rerender(<Container size="lg">Large container</Container>)
    containerElement = screen.getByText('Large container').parentElement
    expect(containerElement).toHaveClass('max-w-7xl')
  })

  it('merges custom className with default classes', () => {
    render(<Container className="custom-class">Custom container</Container>)
    const containerElement = screen.getByText('Custom container').parentElement
    
    expect(containerElement).toHaveClass('max-w-7xl')
    expect(containerElement).toHaveClass('mx-auto')
    expect(containerElement).toHaveClass('px-4')
    expect(containerElement).toHaveClass('sm:px-6')
    expect(containerElement).toHaveClass('lg:px-8')
    expect(containerElement).toHaveClass('custom-class')
  })

  it('renders children correctly', () => {
    render(
      <Container>
        <div>Child element 1</div>
        <span>Child element 2</span>
      </Container>
    )
    
    expect(screen.getByText('Child element 1')).toBeInTheDocument()
    expect(screen.getByText('Child element 2')).toBeInTheDocument()
  })

  it('maintains responsive padding classes', () => {
    render(<Container>Responsive container</Container>)
    const containerElement = screen.getByText('Responsive container').parentElement
    
    expect(containerElement).toHaveClass('px-4')
    expect(containerElement).toHaveClass('sm:px-6')
    expect(containerElement).toHaveClass('lg:px-8')
  })
})
