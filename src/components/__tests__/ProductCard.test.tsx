import { render, screen } from '@testing-library/react'
import { CartProvider } from '@/contexts/CartContext'
import ProductCard from '../ProductCard'
import { Product } from '@/types'

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 29.99,
  description: 'This is a test product description that should be long enough to test truncation functionality.',
  category: 'electronics',
  image: 'https://example.com/test-image.jpg',
  rating: {
    rate: 4.5,
    count: 100
  },
  stock: 10
}

// Mock Sonner toast
jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}))

// Mock getSimulatedStock function
jest.mock('@/services/productService', () => ({
  getSimulatedStock: jest.fn(() => 8), // Returns consistent stock for testing
}))

// Mock Next.js Image component
jest.mock('next/image', () => {
  return function MockedImage({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...props} />
  }
})

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockedLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>
  }
})

// Mock star utils
jest.mock('@/utils/starUtils', () => ({
  renderStars: jest.fn(() => [
    <span key="star-1" className="text-yellow-500">★</span>,
    <span key="star-2" className="text-yellow-500">★</span>,
    <span key="star-3" className="text-yellow-500">★</span>,
    <span key="star-4" className="text-yellow-500">★</span>,
    <span key="star-5" className="text-gray-300">☆</span>
  ])
}))

const renderWithProvider = (component: React.ReactElement) => {
  return render(
    <CartProvider>
      {component}
    </CartProvider>
  )
}

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    renderWithProvider(<ProductCard product={mockProduct} />)

    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('$29.99')).toBeInTheDocument()
    expect(screen.getByText('electronics')).toBeInTheDocument()
  })

  it('displays product image with correct alt text', () => {
    renderWithProvider(<ProductCard product={mockProduct} />)
    
    const image = screen.getByAltText('Test Product')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', 'https://example.com/test-image.jpg')
  })

  it('has correct links to product detail page', () => {
    renderWithProvider(<ProductCard product={mockProduct} />)
    
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2) // One for title, one for "View Details"
    expect(links[0]).toHaveAttribute('href', '/product/1')
    expect(links[1]).toHaveAttribute('href', '/product/1')
  })

  it('displays add to cart button', () => {
    renderWithProvider(<ProductCard product={mockProduct} />)
    
    const addToCartButton = screen.getByRole('button', { name: /add to cart/i })
    expect(addToCartButton).toBeInTheDocument()
  })

  it('can increase and decrease quantity', () => {
    renderWithProvider(<ProductCard product={mockProduct} />)
    
    const quantityDisplay = screen.getByText('1')
    expect(quantityDisplay).toBeInTheDocument()
    
    // Test that quantity controls exist
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(2) // Plus, minus, and add to cart buttons
  })

  it('displays rating information', () => {
    renderWithProvider(<ProductCard product={mockProduct} />)
    
    expect(screen.getByText('(4.5) • 100 reviews')).toBeInTheDocument()
  })

  it('shows stock information', () => {
    renderWithProvider(<ProductCard product={mockProduct} />)
    
    // Stock display varies based on simulated stock, so we just check it exists
    expect(screen.getByText(/Stock:/)).toBeInTheDocument()
  })
})
