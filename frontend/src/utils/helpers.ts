export const formatCurrency = (amount: number): string => {
  return `₹${amount.toFixed(2)}`
}

export const calculateDiscount = (price: number, discountPrice?: number): number => {
  if (!discountPrice || discountPrice >= price) return 0
  return Math.round(((price - discountPrice) / price) * 100)
}
