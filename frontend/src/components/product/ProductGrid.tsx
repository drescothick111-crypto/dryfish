import React from 'react'
import { Product } from '../../types'
import ProductCard from './ProductCard'
import LoadingSpinner from '../common/LoadingSpinner'

interface ProductGridProps {
  products: Product[]
  isLoading: boolean
  columns?: 2 | 3 | 4
}

const ProductGrid: React.FC<ProductGridProps> = ({ 
  products, 
  isLoading, 
  columns = 4 
}) => {
  if (isLoading) {
    return <LoadingSpinner />
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🐟</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Products Found</h3>
        <p className="text-gray-500">Try adjusting your filters or search terms</p>
      </div>
    )
  }

  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-4 md:gap-6`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGrid
