import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { productService } from '../services/product.service'
import { categoryService } from '../services/category.service'
import ProductGrid from '../components/product/ProductGrid'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { ArrowRight, ShieldCheck, Truck, RefreshCw, CreditCard, Waves, Sun, Anchor, Sparkles } from 'lucide-react'

const HomePage: React.FC = () => {
  const { data: featuredProducts, isLoading: featuredLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: productService.getFeaturedProducts,
  })

  const { data: bestSellers, isLoading: bestSellersLoading } = useQuery({
    queryKey: ['best-sellers'],
    queryFn: productService.getBestSellers,
  })

  const { data: newArrivals, isLoading: newArrivalsLoading } = useQuery({
    queryKey: ['new-arrivals'],
    queryFn: productService.getNewArrivals,
  })

  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: categoryService.getCategories,
  })

  return (
    <div>
      {/* Ocean Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-950 via-sea-gradient to-cyan-950 text-white py-24 md:py-32 overflow-hidden">
        {/* Background glow & animated wave vector */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-glow-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-700/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-700/50 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-6 shadow-lg shadow-cyan-950/50">
              <Waves className="w-4 h-4 animate-wave text-cyan-400" />
              Direct From Indian Coastal Waters
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
              Premium Quality Dry Fish, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-amber-300">
                Delivered Fresh To Your Door
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
              Experience authentic coastal flavor with 100% natural, sun-dried seafood. Hygienically processed and vacuum-sealed for maximum nutrition and aroma.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="btn-primary py-4 px-8 text-center text-base font-bold shadow-xl shadow-cyan-900/40 flex items-center justify-center gap-2">
                Shop Fresh Collection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/products" className="btn-secondary py-4 px-8 text-center text-base font-bold flex items-center justify-center gap-2">
                <Anchor className="w-5 h-5 text-cyan-400" />
                Explore Categories
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Floating Sea Graphic */}
        <div className="absolute right-10 bottom-10 opacity-15 hidden lg:block pointer-events-none">
          <Waves className="w-72 h-72 text-cyan-300 animate-float" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-600 font-bold text-xs uppercase tracking-wider mb-1">
                <Anchor className="w-4 h-4" /> Ocean Harvest
              </div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle">Discover our handpicked coastal seafood categories</p>
            </div>
            <Link to="/products" className="text-primary-600 font-bold flex items-center hover:text-primary-700 text-sm">
              View All Categories <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {categoriesLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {categories?.slice(0, 4).map((category) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.id}`}
                  className="group relative overflow-hidden rounded-2xl bg-slate-900 aspect-square shadow-sm hover:shadow-2xl hover:border-cyan-500/50 border border-slate-200/60 transition-all duration-300"
                >
                  {category.imageUrl ? (
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 opacity-85 group-hover:opacity-100 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-cyan-950 text-cyan-400">
                      <Waves className="w-16 h-16 animate-wave" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex items-end p-5">
                    <div>
                      <h3 className="text-white font-bold text-lg group-hover:text-cyan-300 transition-colors">{category.name}</h3>
                      <p className="text-cyan-200/80 text-xs font-semibold">{category.productCount || 0} items available</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" /> Top Selections
              </div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Our most popular sun-dried delicacies</p>
            </div>
            <Link to="/products" className="text-primary-600 font-bold flex items-center hover:text-primary-700 text-sm">
              View All Products <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <ProductGrid products={featuredProducts || []} isLoading={featuredLoading} columns={4} />
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-600 font-bold text-xs uppercase tracking-wider mb-1">
                <Sun className="w-4 h-4" /> Customer Favorites
              </div>
              <h2 className="section-title">Best Sellers</h2>
              <p className="section-subtitle">Highly rated by seafood lovers nationwide</p>
            </div>
            <Link to="/products" className="text-primary-600 font-bold flex items-center hover:text-primary-700 text-sm">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <ProductGrid products={bestSellers || []} isLoading={bestSellersLoading} columns={4} />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="section-title">New Catch Arrivals</h2>
              <p className="section-subtitle">Freshly cured & packed this week</p>
            </div>
            <Link to="/products" className="text-primary-600 font-bold flex items-center hover:text-primary-700 text-sm">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <ProductGrid products={newArrivals || []} isLoading={newArrivalsLoading} columns={4} />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Waves className="w-3.5 h-3.5" /> Coastal Quality Guarantee
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">Why Choose DryFishStore</h2>
            <p className="text-slate-400 text-base">We prioritize quality, hygiene, and authentic coastal taste in every package</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all text-center">
              <div className="w-14 h-14 bg-cyan-950 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-cyan-800/60">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">100% Organic & Clean</h3>
              <p className="text-xs text-slate-400 leading-relaxed">No added chemicals or artificial colorings. Pure natural sun drying.</p>
            </div>

            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all text-center">
              <div className="w-14 h-14 bg-amber-950 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-800/60">
                <Truck className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">Fast Doorstep Delivery</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Free express shipping on all orders over ₹499 across India.</p>
            </div>

            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all text-center">
              <div className="w-14 h-14 bg-emerald-950 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-800/60">
                <RefreshCw className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">Freshness Guarantee</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Vacuum sealed to keep dry fish fresh with aroma locked inside.</p>
            </div>

            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-all text-center">
              <div className="w-14 h-14 bg-sky-950 text-sky-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-sky-800/60">
                <CreditCard className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-white">100% Secure Checkout</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Encrypted payment gateways supporting UPI, Cards & Netbanking.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

