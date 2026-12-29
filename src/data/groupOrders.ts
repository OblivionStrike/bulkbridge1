import type { GroupOrder, PriceSlab } from '../types'

const slabs = (target: number, start: number, half: number, full: number): PriceSlab[] => [
  { minQty: 0, price: start },
  { minQty: target / 2, price: half },
  { minQty: target, price: full },
]

// Sample group orders. No supplier has confirmed any of these prices.
export const groupOrders: GroupOrder[] = [
  { id: 'GO-201', productId: 'parle-g-100g', targetQty: 500, othersQty: 385, otherStores: 8, slabs: slabs(500, 8.8, 8.6, 8.4), minQty: 10, step: 10, deliveryFee: 0, closesInDays: 2 },
  { id: 'GO-202', productId: 'maggi-70g', targetQty: 300, othersQty: 165, otherStores: 5, slabs: slabs(300, 12.8, 12.5, 12.2), minQty: 10, step: 10, deliveryFee: 0, closesInDays: 4 },
  { id: 'GO-203', productId: 'tata-salt-1kg', targetQty: 200, othersQty: 160, otherStores: 7, slabs: slabs(200, 26, 25.2, 24.5), minQty: 5, step: 5, deliveryFee: 20, closesInDays: 1 },
  { id: 'GO-204', productId: 'parle-g-200g', targetQty: 500, othersQty: 350, otherStores: 9, slabs: slabs(500, 18.6, 18.2, 17.8), minQty: 10, step: 10, deliveryFee: 0, closesInDays: 5 },
  { id: 'GO-205', productId: 'fortune-sunflower-1l', targetQty: 120, othersQty: 78, otherStores: 5, slabs: slabs(120, 146, 142.5, 139), minQty: 6, step: 6, deliveryFee: 40, closesInDays: 3 },
  { id: 'GO-206', productId: 'aashirvaad-5kg', targetQty: 80, othersQty: 56, otherStores: 7, slabs: slabs(80, 246, 241, 236), minQty: 4, step: 2, deliveryFee: 50, closesInDays: 3 },
  { id: 'GO-207', productId: 'tide-1kg', targetQty: 80, othersQty: 70, otherStores: 6, slabs: slabs(80, 126, 123, 120), minQty: 5, step: 5, deliveryFee: 30, closesInDays: 2 },
  { id: 'GO-208', productId: 'surf-excel-1kg', targetQty: 60, othersQty: 33, otherStores: 4, slabs: slabs(60, 229, 223, 218), minQty: 3, step: 3, deliveryFee: 30, closesInDays: 6 },
  { id: 'GO-209', productId: 'tata-tea-500g', targetQty: 72, othersQty: 54, otherStores: 6, slabs: slabs(72, 250, 244, 238), minQty: 3, step: 3, deliveryFee: 25, closesInDays: 4 },
  { id: 'GO-210', productId: 'red-label-500g', targetQty: 60, othersQty: 24, otherStores: 3, slabs: slabs(60, 264, 258, 252), minQty: 3, step: 3, deliveryFee: 25, closesInDays: 7 },
  { id: 'GO-211', productId: 'colgate-strong-200g', targetQty: 144, othersQty: 90, otherStores: 6, slabs: slabs(144, 116, 113, 110.5), minQty: 6, step: 6, deliveryFee: 20, closesInDays: 5 },
  { id: 'GO-212', productId: 'amul-butter-100g', targetQty: 100, othersQty: 40, otherStores: 4, slabs: slabs(100, 57, 56, 55), minQty: 10, step: 5, deliveryFee: 45, closesInDays: 2 },
  { id: 'GO-213', productId: 'nescafe-50g', targetQty: 96, othersQty: 48, otherStores: 4, slabs: slabs(96, 158, 154, 150), minQty: 6, step: 6, deliveryFee: 20, closesInDays: 6 },
]

export const findGroup = (id: string | undefined | null) => groupOrders.find((g) => g.id === id)
export const findGroupForProduct = (productId: string) => groupOrders.find((g) => g.productId === productId)
