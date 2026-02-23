import { render, screen, fireEvent } from '@testing-library/react'
import Navigation from '../Navigation'

// Mock MobileMenu component
jest.mock('@/components/ui/MobileMenu', () => {
  return function MockMobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    if (!isOpen) return null
    return (
      <div data-testid="mobile-menu">
        <button onClick={onClose}>Close Menu</button>
      </div>
    )
  }
})

describe('Navigation Component', () => {
  it('renders navigation header', () => {
    render(<Navigation />)
    const header = screen.getByRole('banner')
    expect(header).toBeInTheDocument()
    expect(header).toHaveClass('bg-white', 'shadow-sm', 'border-b', 'border-gray-200')
  })

  it('renders brand name', () => {
    render(<Navigation />)
    const brand = screen.getByText('Jcardonamde')
    expect(brand).toBeInTheDocument()
    expect(brand.tagName).toBe('A')
    expect(brand).toHaveAttribute('href', '/')
  })

  it('renders desktop navigation links', () => {
    render(<Navigation />)
    
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Blog')).toBeInTheDocument()
  })

  it('desktop navigation links have correct hrefs', () => {
    render(<Navigation />)
    
    const homeLink = screen.getByText('Home')
    const aboutLink = screen.getByText('About')
    const blogLink = screen.getByText('Blog')
    
    expect(homeLink).toHaveAttribute('href', '/')
    expect(aboutLink).toHaveAttribute('href', '/about')
    expect(blogLink).toHaveAttribute('href', '/blog')
  })

  it('desktop navigation links have correct styling', () => {
    render(<Navigation />)
    
    const homeLink = screen.getByText('Home')
    const aboutLink = screen.getByText('About')
    const blogLink = screen.getByText('Blog')
    
    expect(homeLink).toHaveClass('text-gray-900', 'hover:text-gray-700')
    expect(aboutLink).toHaveClass('text-gray-500', 'hover:text-gray-700')
    expect(blogLink).toHaveClass('text-gray-500', 'hover:text-gray-700')
  })

  it('renders mobile menu button', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    expect(mobileButton).toBeInTheDocument()
    expect(mobileButton).toHaveClass('md:hidden')
  })

  it('mobile menu button has correct accessibility attributes', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    
    expect(mobileButton).toHaveClass('p-2', 'rounded-md', 'text-gray-600', 'hover:text-gray-900', 'hover:bg-gray-100')
  })

  it('opens mobile menu when button is clicked', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    
    // Initially mobile menu should not be visible
    expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument()
    
    // Click the mobile menu button
    fireEvent.click(mobileButton)
    
    // Mobile menu should now be visible
    expect(screen.getByTestId('mobile-menu')).toBeInTheDocument()
  })

  it('closes mobile menu when close button is clicked', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    
    // Open mobile menu
    fireEvent.click(mobileButton)
    expect(screen.getByTestId('mobile-menu')).toBeInTheDocument()
    
    // Close mobile menu
    const closeButton = screen.getByText('Close Menu')
    fireEvent.click(closeButton)
    
    // Mobile menu should be closed
    expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument()
  })

  it('desktop navigation is hidden on mobile', () => {
    render(<Navigation />)
    const nav = screen.getByRole('navigation')
    expect(nav).toHaveClass('hidden', 'md:block')
  })

  it('mobile menu button is hidden on desktop', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    expect(mobileButton).toHaveClass('md:hidden')
  })

  it('has proper semantic structure', () => {
    render(<Navigation />)
    
    // Check for header element
    const header = screen.getByRole('banner')
    expect(header).toBeInTheDocument()
    
    // Check for navigation element
    const nav = screen.getByRole('navigation')
    expect(nav).toBeInTheDocument()
    
    // Check for main navigation links
    const homeLink = screen.getByRole('link', { name: 'Home' })
    const aboutLink = screen.getByRole('link', { name: 'About' })
    const blogLink = screen.getByRole('link', { name: 'Blog' })
    
    expect(homeLink).toBeInTheDocument()
    expect(aboutLink).toBeInTheDocument()
    expect(blogLink).toBeInTheDocument()
  })
})
