import React, { createContext, useContext, useState, useEffect } from 'react'
import { Cart } from '../types'
import { apiClient } from '../api/client'
import { toast } from 'react-toastify'

interface CartContextType {
  cart: Cart | null
  isLoading: boolean
  addToCart: (productId: number, quantity: number) => Promise<void>
  updateQuantity: (itemId: number, quantity: number) => Promise<void>
  removeItem: (itemId: number) => Promise<void>
  clearCart: () => Promise<void>
  totalItems: number
  subtotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchCart = async () => {
    try {
      const response = await apiClient.get('/cart')
      setCart(response.data.data)
    } catch (error) {
      console.error('Failed to fetch cart:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      fetchCart()
    } else {
      setIsLoading(false)
    }
  }, [])

  const addToCart = async (productId: number, quantity: number) => {
    try {
      await apiClient.post('/cart/items', { productId, quantity })
      await fetchCart()
      toast.success('Added to cart!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add to cart')
      throw error
    }
  }

  const updateQuantity = async (itemId: number, quantity: number) => {
    try {
      await apiClient.put(`/cart/items/${itemId}`, { quantity })
      await fetchCart()
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update quantity')
      throw error
    }
  }

  const removeItem = async (itemId: number) => {
    try {
      await apiClient.delete(`/cart/items/${itemId}`)
      await fetchCart()
      toast.info('Item removed from cart')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to remove item')
      throw error
    }
  }

  const clearCart = async () => {
    try {
      await apiClient.delete('/cart')
      setCart(null)
      toast.info('Cart cleared')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to clear cart')
      throw error
    }
  }

  const totalItems = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0
  const subtotal = cart?.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0

  return (
    <CartContext.Provider value={{
      cart,
      isLoading,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      totalItems,
      subtotal
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
