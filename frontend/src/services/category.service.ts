import { apiClient } from '../api/client'
import { Category } from '../types'

export const categoryService = {
  getCategories: async (): Promise<Category[]> => {
    const response = await apiClient.get('/categories')
    return response.data.data
  },

  getCategoryBySlug: async (slug: string): Promise<Category> => {
    const response = await apiClient.get(`/categories/slug/${slug}`)
    return response.data.data
  },

  getCategoryProducts: async (categoryId: number, page?: number, size?: number) => {
    const response = await apiClient.get(`/categories/${categoryId}/products`, {
      params: { page, size }
    })
    return response.data.data
  }
}
