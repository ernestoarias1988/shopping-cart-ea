import { renderHook, act } from '@testing-library/react'
import { CartProvider, useCart } from '../CartContext'
import { Product } from '@/types'

// Mock Math.random to have consistent maxStock in tests
const originalMathRandom = Math.random
beforeAll(() => {
  Math.random = jest.fn(() => 0.5) // This will make maxStock = Math.floor(0.5 * 50) + 10 = 35
})

afterAll(() => {
  Math.random = originalMathRandom
})

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock as unknown as Storage

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 29.99,
  description: 'Test description',
  category: 'electronics',
  image: 'test-image.jpg',
  rating: { rate: 4.5, count: 100 },
  stock: 10
}

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

describe('CartContext', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockReturnValue(null)
    localStorageMock.setItem.mockClear()
  })

  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    expect(result.current.items).toEqual([])
    expect(result.current.getTotalItems()).toBe(0)
    expect(result.current.getTotalPrice()).toBe(0)
  })

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addToCart(mockProduct, 2)
    })
    
    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0]).toEqual(expect.objectContaining({
      id: 1,
      title: 'Test Product',
      price: 29.99,
      image: 'test-image.jpg',
      quantity: 2,
      maxStock: expect.any(Number)
    }))
    expect(result.current.getTotalItems()).toBe(2)
    expect(result.current.getTotalPrice()).toBe(59.98)
  })

  it('should update quantity when adding existing item', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addToCart(mockProduct, 1)
    })

    const initialQuantity = result.current.items[0].quantity

    act(() => {
      result.current.addToCart(mockProduct, 2)
    })
    
    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].quantity).toBe(initialQuantity + 2)
  })

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addToCart(mockProduct, 2)
      result.current.removeFromCart(1)
    })
    
    expect(result.current.items).toHaveLength(0)
    expect(result.current.getTotalItems()).toBe(0)
  })

  it('should update item quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addToCart(mockProduct, 2)
      result.current.updateQuantity(1, 5)
    })
    
    expect(result.current.items[0].quantity).toBe(5)
    expect(result.current.getTotalItems()).toBe(5)
  })

  it('should clear cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addToCart(mockProduct, 2)
      result.current.clearCart()
    })
    
    expect(result.current.items).toHaveLength(0)
    expect(result.current.getTotalItems()).toBe(0)
  })

  it('should calculate total price correctly', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    const product2: Product = {
      ...mockProduct,
      id: 2,
      price: 19.99
    }
    
    act(() => {
      result.current.addToCart(mockProduct, 2) // 29.99 * 2 = 59.98
      result.current.addToCart(product2, 1)    // 19.99 * 1 = 19.99
    })
    
    expect(result.current.getTotalPrice()).toBe(79.97)
  })

  it('should respect maxStock limits', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    act(() => {
      result.current.addToCart(mockProduct, 100) // Try to add more than maxStock
    })
    
    // Should not exceed maxStock - with our mock, maxStock should be 35
    const addedItem = result.current.items[0]
    expect(addedItem.quantity).toBeLessThanOrEqual(addedItem.maxStock)
    expect(addedItem.quantity).toBe(35) // Should be capped at maxStock (35 with our mock)
    expect(addedItem.maxStock).toBe(35) // Verify maxStock is what we expect
  })
})
