import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { findGroup } from '../data/groupOrders'
import { getProduct } from '../data/products'
import { createSampleOrders } from '../data/sampleOrders'
import { addDays } from '../lib/format'
import { priceAt, STEPS, viewGroup } from '../lib/purchasing'
import { load, save } from '../lib/storage'
import type { Order } from '../types'

const ORDERS_KEY = 'bulkbridge.orders.v1'
const WATCH_KEY = 'bulkbridge.watchlist.v1'

interface Orders {
  orders: Order[]
  /** Joins a group, or changes the quantity if this shop already joined. Returns the order id. */
  joinGroup: (groupId: string, qty: number) => string
  cancelOrder: (orderId: string) => void
  /** Demo control: moves an order to the next step of its timeline. */
  advanceOrder: (orderId: string) => void
  watchlist: string[]
  toggleWatch: (productId: string) => void
  resetDemo: () => void
}

const OrdersContext = createContext<Orders | null>(null)

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => load<Order[]>(ORDERS_KEY) ?? createSampleOrders())
  const [watchlist, setWatchlist] = useState<string[]>(() => load<string[]>(WATCH_KEY) ?? [])

  useEffect(() => save(ORDERS_KEY, orders), [orders])
  useEffect(() => save(WATCH_KEY, watchlist), [watchlist])

  const patch = (id: string, change: Partial<Order>) =>
    setOrders((all) => all.map((o) => (o.id === id ? { ...o, ...change } : o)))

  const value: Orders = {
    orders,
    joinGroup(groupId, qty) {
      const group = findGroup(groupId)
      if (!group) throw new Error(`Unknown group: ${groupId}`)
      const existing = viewGroup(group, orders).myOrder
      const fills = group.othersQty + qty >= group.targetQty
      const outcome: Partial<Order> = fills
        ? { qty, status: 'filled', unitPrice: priceAt(group, group.targetQty) }
        : { qty }
      if (existing) {
        patch(existing.id, outcome)
        return existing.id
      }
      const nextNumber = Math.max(1000, ...orders.map((o) => Number(o.id.slice(3)))) + 1
      const order: Order = {
        id: `BB-${nextNumber}`,
        productId: group.productId,
        groupId,
        qty,
        unitPrice: null,
        previousPrice: getProduct(group.productId).regularPrice,
        deliveryFee: group.deliveryFee,
        status: 'open',
        createdAt: new Date().toISOString(),
        expectedAt: addDays(new Date(), group.closesInDays + 4).toISOString(),
        supplier: null,
        ...outcome,
      }
      setOrders([order, ...orders])
      return order.id
    },
    cancelOrder: (id) =>
      patch(id, { status: 'cancelled', cancelReason: 'You left this group before it closed. Nothing was charged.' }),
    advanceOrder(id) {
      const order = orders.find((o) => o.id === id)
      const next = STEPS[STEPS.findIndex((s) => s.status === order?.status) + 1]
      if (!order || order.status === 'cancelled' || !next) return
      const group = findGroup(order.groupId)
      patch(id, {
        status: next.status,
        unitPrice: order.unitPrice ?? (group ? priceAt(group, group.targetQty) : null),
        supplier: next.status === 'filled' ? null : 'Sample Distributor (demo)',
        ...(next.status === 'delivered' && { expectedAt: new Date().toISOString() }),
      })
    },
    watchlist,
    toggleWatch: (id) =>
      setWatchlist((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])),
    resetDemo() {
      setOrders(createSampleOrders())
      setWatchlist([])
    },
  }
  return <OrdersContext value={value}>{children}</OrdersContext>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider')
  return ctx
}
