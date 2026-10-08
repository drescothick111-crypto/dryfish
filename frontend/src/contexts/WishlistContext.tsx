import React, { createContext, useContext, useState, useEffect } from 'react'
import { Product } from '../types'
import { apiClient } from '../api/client'
import { toast } from 'react-toastify'

interface WishlistContextType {
  wishlist: Product[]
  isLoading: boolean
  addToWishlist: (productId: number) => Promise<void>
  removeFromWishlist: (productId: number) => Promise<void>
  isInWishlist: (productId: number) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchWishlist = async () => {
    try {
      const response = await apiClient.get('/wishlist')
      setWishlist(response.data.data)
    } catch (error) {
      console.error('Failed to fetch wishlist:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      fetchWishlist()
    } else {
      setIsLoading(false)
    }
  }, [])

  const addToWishlist = async (productId: number) => {
    try {
      await apiClient.post(`/wishlist/${productId}`)
      await fetchWishlist()
      toast.success('Added to wishlist!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add to wishlist')
      throw error
    }
  }

  const removeFromWishlist = async (productId: number) => {
    try {
      await apiClient.delete(`/wishlist/${productId}`)
      await fetchWishlist()
      toast.info('Removed from wishlist')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to remove from wishlist')
      throw error
    }
  }

  const isInWishlist = (productId: number) => {
    return wishlist.some(p => p.id === productId)
  }

  return (
    <WishlistContext.Provider value={{
      wishlist,
      isLoading,
      addToWishlist,
      removeFromWishlist,
      isInWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider')
  }
  return context
}
