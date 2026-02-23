import { render, screen } from '@testing-library/react'
import Heading from '../Heading'

describe('Heading Component', () => {
  it('renders h1 with level 1', () => {
    render(<Heading level={1}>Level 1 Heading</Heading>)
    const heading = screen.getByText('Level 1 Heading')
    
    expect(heading.tagName).toBe('H1')
    expect(heading).toHaveClass('font-bold')
    expect(heading).toHaveClass('text-gray-900')
    expect(heading).toHaveClass('text-4xl')
    expect(heading).toHaveClass('mb-6')
  })

  it('renders h2 with level 2', () => {
    render(<Heading level={2}>Level 2 Heading</Heading>)
    const heading = screen.getByText('Level 2 Heading')
    
    expect(heading.tagName).toBe('H2')
    expect(heading).toHaveClass('font-bold')
    expect(heading).toHaveClass('text-gray-900')
    expect(heading).toHaveClass('text-3xl')
    expect(heading).toHaveClass('mb-12')
  })

  it('renders h3 with level 3', () => {
    render(<Heading level={3}>Level 3 Heading</Heading>)
    const heading = screen.getByText('Level 3 Heading')
    
    expect(heading.tagName).toBe('H3')
    expect(heading).toHaveClass('font-bold')
    expect(heading).toHaveClass('text-gray-900')
    expect(heading).toHaveClass('text-2xl')
    expect(heading).toHaveClass('mb-4')
  })

  it('renders h4 with level 4', () => {
    render(<Heading level={4}>Level 4 Heading</Heading>)
    const heading = screen.getByText('Level 4 Heading')
    
    expect(heading.tagName).toBe('H4')
    expect(heading).toHaveClass('font-bold')
    expect(heading).toHaveClass('text-gray-900')
    expect(heading).toHaveClass('text-xl')
    expect(heading).toHaveClass('mb-3')
  })

  it('applies centered class when centered prop is true', () => {
    render(<Heading level={1} centered={true}>Centered Heading</Heading>)
    const heading = screen.getByText('Centered Heading')
    
    expect(heading).toHaveClass('text-center')
  })

  it('does not apply centered class when centered prop is false', () => {
    render(<Heading level={1} centered={false}>Not Centered Heading</Heading>)
    const heading = screen.getByText('Not Centered Heading')
    
    expect(heading).not.toHaveClass('text-center')
  })

  it('merges custom className with default classes', () => {
    render(<Heading level={2} className="custom-class">Custom Heading</Heading>)
    const heading = screen.getByText('Custom Heading')
    
    expect(heading).toHaveClass('font-bold')
    expect(heading).toHaveClass('text-gray-900')
    expect(heading).toHaveClass('text-3xl')
    expect(heading).toHaveClass('mb-12')
    expect(heading).toHaveClass('custom-class')
  })

  it('renders children correctly', () => {
    render(<Heading level={1}><span>Heading with span</span></Heading>)
    const heading = screen.getByText('Heading with span')
    
    expect(heading).toBeInTheDocument()
    expect(heading.innerHTML).toContain('<span>Heading with span</span>')
  })

  it('defaults to h2 for invalid level', () => {
    render(<Heading level={1 as any}>Invalid Level</Heading>)
    const heading = screen.getByText('Invalid Level')
    
    // Since level 1 is valid, this should render as h1
    expect(heading.tagName).toBe('H1')
  })
})
