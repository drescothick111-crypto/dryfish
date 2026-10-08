import { apiClient } from '../api/client'
import { Product, ProductFilters } from '../types'

export const productService = {
  getProducts: async (filters?: ProductFilters) => {
    const params = new URLSearchParams()
    if (filters) {
      (Object.keys(filters) as (keyof ProductFilters)[]).forEach((key) => {
        const value = filters[key]
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value))
        }
      })
    }
    const response = await apiClient.get(`/products?${params.toString()}`)
    return response.data.data
  },

  getProductBySlug: async (slug: string): Promise<Product> => {
    const response = await apiClient.get(`/products/slug/${slug}`)
    return response.data.data
  },

  getRelatedProducts: async (productId: number): Promise<Product[]> => {
    const response = await apiClient.get(`/products/${productId}/related`)
    return response.data.data
  },

  getFeaturedProducts: async (): Promise<Product[]> => {
    const response = await apiClient.get('/products/featured')
    return response.data.data
  },

  getBestSellers: async (): Promise<Product[]> => {
    const response = await apiClient.get('/products/best-sellers')
    return response.data.data
  },

  getNewArrivals: async (): Promise<Product[]> => {
    const response = await apiClient.get('/products/new-arrivals')
    return response.data.data
  },

  searchProducts: async (query: string): Promise<Product[]> => {
    const response = await apiClient.get(`/products/search?q=${encodeURIComponent(query)}`)
    return response.data.data
  }
}
