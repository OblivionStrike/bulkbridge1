import { findGroup } from '../data/groupOrders'
import type { GroupOrder, Order, OrderStatus } from '../types'
import { addDays } from './format'

export const STEPS: { status: OrderStatus; label: string }[] = [
  { status: 'open', label: 'Order Created' },
  { status: 'filled', label: 'Group Order Filled' },
  { status: 'confirmed', label: 'Supplier Confirmed' },
  { status: 'dispatched', label: 'Dispatched' },
  { status: 'delivered', label: 'Delivered' },
]

export const priceAt = (group: GroupOrder, qty: number) =>
  group.slabs.reduce((price, slab) => (qty >= slab.minQty ? slab.price : price), group.slabs[0].price)

export interface GroupView {
  group: GroupOrder
  myOrder: Order | undefined
  combined: number
  remaining: number
  stores: number
  pct: number
  filled: boolean
  price: number
  closesAt: Date
}

/** Current state of a group: the other shops' sample quantity plus this shop's own order. */
export function viewGroup(group: GroupOrder, orders: Order[]): GroupView {
  const myOrder = orders.find((o) => o.groupId === group.id && o.status !== 'cancelled')
  const movedOn = myOrder !== undefined && myOrder.status !== 'open'
  const combined = movedOn ? group.targetQty : Math.min(group.targetQty, group.othersQty + (myOrder?.qty ?? 0))
  return {
    group,
    myOrder,
    combined,
    remaining: group.targetQty - combined,
    stores: group.otherStores + (myOrder ? 1 : 0),
    pct: Math.round((combined / group.targetQty) * 100),
    filled: combined >= group.targetQty,
    price: priceAt(group, combined),
    closesAt: addDays(new Date(), group.closesInDays),
  }
}

export function orderUnitPrice(order: Order, orders: Order[]): number {
  if (order.unitPrice !== null) return order.unitPrice
  const group = findGroup(order.groupId)
  return group ? viewGroup(group, orders).price : 0
}

export const orderTotal = (order: Order, orders: Order[]) =>
  orderUnitPrice(order, orders) * order.qty + order.deliveryFee

/** Only a supplier-confirmed order has a final price. */
export const isPriceFinal = (order: Order) => ['confirmed', 'dispatched', 'delivered'].includes(order.status)

/**
 * Savings = (previous price − group price) × quantity.
 * Null unless the order was delivered and both prices are known.
 */
export function orderSavings(order: Order): number | null {
  if (order.status !== 'delivered' || order.previousPrice === null || order.unitPrice === null) return null
  return (order.previousPrice - order.unitPrice) * order.qty
}

export function summarise(orders: Order[]) {
  const delivered = orders.filter((o) => o.status === 'delivered')
  const comparable = delivered.filter((o) => orderSavings(o) !== null)
  const savings = comparable.reduce((sum, o) => sum + orderSavings(o)!, 0)
  return {
    activeGroups: orders.filter((o) => o.status === 'open' || o.status === 'filled').length,
    pendingDeliveries: orders.filter((o) => o.status === 'confirmed' || o.status === 'dispatched').length,
    completed: delivered.length,
    comparable: comparable.length,
    savings,
    averageSavings: comparable.length ? savings / comparable.length : 0,
    purchaseValue: delivered.reduce((sum, o) => sum + (o.unitPrice ?? 0) * o.qty, 0),
  }
}
