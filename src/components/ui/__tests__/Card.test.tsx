import { render, screen } from '@testing-library/react'
import Card from '../Card'

describe('Card Component', () => {
  it('renders with default props', () => {
    render(<Card>Test content</Card>)
    const cardElement = screen.getByText('Test content').parentElement
    
    expect(cardElement).toBeInTheDocument()
    expect(cardElement).toHaveClass('rounded-lg')
    expect(cardElement).toHaveClass('shadow-lg')
    expect(cardElement).toHaveClass('bg-white')
    expect(cardElement).toHaveClass('hover:shadow-xl')
    expect(cardElement).toHaveClass('transition-shadow')
  })

  it('renders with different variants', () => {
    const { rerender } = render(<Card variant="default">Default</Card>)
    let cardElement = screen.getByText('Default').parentElement
    expect(cardElement).toHaveClass('bg-white')

    rerender(<Card variant="project">Project</Card>)
    cardElement = screen.getByText('Project').parentElement
    expect(cardElement).toHaveClass('bg-white')
    expect(cardElement).toHaveClass('overflow-hidden')

    rerender(<Card variant="post">Post</Card>)
    cardElement = screen.getByText('Post').parentElement
    expect(cardElement).toHaveClass('bg-white')
    expect(cardElement).toHaveClass('overflow-hidden')

    rerender(<Card variant="talk">Talk</Card>)
    cardElement = screen.getByText('Talk').parentElement
    expect(cardElement).toHaveClass('bg-gray-50')
    expect(cardElement).toHaveClass('overflow-hidden')
  })

  it('applies hover classes when hover is true', () => {
    render(<Card hover={true}>Hover card</Card>)
    const cardElement = screen.getByText('Hover card').parentElement
    
    expect(cardElement).toHaveClass('hover:shadow-xl')
    expect(cardElement).toHaveClass('transition-shadow')
  })

  it('does not apply hover classes when hover is false', () => {
    render(<Card hover={false}>No hover card</Card>)
    const cardElement = screen.getByText('No hover card').parentElement
    
    expect(cardElement).not.toHaveClass('hover:shadow-xl')
    expect(cardElement).not.toHaveClass('transition-shadow')
  })

  it('merges custom className with default classes', () => {
    render(<Card className="custom-class">Custom card</Card>)
    const cardElement = screen.getByText('Custom card').parentElement
    
    expect(cardElement).toHaveClass('rounded-lg')
    expect(cardElement).toHaveClass('shadow-lg')
    expect(cardElement).toHaveClass('bg-white')
    expect(cardElement).toHaveClass('hover:shadow-xl')
    expect(cardElement).toHaveClass('transition-shadow')
    expect(cardElement).toHaveClass('custom-class')
  })

  it('renders children correctly', () => {
    render(
      <Card>
        <div>Child element 1</div>
        <span>Child element 2</span>
      </Card>
    )
    
    expect(screen.getByText('Child element 1')).toBeInTheDocument()
    expect(screen.getByText('Child element 2')).toBeInTheDocument()
  })
})
