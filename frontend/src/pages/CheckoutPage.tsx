import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useAuth } from '../contexts/AuthContext'
import { toast } from 'react-toastify'

const CheckoutPage: React.FC = () => {
  const { cart, subtotal } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isProcessing, setIsProcessing] = useState(false)

  if (!user) {
    navigate('/login')
    return null
  }

  if (!cart || cart.items.length === 0) {
    navigate('/cart')
    return null
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    try {
      // This will be integrated with payment in Phase 10-11
      toast.success('Order placed successfully! (Demo)')
      navigate('/order-success')
    } catch (error) {
      toast.error('Failed to place order')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="container-custom py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Items */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h3 className="font-semibold mb-4">Order Items</h3>
            <div className="space-y-3">
              {cart.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-3 border-b last:border-0">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    {item.product.imageUrl ? (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.productName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl">🐟</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.product.productName}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Address Section */}
          <div className="card p-6 mt-4">
            <h3 className="font-semibold mb-4">Shipping Address</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-gray-600">{user.phone}</p>
              <p className="text-sm text-gray-600 mt-2">
                Demo Address, 123 Main Street, City, State - 123456
              </p>
            </div>
            <button className="mt-3 text-primary-600 text-sm font-medium hover:text-primary-700">
              Change Address
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax</span>
                <span>₹0.00</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary-600">₹{subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className="btn-primary w-full mt-4 flex items-center justify-center"
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Place Order'
              )}
            </button>

            <div className="mt-4 text-center text-xs text-gray-500">
              <p>Secure checkout powered by Razorpay</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
