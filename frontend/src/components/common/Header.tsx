import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  LogOut,
  UserCircle,
  Package,
  Settings,
  ChevronDown,
  Waves,
  Sparkles
} from 'lucide-react'

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { user, isAuthenticated, logout } = useAuth()
  const { totalItems } = useCart()
  const { wishlist } = useWishlist()
  const navigate = useNavigate()
  const userMenuRef = useRef<HTMLDivElement>(null)

  // Close user menu when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  // Initials for avatar fallback
  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'U'

  return (
    <header className="fixed top-0 left-0 right-0 z-50 shadow-md">
      {/* Ocean Top Announcement Bar */}
      <div className="bg-gradient-to-r from-slate-950 via-primary-950 to-cyan-950 text-cyan-200 text-xs py-1.5 px-4 border-b border-cyan-900/40">
        <div className="container-custom flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <span className="flex items-center gap-1 text-cyan-400">
              <Waves className="w-3.5 h-3.5 animate-wave" /> Direct Coastal Sourcing
            </span>
            <span className="hidden sm:inline text-cyan-700">•</span>
            <span className="hidden sm:inline">100% Sun-Dried Hygienic Seafood</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1 text-amber-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Free Delivery Above ₹499
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-2xl bg-gradient-to-tr from-cyan-400 to-primary-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform overflow-hidden">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center overflow-hidden p-0.5">
                  <img src="/logo.png" alt="DryFish Store Logo" className="w-full h-full object-contain" />
                </div>
              </div>
              <div>
                <span className="text-xl md:text-2xl font-extrabold text-white tracking-tight block">
                  DryFish<span className="text-cyan-400">Store</span>
                </span>
                <span className="text-[10px] font-semibold text-cyan-300 uppercase tracking-widest hidden sm:block">
                  Coastal Catch Premium
                </span>
              </div>
            </Link>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search dried prawns, pomfret, Bombay duck..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2.5 pl-11 pr-4 bg-slate-950 border border-slate-700/80 rounded-2xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                />
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2.5 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition-all"
                title="Wishlist"
              >
                <Heart className="w-5 h-5 md:w-6 md:h-6" />
                {isAuthenticated && wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-rose-500/50">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2.5 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition-all"
                title="Cart"
              >
                <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-cyan-500 to-primary-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/50">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all"
                  >
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover border-2 border-cyan-400"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-primary-600 text-white flex items-center justify-center text-sm font-bold shadow-md">
                        {initials}
                      </div>
                    )}
                    <ChevronDown className="hidden md:block w-4 h-4 text-slate-400" />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-3 w-64 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-2 z-50 text-slate-200 animate-fade-in">
                      <div className="px-4 py-3 border-b border-slate-800 bg-slate-950/50">
                        <p className="font-bold text-white truncate">{user?.name}</p>
                        {user?.email && (
                          <p className="text-xs text-slate-400 truncate">{user.email}</p>
                        )}
                        {!user?.email && user?.phone && (
                          <p className="text-xs text-slate-400 truncate">+91 {user.phone}</p>
                        )}
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center space-x-3 px-4 py-2.5 text-sm hover:bg-slate-800 transition-colors"
                      >
                        <UserCircle className="w-4 h-4 text-cyan-400" />
                        <span>My Profile</span>
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center space-x-3 px-4 py-2.5 text-sm hover:bg-slate-800 transition-colors"
                      >
                        <Package className="w-4 h-4 text-cyan-400" />
                        <span>My Orders</span>
                      </Link>
                      {user?.role === 'ADMIN' && (
                        <Link
                          to="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center space-x-3 px-4 py-2.5 text-sm hover:bg-slate-800 text-cyan-300 transition-colors"
                        >
                          <Settings className="w-4 h-4 text-cyan-400" />
                          <span>Admin Dashboard</span>
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false)
                          logout()
                        }}
                        className="flex items-center space-x-3 w-full px-4 py-2.5 text-sm hover:bg-slate-800 transition-colors text-rose-400 border-t border-slate-800 mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="btn-primary text-xs md:text-sm px-5 py-2.5 font-bold shadow-md shadow-cyan-900/30"
                >
                  Login / Sign Up
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-3">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-10 pr-4 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-400 text-xs focus:outline-none focus:border-cyan-500"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-28 bg-slate-950/95 backdrop-blur-xl z-40 overflow-y-auto text-white p-4">
          <div className="space-y-3">
            {isAuthenticated ? (
              <>
                <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 flex items-center gap-3">
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-cyan-400"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 to-primary-600 text-white flex items-center justify-center text-lg font-bold">
                      {initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-white truncate">{user?.name}</p>
                    <p className="text-xs text-slate-400 truncate">
                      {user?.email || (user?.phone && `+91 ${user.phone}`)}
                    </p>
                  </div>
                </div>
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 hover:bg-slate-900 rounded-xl font-medium transition-colors"
                >
                  My Profile
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 hover:bg-slate-900 rounded-xl font-medium transition-colors"
                >
                  My Orders
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 hover:bg-slate-900 rounded-xl font-medium transition-colors"
                >
                  Wishlist
                </Link>
                {user?.role === 'ADMIN' && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-3 hover:bg-slate-900 rounded-xl font-medium text-cyan-400 transition-colors"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    logout()
                  }}
                  className="block w-full text-left px-4 py-3 hover:bg-slate-900 rounded-xl font-medium text-rose-400 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block btn-primary text-center py-3 font-bold"
              >
                Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Header


