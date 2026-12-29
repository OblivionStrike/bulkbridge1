import { addDays } from '../lib/format'
import type { Order, OrderStatus } from '../types'

const DEMO_SUPPLIER = 'Sample Distributor (demo)'

type Row = [productId: string, daysAgo: number, qty: number, previous: number | null, price: number, fee: number, status: OrderStatus]

// Newest first. Every record here is invented for demonstration.
const history: Row[] = [
  ['aashirvaad-10kg', 6, 10, 478, 460, 60, 'dispatched'],
  ['closeup-150g', 8, 24, 92, 87, 20, 'confirmed'],
  ['aashirvaad-5kg', 14, 40, 248, 236, 50, 'delivered'],
  ['parle-g-100g', 21, 40, 9, 8.4, 0, 'delivered'],
  ['tide-1kg', 34, 25, 128, 120, 30, 'delivered'],
  ['fortune-sunflower-1l', 43, 30, 148, 139, 40, 'delivered'],
  ['red-label-500g', 52, 12, 268, 252, 25, 'cancelled'],
  ['maggi-70g', 61, 30, 13, 12.2, 0, 'delivered'],
  ['aashirvaad-10kg', 70, 20, 478, 456, 60, 'delivered'],
  ['tata-tea-500g', 88, 12, null, 238, 25, 'delivered'],
  ['surf-excel-1kg', 96, 18, 232, 218, 30, 'delivered'],
  ['fortune-mustard-1l', 109, 24, 172, 160, 40, 'delivered'],
  ['tata-salt-1kg', 124, 50, 26.5, 24.5, 20, 'delivered'],
  ['colgate-strong-200g', 133, 24, 118, 110.5, 20, 'delivered'],
  ['red-label-500g', 151, 12, 268, 252, 25, 'delivered'],
]

export function createSampleOrders(now = new Date()): Order[] {
  const active: Order[] = [
    ['GO-203', 'tata-salt-1kg', 20, 26.5, 20, 1],
    ['GO-202', 'maggi-70g', 30, 13, 0, 4],
    ['GO-201', 'parle-g-100g', 40, 9, 0, 2],
  ].map(([groupId, productId, qty, previous, fee, closes], i) => ({
    id: `BB-${1018 - i}`,
    productId: productId as string,
    groupId: groupId as string,
    qty: qty as number,
    unitPrice: null,
    previousPrice: previous as number,
    deliveryFee: fee as number,
    status: 'open',
    createdAt: addDays(now, -(i + 1)).toISOString(),
    expectedAt: addDays(now, (closes as number) + 4).toISOString(),
    supplier: null,
  }))

  const past = history.map(([productId, daysAgo, qty, previousPrice, unitPrice, deliveryFee, status], i): Order => ({
    id: `BB-${1015 - i}`,
    productId,
    groupId: null,
    qty,
    unitPrice,
    previousPrice,
    deliveryFee,
    status,
    createdAt: addDays(now, -daysAgo).toISOString(),
    expectedAt: addDays(now, status === 'dispatched' ? 1 : status === 'confirmed' ? 3 : -daysAgo + 7).toISOString(),
    supplier: status === 'cancelled' ? null : DEMO_SUPPLIER,
    cancelReason: status === 'cancelled' ? 'The group did not reach its target quantity before closing, so no order was placed and nothing was charged.' : undefined,
  }))

  return [...active, ...past]
}
