import { render, screen } from '@testing-library/react'
import LinkButton from '../LinkButton'

describe('LinkButton Component', () => {
  it('renders with default props', () => {
    render(<LinkButton href="/test">Test Button</LinkButton>)
    const link = screen.getByText('Test Button')
    
    expect(link).toBeInTheDocument()
    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/test')
    expect(link).toHaveClass('inline-flex')
    expect(link).toHaveClass('items-center')
    expect(link).toHaveClass('font-medium')
    expect(link).toHaveClass('transition-colors')
    expect(link).toHaveClass('text-blue-600')
    expect(link).toHaveClass('hover:text-blue-700')
  })

  it('renders with primary variant', () => {
    render(<LinkButton href="/test" variant="primary">Primary Button</LinkButton>)
    const link = screen.getByText('Primary Button')
    
    expect(link).toHaveClass('px-6')
    expect(link).toHaveClass('py-3')
    expect(link).toHaveClass('border')
    expect(link).toHaveClass('border-transparent')
    expect(link).toHaveClass('text-base')
    expect(link).toHaveClass('rounded-md')
    expect(link).toHaveClass('text-white')
    expect(link).toHaveClass('bg-blue-600')
    expect(link).toHaveClass('hover:bg-blue-700')
  })

  it('renders with secondary variant', () => {
    render(<LinkButton href="/test" variant="secondary">Secondary Button</LinkButton>)
    const link = screen.getByText('Secondary Button')
    
    expect(link).toHaveClass('text-blue-600')
    expect(link).toHaveClass('hover:text-blue-700')
  })

  it('renders with arrow icon', () => {
    render(<LinkButton href="/test" icon="arrow">Button with Arrow</LinkButton>)
    const link = screen.getByText('Button with Arrow')
    const svg = link.querySelector('svg')
    
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveClass('ml-2')
    expect(svg).toHaveClass('w-4')
    expect(svg).toHaveClass('h-4')
  })

  it('renders without icon when icon is none', () => {
    render(<LinkButton href="/test" icon="none">Button without Icon</LinkButton>)
    const link = screen.getByText('Button without Icon')
    const svg = link.querySelector('svg')
    
    expect(svg).not.toBeInTheDocument()
  })

  it('merges custom className with default classes', () => {
    render(<LinkButton href="/test" className="custom-class">Custom Button</LinkButton>)
    const link = screen.getByText('Custom Button')
    
    expect(link).toHaveClass('inline-flex')
    expect(link).toHaveClass('items-center')
    expect(link).toHaveClass('font-medium')
    expect(link).toHaveClass('transition-colors')
    expect(link).toHaveClass('text-blue-600')
    expect(link).toHaveClass('hover:text-blue-700')
    expect(link).toHaveClass('custom-class')
  })

  it('renders children correctly', () => {
    render(
      <LinkButton href="/test">
        <span>Button with span</span>
      </LinkButton>
    )
    const link = screen.getByText('Button with span')
    
    expect(link).toBeInTheDocument()
    expect(link.innerHTML).toContain('<span>Button with span</span>')
  })

  it('has correct accessibility attributes', () => {
    render(<LinkButton href="/test">Accessible Button</LinkButton>)
    const link = screen.getByRole('link', { name: 'Accessible Button' })
    
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/test')
  })
})
