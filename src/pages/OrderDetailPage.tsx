import { Check, CircleX } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { BackLink } from '../components/BackLink'
import { StatusBadge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { JoinGroupModal } from '../components/JoinGroupModal'
import { ProductLine } from '../components/ProductImage'
import { useOrders } from '../context/OrdersContext'
import { findGroup } from '../data/groupOrders'
import { getProduct } from '../data/products'
import { formatDate, number, rupees, unitPrice } from '../lib/format'
import { isPriceFinal, orderSavings, orderTotal, orderUnitPrice, STEPS } from '../lib/purchasing'

export function OrderDetailPage() {
  const { id } = useParams()
  const { orders, cancelOrder, advanceOrder } = useOrders()
  const [editing, setEditing] = useState(false)
  const [confirmingCancel, setConfirmingCancel] = useState(false)
  const order = orders.find((o) => o.id === id)
  if (!order) return <EmptyState title="Order not found"><ButtonLink to="/orders" className="mt-3">My Orders</ButtonLink></EmptyState>

  const product = getProduct(order.productId)
  const group = findGroup(order.groupId)
  const step = STEPS.findIndex((s) => s.status === order.status)
  const next = order.status === 'cancelled' ? undefined : STEPS[step + 1]
  const price = orderUnitPrice(order, orders)
  const final = isPriceFinal(order)
  const savings = orderSavings(order)
  const row = 'flex justify-between gap-4'

  return (
    <>
      <BackLink to="/orders">My Orders</BackLink>
      <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-[28px] font-bold">Order {order.id}</h1><StatusBadge status={order.status} />
        <p className="w-full text-slate">Placed {formatDate(order.createdAt)}</p>
      </div>

      {order.status === 'cancelled' ? (
        <div className="card mb-5 flex gap-3 p-5"><CircleX className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden /><div><h2 className="text-lg font-semibold">This order was cancelled</h2><p className="mt-1 text-slate">{order.cancelReason}</p></div></div>
      ) : (
        <section className="card mb-5 p-5 sm:p-6" aria-label="Order progress">
          <ol className="flex flex-col md:flex-row">
            {STEPS.map((s, i) => {
              const done = i <= step
              return (
                <li key={s.status} aria-current={i === step ? 'step' : undefined} className="relative flex flex-1 gap-3 pb-6 last:pb-0 md:flex-col md:items-center md:pb-0 md:text-center">
                  {i > 0 && <span aria-hidden className={`absolute hidden h-0.5 md:right-1/2 md:top-[13px] md:block md:w-full ${done ? 'bg-teal' : 'bg-line'}`} />}
                  {i < STEPS.length - 1 && <span aria-hidden className={`absolute bottom-0 left-[13px] top-0 w-0.5 md:hidden ${i < step ? 'bg-teal' : 'bg-line'}`} />}
                  <span className={`relative z-1 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ring-4 ring-white ${done ? 'bg-teal text-white' : 'border border-line bg-white text-slate'}`}>{done ? <Check className="size-4" aria-hidden /> : i + 1}</span>
                  <span className={`pt-1 text-[13px] md:pt-0 ${done ? 'font-semibold text-navy' : 'text-slate'}`}>{s.label}<span className="sr-only">{done ? ' (done)' : ' (not yet)'}</span></span>
                </li>
              )
            })}
          </ol>
        </section>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_340px]">
        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Order details</h2>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-control border border-line p-3"><ProductLine product={product} /><span className="font-semibold text-navy">{number(order.qty)} packs</span></div>
          <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {[
              ['Supplier', order.supplier ?? (order.status === 'cancelled' ? 'None' : 'Not assigned until the group fills')],
              [order.status === 'delivered' ? 'Delivered' : 'Expected delivery', order.status === 'cancelled' ? 'Not applicable' : `${formatDate(order.expectedAt)}${order.status === 'open' ? ', if the group fills' : ''}`],
              ['Previous price per pack', order.previousPrice !== null ? unitPrice(order.previousPrice) : 'Not recorded'],
              ['Savings', savings !== null ? <span className="font-semibold text-success">{rupees(savings)} before delivery</span> : order.previousPrice === null ? 'Not calculated without a previous price' : 'Counted once delivered'],
              ...(product.coldChain ? [['Handling', product.coldChain]] : []),
            ].map(([k, v], i) => <div key={i} className={k === 'Handling' ? 'sm:col-span-2' : ''}><dt className="text-xs text-slate">{k}</dt><dd className="mt-0.5">{v}</dd></div>)}
          </dl>
        </section>

        <aside className="card p-5 sm:p-6">
          <h2 className="text-lg font-semibold">{final ? 'Payment summary' : 'Estimated cost'}</h2>
          <dl className="mt-4 space-y-2.5">
            <div className={row}><dt className="text-slate">{unitPrice(price)} × {number(order.qty)}</dt><dd>{rupees(price * order.qty)}</dd></div>
            <div className={row}><dt className="text-slate">Delivery charge</dt><dd>{order.deliveryFee ? rupees(order.deliveryFee) : 'Free'}</dd></div>
            <div className={`${row} items-baseline border-t border-line pt-3`}><dt className="font-semibold text-navy">Total</dt><dd className="text-xl font-bold text-navy">{rupees(orderTotal(order, orders))}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-slate">{final ? 'Sample order. No real payment was made.' : order.status === 'cancelled' ? 'Nothing was charged for this order.' : 'Price is an estimate until the supplier confirms. No payment is taken in this demo.'}</p>
          <div className="mt-5 space-y-2.5">
            {group && <ButtonLink to={`/group-buying/${group.id}`} variant="secondary" className="w-full">View Group Order</ButtonLink>}
            {order.status === 'open' && group && (
              <>
                <Button className="w-full" onClick={() => setEditing(true)}>Edit Quantity</Button>
                {confirmingCancel ? (
                  <div className="rounded-control border border-line p-3">
                    <p className="text-[13px]">Leave this group? Your {number(order.qty)} packs will be removed.</p>
                    <div className="mt-3 grid grid-cols-2 gap-2"><Button size="sm" variant="secondary" onClick={() => setConfirmingCancel(false)}>Stay</Button><Button size="sm" variant="danger" onClick={() => cancelOrder(order.id)}>Leave Group</Button></div>
                  </div>
                ) : <Button variant="danger" className="w-full" onClick={() => setConfirmingCancel(true)}>Leave Group</Button>}
              </>
            )}
          </div>
          {next && (
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-xs text-slate">Demo control. There is no real supplier, so use this to see the next stage.</p>
              <Button variant="secondary" size="sm" className="mt-2.5 w-full" onClick={() => advanceOrder(order.id)}>Simulate: {next.label}</Button>
            </div>
          )}
        </aside>
      </div>
      {editing && group && <JoinGroupModal group={group} onClose={() => setEditing(false)} />}
    </>
  )
}
