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

describe('Navigation Component - Basic Tests', () => {
  it('renders without crashing', () => {
    render(<Navigation />)
    expect(screen.getByText('Jcardonamde')).toBeTruthy()
  })

  it('renders brand name as link', () => {
    render(<Navigation />)
    const brand = screen.getByText('Jcardonamde')
    expect(brand.tagName).toBe('A')
    expect(brand.getAttribute('href')).toBe('/')
  })

  it('renders navigation links', () => {
    render(<Navigation />)
    expect(screen.getByText('Home')).toBeTruthy()
    expect(screen.getByText('About')).toBeTruthy()
    expect(screen.getByText('Blog')).toBeTruthy()
  })

  it('renders mobile menu button', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    expect(mobileButton).toBeTruthy()
    expect(mobileButton.className).toContain('md:hidden')
  })

  it('opens mobile menu when button is clicked', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    
    // Initially mobile menu should not be visible
    expect(screen.queryByTestId('mobile-menu')).toBeFalsy()
    
    // Click the mobile menu button
    fireEvent.click(mobileButton)
    
    // Mobile menu should now be visible
    expect(screen.getByTestId('mobile-menu')).toBeTruthy()
  })

  it('closes mobile menu when close button is clicked', () => {
    render(<Navigation />)
    const mobileButton = screen.getByRole('button')
    
    // Open mobile menu
    fireEvent.click(mobileButton)
    expect(screen.getByTestId('mobile-menu')).toBeTruthy()
    
    // Close mobile menu
    const closeButton = screen.getByText('Close Menu')
    fireEvent.click(closeButton)
    
    // Mobile menu should be closed
    expect(screen.queryByTestId('mobile-menu')).toBeFalsy()
  })

  it('has correct link hrefs', () => {
    render(<Navigation />)
    const homeLink = screen.getByText('Home')
    const aboutLink = screen.getByText('About')
    const blogLink = screen.getByText('Blog')
    
    expect(homeLink.getAttribute('href')).toBe('/')
    expect(aboutLink.getAttribute('href')).toBe('/about')
    expect(blogLink.getAttribute('href')).toBe('/blog')
  })

  it('has proper semantic structure', () => {
    render(<Navigation />)
    
    // Check for header element
    const header = screen.getByRole('banner')
    expect(header.tagName).toBe('HEADER')
    
    // Check for navigation element
    const nav = screen.getByRole('navigation')
    expect(nav.tagName).toBe('NAV')
  })
})
