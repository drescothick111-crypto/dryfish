import { apiClient } from '../api/client'
import { Product } from '../types'

export interface AdminProductPayload {
  productName: string
  description?: string
  categoryId: number
  price: number
  discountPrice?: number | null
  stockQuantity: number
  unit?: string
  weight?: number | null
  sku?: string
  imageUrl?: string
  status?: 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK'
}

export const adminProductService = {
  getProducts: async (): Promise<Product[]> => {
    const response = await apiClient.get('/admin/products')
    return response.data.data
  },

  createProduct: async (payload: AdminProductPayload): Promise<Product> => {
    const response = await apiClient.post('/admin/products', payload)
    return response.data.data
  },

  updateProduct: async (id: number, payload: AdminProductPayload): Promise<Product> => {
    const response = await apiClient.put(`/admin/products/${id}`, payload)
    return response.data.data
  },

  deleteProduct: async (id: number): Promise<void> => {
    await apiClient.delete(`/admin/products/${id}`)
  },

  updateStock: async (id: number, body: { stockQuantity?: number; adjustment?: number }): Promise<Product> => {
    const response = await apiClient.patch(`/admin/products/${id}/stock`, body)
    return response.data.data
  },
}
