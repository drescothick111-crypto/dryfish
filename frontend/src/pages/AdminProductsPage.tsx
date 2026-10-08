import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import {
  LogOut,
  Package,
  Plus,
  Trash2,
  Minus,
  Boxes,
  AlertTriangle,
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { adminProductService, AdminProductPayload } from '../services/admin.service'
import { categoryService } from '../services/category.service'
import { Product } from '../types'
import LoadingSpinner from '../components/common/LoadingSpinner'

const emptyForm = {
  productName: '',
  description: '',
  categoryId: '',
  price: '',
  discountPrice: '',
  stockQuantity: '0',
  unit: 'kg',
  sku: '',
  imageUrl: '',
  status: 'ACTIVE' as const,
}

const AdminProductsPage: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [form, setForm] = useState(emptyForm)
  const [stockDrafts, setStockDrafts] = useState<Record<number, string>>({})
  const [pendingStockIds, setPendingStockIds] = useState<Set<number>>(new Set())

  const { data: products, isLoading } = useQuery({
    queryKey: ['admin-products'],
    queryFn: adminProductService.getProducts,
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: categoryService.getCategories,
  })

  const createMutation = useMutation({
    mutationFn: (payload: AdminProductPayload) => adminProductService.createProduct(payload),
    onSuccess: () => {
      toast.success('Product added')
      setForm(emptyForm)
      queryClient.invalidateQueries({ queryKey: ['admin-products'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to add product')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminProductService.deleteProduct(id),
    onSuccess: () => {
      toast.info('Product removed')
      queryClient.invalidateQueries({ queryKey: ['admin-products'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to remove product')
    },
  })

  const stockMutation = useMutation({
    mutationFn: ({ id, body }: { id: number; body: { stockQuantity?: number; adjustment?: number } }) => {
      setPendingStockIds((prev) => new Set(prev).add(id))
      return adminProductService.updateStock(id, body)
    },
    onSuccess: (_data, variables) => {
      const id = variables.id
      toast.success('Stock updated')
      // Clear the draft so the input reflects the fresh server value
      setStockDrafts((prev) => { const next = { ...prev }; delete next[id]; return next })
      setPendingStockIds((prev) => { const next = new Set(prev); next.delete(id); return next })
      queryClient.invalidateQueries({ queryKey: ['admin-products'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
    onError: (error: any, variables) => {
      setPendingStockIds((prev) => { const next = new Set(prev); next.delete(variables.id); return next })
      toast.error(error.response?.data?.message || 'Failed to update stock')
    },
  })

  const stats = useMemo(() => {
    const list = products || []
    return {
      total: list.length,
      outOfStock: list.filter((p) => p.stockQuantity === 0).length,
      lowStock: list.filter((p) => p.stockQuantity > 0 && p.stockQuantity <= 5).length,
    }
  }, [products])

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.categoryId) {
      toast.error('Select a category')
      return
    }
    createMutation.mutate({
      productName: form.productName.trim(),
      description: form.description.trim() || undefined,
      categoryId: Number(form.categoryId),
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      stockQuantity: Number(form.stockQuantity),
      unit: form.unit || 'kg',
      sku: form.sku.trim() || undefined,
      imageUrl: form.imageUrl.trim() || undefined,
      status: form.status,
    })
  }

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const getDraftStock = (product: Product) =>
    stockDrafts[product.id] ?? String(product.stockQuantity)

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">DryFishStore</p>
            <h1 className="text-lg font-semibold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-300 hidden sm:block">{user?.email}</span>
            <Link to="/" className="text-sm text-slate-300 hover:text-white">
              View store
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm hover:text-red-300">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <Package className="w-8 h-8 text-primary-600" />
            <div>
              <p className="text-sm text-gray-500">Products</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <Boxes className="w-8 h-8 text-amber-500" />
            <div>
              <p className="text-sm text-gray-500">Low stock</p>
              <p className="text-2xl font-bold">{stats.lowStock}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <div>
              <p className="text-sm text-gray-500">Out of stock</p>
              <p className="text-2xl font-bold">{stats.outOfStock}</p>
            </div>
          </div>
        </div>

        <section className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add product
          </h2>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              className="input-field"
              placeholder="Product name"
              value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })}
              required
            />
            <select
              className="input-field"
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              required
            >
              <option value="">Select category</option>
              {categories?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <input
              className="input-field"
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
            <input
              className="input-field"
              type="number"
              min="0"
              step="0.01"
              placeholder="Discount price (optional)"
              value={form.discountPrice}
              onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
            />
            <input
              className="input-field"
              type="number"
              min="0"
              placeholder="Opening stock"
              value={form.stockQuantity}
              onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
              required
            />
            <input
              className="input-field"
              placeholder="Unit (kg, pack)"
              value={form.unit}
              onChange={(e) => setForm({ ...form, unit: e.target.value })}
            />
            <input
              className="input-field"
              placeholder="SKU (optional)"
              value={form.sku}
              onChange={(e) => setForm({ ...form, sku: e.target.value })}
            />
            <input
              className="input-field md:col-span-2"
              placeholder="Image URL (optional)"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            />
            <textarea
              className="input-field md:col-span-2 lg:col-span-3"
              placeholder="Description"
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
            <div className="md:col-span-2 lg:col-span-3">
              <button type="submit" disabled={createMutation.isPending} className="btn-primary">
                {createMutation.isPending ? 'Adding...' : 'Add product'}
              </button>
            </div>
          </form>
        </section>

        <section className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold">Stock maintenance</h2>
            <p className="text-sm text-gray-500">Adjust quantities or remove products from the catalog</p>
          </div>
          {isLoading ? (
            <div className="p-8">
              <LoadingSpinner />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-left">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">SKU</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(products || []).map((product) => (
                    <tr key={product.id} className="border-t">
                      <td className="px-4 py-3">
                        <div className="font-medium">{product.productName}</div>
                        <div className="text-gray-500">{product.category?.name}</div>
                      </td>
                      <td className="px-4 py-3">{product.sku || '—'}</td>
                      <td className="px-4 py-3">₹{Number(product.price).toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            className="p-1 rounded border hover:bg-gray-50"
                            onClick={() => stockMutation.mutate({ id: product.id, body: { adjustment: -1 } })}
                            disabled={product.stockQuantity <= 0 || pendingStockIds.has(product.id)}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <input
                            className="w-20 px-2 py-1 border rounded text-center"
                            type="number"
                            min="0"
                            value={getDraftStock(product)}
                            onChange={(e) =>
                              setStockDrafts((prev) => ({ ...prev, [product.id]: e.target.value }))
                            }
                          />
                          <button
                            className="p-1 rounded border hover:bg-gray-50"
                            onClick={() => stockMutation.mutate({ id: product.id, body: { adjustment: 1 } })}
                            disabled={pendingStockIds.has(product.id)}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <button
                            className="text-primary-600 font-medium disabled:opacity-40"
                            disabled={pendingStockIds.has(product.id)}
                            onClick={() =>
                              stockMutation.mutate({
                                id: product.id,
                                body: { stockQuantity: Number(getDraftStock(product)) },
                              })
                            }
                          >
                            {pendingStockIds.has(product.id) ? 'Saving…' : 'Save'}
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`badge ${
                            product.status === 'ACTIVE'
                              ? 'badge-success'
                              : product.status === 'OUT_OF_STOCK'
                              ? 'badge-warning'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {product.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          className="inline-flex items-center gap-1 text-red-600 hover:text-red-700"
                          onClick={() => {
                            if (window.confirm(`Remove ${product.productName}?`)) {
                              deleteMutation.mutate(product.id)
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products?.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                        No products yet. Add the first item above.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default AdminProductsPage
