export interface User {
  id: number
  name: string
  email: string | null
  phone: string | null
  avatarUrl?: string | null
  role: 'CUSTOMER' | 'ADMIN'
  status: 'ACTIVE' | 'INACTIVE'
  authProvider: 'GOOGLE' | 'PHONE' | 'EMAIL'
  createdAt: string
}

export interface Category {
  id: number
  name: string
  description: string
  imageUrl: string
  status: 'ACTIVE' | 'INACTIVE'
  productCount?: number
}

export interface Product {
  id: number
  productName: string
  slug: string
  description: string
  category: Category
  price: number
  discountPrice: number
  stockQuantity: number
  unit: string
  weight: number
  sku: string
  imageUrl: string
  images: ProductImage[]
  status: 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK'
  rating: number
  ratingCount: number
  createdAt: string
}

export interface ProductImage {
  id: number
  imageUrl: string
  isPrimary: boolean
  displayOrder: number
}

export interface CartItem {
  id: number
  product: Product
  quantity: number
  price: number
}

export interface Cart {
  id: number
  items: CartItem[]
  totalItems: number
  subtotal: number
}

export interface Address {
  id: number
  fullName: string
  phone: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  pincode: string
  landmark: string
  addressType: 'HOME' | 'WORK' | 'OTHER'
  isDefault: boolean
}

export interface OrderItem {
  id: number
  productName: string
  quantity: number
  price: number
  subtotal: number
  unit: string
}

export interface Order {
  id: number
  orderNumber: string
  subtotal: number
  discountAmount: number
  shippingAmount: number
  finalAmount: number
  paymentStatus: 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED'
  orderStatus: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'PACKED' | 'SHIPPED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED'
  shippingAddress: Address
  items: OrderItem[]
  createdAt: string
  deliveredAt: string
}

export interface Review {
  id: number
  user: User
  rating: number
  comment: string
  createdAt: string
}

export interface Coupon {
  id: number
  code: string
  discountType: 'PERCENTAGE' | 'FIXED'
  discountValue: number
  minimumOrderAmount: number
  maximumDiscount: number
  expiryDate: string
  status: 'ACTIVE' | 'INACTIVE' | 'EXPIRED'
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  errorCode: string
  timestamp: string
}

// ============ AUTH TYPES ============

export interface GoogleLoginRequest {
  idToken: string
}

export interface SendOtpRequest {
  phone: string
}

export interface VerifyOtpRequest {
  phone: string
  otp: string
  name?: string // Optional: for new users
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
  isNewUser?: boolean
}

export interface ProductFilters {
  category?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  inStock?: boolean
  sort?: 'priceAsc' | 'priceDesc' | 'popularity' | 'rating' | 'newest' | 'discount'
  page?: number
  size?: number
}
