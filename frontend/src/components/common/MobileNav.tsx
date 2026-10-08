import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, ShoppingCart, Heart, User, Search } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'

const MobileNav: React.FC = () => {
  const location = useLocation()
  const { totalItems } = useCart()
  const { isAuthenticated } = useAuth()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around py-2">
        <Link to="/" className={`flex flex-col items-center p-2 ${isActive('/') ? 'text-primary-600' : 'text-gray-500'}`}>
          <Home className="w-5 h-5" />
          <span className="text-xs mt-0.5">Home</span>
        </Link>

        <Link to="/products" className={`flex flex-col items-center p-2 ${isActive('/products') ? 'text-primary-600' : 'text-gray-500'}`}>
          <Search className="w-5 h-5" />
          <span className="text-xs mt-0.5">Search</span>
        </Link>

        <Link to="/cart" className={`flex flex-col items-center p-2 relative ${isActive('/cart') ? 'text-primary-600' : 'text-gray-500'}`}>
          <ShoppingCart className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute -top-0.5 right-0 bg-primary-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
          <span className="text-xs mt-0.5">Cart</span>
        </Link>

        <Link to="/wishlist" className={`flex flex-col items-center p-2 ${isActive('/wishlist') ? 'text-primary-600' : 'text-gray-500'}`}>
          <Heart className="w-5 h-5" />
          <span className="text-xs mt-0.5">Wishlist</span>
        </Link>

        <Link to={isAuthenticated ? '/profile' : '/login'} className={`flex flex-col items-center p-2 ${isActive('/profile') || isActive('/login') ? 'text-primary-600' : 'text-gray-500'}`}>
          <User className="w-5 h-5" />
          <span className="text-xs mt-0.5">{isAuthenticated ? 'Profile' : 'Login'}</span>
        </Link>
      </div>
    </nav>
  )
}

export default MobileNav
