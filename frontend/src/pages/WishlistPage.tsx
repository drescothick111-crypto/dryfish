import React from 'react'
import { Link } from 'react-router-dom'
import { useWishlist } from '../contexts/WishlistContext'
import { useAuth } from '../contexts/AuthContext'
import ProductGrid from '../components/product/ProductGrid'
import { Heart } from 'lucide-react'

const WishlistPage: React.FC = () => {
  const { wishlist, isLoading } = useWishlist()
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="container-custom py-12">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">❤️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Please Login</h2>
          <p className="text-gray-500 mb-6">Login to view your wishlist</p>
          <Link to="/login" className="btn-primary inline-block">
            Login Now
          </Link>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="container-custom py-12">
        <div className="flex items-center justify-center h-64">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  if (wishlist.length === 0) {
    return (
      <div className="container-custom py-12">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">💔</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Wishlist is Empty</h2>
          <p className="text-gray-500 mb-6">Start adding your favorite products</p>
          <Link to="/products" className="btn-primary inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container-custom py-8">
      <div className="flex items-center gap-3 mb-6">
        <Heart className="w-6 h-6 text-red-500 fill-red-500" />
        <h1 className="text-2xl font-bold">My Wishlist</h1>
        <span className="text-sm text-gray-500">({wishlist.length} items)</span>
      </div>

      <ProductGrid products={wishlist} isLoading={false} columns={4} />
    </div>
  )
}

export default WishlistPage
