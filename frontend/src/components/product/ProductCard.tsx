import React from 'react'
import { Link } from 'react-router-dom'
import { Product } from '../../types'
import { Heart, ShoppingCart, Star, Waves } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useAuth } from '../../contexts/AuthContext'
import { toast } from 'react-toastify'

interface ProductCardProps {
  product: Product
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { isAuthenticated } = useAuth()

  const discount = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.info('Please login to add to wishlist')
      return
    }
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product.id)
    }
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.info('Please login to add to cart')
      return
    }
    if (product.stockQuantity === 0) {
      toast.error('Product is out of stock')
      return
    }
    addToCart(product.id, 1)
  }

  const isOutOfStock = product.stockQuantity === 0
  const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 5

  return (
    <Link to={`/products/${product.slug}`} className="block card group">
      <div className="relative aspect-square bg-slate-900 overflow-hidden">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.productName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-cyan-950 text-cyan-400">
            <Waves className="w-12 h-12 animate-wave mb-1" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">Coastal Catch</span>
          </div>
        )}
        
        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-lg shadow-md">
            {discount}% OFF
          </span>
        )}

        {/* Stock Status */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center">
            <span className="bg-rose-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg">Out of Stock</span>
          </div>
        )}
        {isLowStock && !isOutOfStock && (
          <span className="absolute top-3 right-12 bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow-md">
            Low Stock
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 bg-slate-900/80 hover:bg-slate-900 backdrop-blur-md rounded-full shadow-lg border border-slate-700/60 transition-all hover:scale-110"
        >
          <Heart
            className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}`}
          />
        </button>
      </div>

      <div className="p-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 mb-1">{product.category?.name || 'Coastal Sea'}</div>
        <h3 className="font-bold text-slate-900 mb-1 line-clamp-2 text-sm leading-snug group-hover:text-cyan-600 transition-colors">{product.productName}</h3>
        
        {/* Rating */}
        {product.rating > 0 && (
          <div className="flex items-center space-x-1 mb-2">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-slate-800">{product.rating.toFixed(1)}</span>
            <span className="text-xs text-slate-400">({product.ratingCount})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline space-x-2 mb-3">
          {product.discountPrice ? (
            <>
              <span className="text-base font-extrabold text-cyan-700">
                ₹{product.discountPrice.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400 line-through">
                ₹{product.price.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-base font-extrabold text-slate-900">
              ₹{product.price.toFixed(2)}
            </span>
          )}
          <span className="text-xs text-slate-500 font-medium">/{product.unit}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center space-x-2
            ${isOutOfStock 
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
              : 'btn-primary shadow-sm'
            }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
        </button>
      </div>
    </Link>
  )
}

export default ProductCard

