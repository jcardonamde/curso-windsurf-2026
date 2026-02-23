import { render, screen } from '@testing-library/react'
import Heading from '../Heading'

describe('Heading Component - Basic Tests', () => {
  it('renders h1 with level 1', () => {
    render(<Heading level={1}>Level 1 Heading</Heading>)
    const heading = screen.getByText('Level 1 Heading')
    expect(heading.tagName).toBe('H1')
    expect(heading.className).toContain('text-4xl')
  })

  it('renders h2 with level 2', () => {
    render(<Heading level={2}>Level 2 Heading</Heading>)
    const heading = screen.getByText('Level 2 Heading')
    expect(heading.tagName).toBe('H2')
    expect(heading.className).toContain('text-3xl')
  })

  it('renders h3 with level 3', () => {
    render(<Heading level={3}>Level 3 Heading</Heading>)
    const heading = screen.getByText('Level 3 Heading')
    expect(heading.tagName).toBe('H3')
    expect(heading.className).toContain('text-2xl')
  })

  it('renders h4 with level 4', () => {
    render(<Heading level={4}>Level 4 Heading</Heading>)
    const heading = screen.getByText('Level 4 Heading')
    expect(heading.tagName).toBe('H4')
    expect(heading.className).toContain('text-xl')
  })

  it('applies centered class when centered prop is true', () => {
    render(<Heading level={1} centered={true}>Centered Heading</Heading>)
    const heading = screen.getByText('Centered Heading')
    expect(heading.className).toContain('text-center')
  })

  it('does not apply centered class when centered prop is false', () => {
    render(<Heading level={1} centered={false}>Not Centered Heading</Heading>)
    const heading = screen.getByText('Not Centered Heading')
    expect(heading.className).not.toContain('text-center')
  })

  it('applies custom className', () => {
    render(<Heading level={2} className="custom-test">Custom Heading</Heading>)
    const heading = screen.getByText('Custom Heading')
    expect(heading.className).toContain('custom-test')
  })

  it('has basic styling classes', () => {
    render(<Heading level={1}>Basic Heading</Heading>)
    const heading = screen.getByText('Basic Heading')
    expect(heading.className).toContain('font-bold')
    expect(heading.className).toContain('text-gray-900')
  })
})
