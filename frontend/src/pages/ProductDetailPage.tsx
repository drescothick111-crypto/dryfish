import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { productService } from '../services/product.service'
import { useCart } from '../contexts/CartContext'
import { useWishlist } from '../contexts/WishlistContext'
import { useAuth } from '../contexts/AuthContext'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ProductGrid from '../components/product/ProductGrid'
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  Minus, 
  Plus,
  Truck,
  Shield,
  RefreshCw,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { toast } from 'react-toastify'

const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { isAuthenticated } = useAuth()

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => productService.getProductBySlug(slug!),
    enabled: !!slug,
  })

  const { data: relatedProducts } = useQuery({
    queryKey: ['related-products', product?.id],
    queryFn: () => productService.getRelatedProducts(product!.id),
    enabled: !!product?.id,
  })

  if (isLoading) {
    return (
      <div className="container-custom py-12">
        <LoadingSpinner />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container-custom py-12 text-center">
        <div className="text-6xl mb-4">🐟</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
        <p className="text-gray-500 mb-6">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/products" className="btn-primary inline-block">
          Browse Products
        </Link>
      </div>
    )
  }

  const discount = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0

  const isOutOfStock = product.stockQuantity === 0
  const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 5

  const handleWishlist = () => {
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

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.info('Please login to add to cart')
      return
    }
    if (isOutOfStock) {
      toast.error('Product is out of stock')
      return
    }
    addToCart(product.id, quantity)
  }

  const images = product.images?.length > 0 
    ? product.images.map(img => img.imageUrl)
    : [product.imageUrl || '']

  return (
    <div className="container-custom py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-primary-600">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-primary-600">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.productName}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-xl overflow-hidden">
            {images[currentImageIndex] ? (
              <img
                src={images[currentImageIndex]}
                alt={product.productName}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">
                🐟
              </div>
            )}

            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white font-bold px-3 py-1 rounded-lg text-sm">
                {discount}% OFF
              </span>
            )}

            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold text-lg">
                  Out of Stock
                </span>
              </div>
            )}

            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImageIndex(prev => prev === 0 ? images.length - 1 : prev - 1)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full hover:bg-white shadow-md"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentImageIndex(prev => prev === images.length - 1 ? 0 : prev + 1)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full hover:bg-white shadow-md"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                    idx === currentImageIndex ? 'border-primary-600' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt={`${product.productName} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <div className="text-sm text-gray-500 mb-1">{product.category?.name}</div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{product.productName}</h1>
            <div className="flex items-center gap-3 mt-2">
              {product.rating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{product.rating.toFixed(1)}</span>
                  <span className="text-gray-500">({product.ratingCount} reviews)</span>
                </div>
              )}
              <span className="text-gray-300">|</span>
              <span className="text-sm text-gray-500">SKU: {product.sku}</span>
            </div>
          </div>

          {/* Price */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3">
              {product.discountPrice ? (
                <>
                  <span className="text-3xl font-bold text-primary-600">
                    ₹{product.discountPrice.toFixed(2)}
                  </span>
                  <span className="text-lg text-gray-400 line-through">
                    ₹{product.price.toFixed(2)}
                  </span>
                  <span className="bg-red-500 text-white text-sm font-bold px-2 py-0.5 rounded">
                    {discount}% OFF
                  </span>
                </>
              ) : (
                <span className="text-3xl font-bold text-gray-900">
                  ₹{product.price.toFixed(2)}
                </span>
              )}
              <span className="text-sm text-gray-500">/{product.unit}</span>
            </div>

            {/* Stock Status */}
            <div className="mt-2">
              {isOutOfStock ? (
                <span className="text-red-500 font-medium">Out of Stock</span>
              ) : isLowStock ? (
                <span className="text-yellow-600 font-medium">Only {product.stockQuantity} left in stock</span>
              ) : (
                <span className="text-green-600 font-medium">In Stock</span>
              )}
            </div>
          </div>

          {/* Quantity Selector */}
          {!isOutOfStock && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 rounded-lg border border-gray-300 hover:border-primary-500 hover:bg-primary-50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                  className="p-2 rounded-lg border border-gray-300 hover:border-primary-500 hover:bg-primary-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <span className="text-sm text-gray-500 ml-2">Max {product.stockQuantity}</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`btn-primary flex-1 min-w-[140px] flex items-center justify-center gap-2 ${
                isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button
              onClick={handleWishlist}
              className={`p-3 rounded-lg border-2 transition-colors ${
                isInWishlist(product.id)
                  ? 'border-red-500 bg-red-50 text-red-500'
                  : 'border-gray-300 hover:border-red-500 hover:bg-red-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-red-500' : ''}`} />
            </button>
          </div>

          {/* Product Details */}
          <div className="mt-8 border-t pt-6">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-600 text-sm whitespace-pre-line">{product.description}</p>
          </div>

          {/* Features */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Truck className="w-5 h-5 mx-auto text-primary-600 mb-1" />
              <p className="text-xs text-gray-600">Free Shipping</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Shield className="w-5 h-5 mx-auto text-primary-600 mb-1" />
              <p className="text-xs text-gray-600">Premium Quality</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <RefreshCw className="w-5 h-5 mx-auto text-primary-600 mb-1" />
              <p className="text-xs text-gray-600">Easy Returns</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-12 pt-8 border-t">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <ProductGrid products={relatedProducts} isLoading={false} columns={4} />
        </div>
      )}
    </div>
  )
}

export default ProductDetailPage
