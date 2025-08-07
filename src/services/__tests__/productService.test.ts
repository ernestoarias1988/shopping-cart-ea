import { getAllProducts, getCategories } from '../productService'

// Mock fetch globally
global.fetch = jest.fn()

describe('ProductService', () => {
  beforeEach(() => {
    jest.resetAllMocks()
  })

  describe('getAllProducts', () => {
    it('should fetch and return products', async () => {
      const mockApiProducts = [
        {
          id: 1,
          title: 'Test Product',
          price: 29.99,
          description: 'Test description',
          category: 'electronics',
          image: 'test-image.jpg',
          rating: { rate: 4.5, count: 100 }
        }
      ]

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockApiProducts,
      })

      const products = await getAllProducts()

      expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products')
      expect(products).toHaveLength(1)
      expect(products[0]).toEqual(expect.objectContaining({
        id: 1,
        title: 'Test Product',
        price: 29.99,
        description: 'Test description',
        category: 'electronics',
        image: 'test-image.jpg',
        rating: { rate: 4.5, count: 100 },
        stock: expect.any(Number)
      }))
    })

    it('should handle fetch errors', async () => {
      ;(fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'))

      await expect(getAllProducts()).rejects.toThrow('Network error')
    })

    it('should handle non-ok responses', async () => {
      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
      })

      await expect(getAllProducts()).rejects.toThrow('Failed to fetch products')
    })
  })

  describe('getCategories', () => {
    it('should fetch and return categories', async () => {
      const mockCategories = ['electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing']

      ;(fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategories,
      })

      const categories = await getCategories()

      expect(fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products/categories')
      expect(categories).toEqual(mockCategories)
    })

    it('should handle fetch errors', async () => {
      ;(fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'))

      await expect(getCategories()).rejects.toThrow('Network error')
    })
  })
})
