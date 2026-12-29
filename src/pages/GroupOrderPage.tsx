import { Clock, Snowflake, Store, Truck } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { BackLink } from '../components/BackLink'
import { Badge } from '../components/Badge'
import { Button, ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { JoinGroupModal } from '../components/JoinGroupModal'
import { Notice } from '../components/Notice'
import { ProductSummary } from '../components/ProductSummary'
import { ProgressBar } from '../components/ProgressBar'
import { useOrders } from '../context/OrdersContext'
import { findGroup } from '../data/groupOrders'
import { getProduct } from '../data/products'
import { formatDate, number, rupees, unitPrice } from '../lib/format'
import { viewGroup } from '../lib/purchasing'

export function GroupOrderPage() {
  const group = findGroup(useParams().id)
  const { orders } = useOrders()
  const [joining, setJoining] = useState(false)
  if (!group) return <EmptyState title="Group order not found"><ButtonLink to="/group-buying" className="mt-3">See Group Orders</ButtonLink></EmptyState>

  const product = getProduct(group.productId)
  const view = viewGroup(group, orders)
  const { myOrder, filled } = view
  const saving = product.regularPrice !== null ? product.regularPrice - view.price : null
  const current = group.slabs.findLastIndex((s) => view.combined >= s.minQty)
  const next = group.slabs[current + 1]
  const confirmed = myOrder && ['confirmed', 'dispatched', 'delivered'].includes(myOrder.status)

  return (
    <>
      <BackLink to="/group-buying">Group Buying</BackLink>
      <div className="grid items-start gap-5 xl:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <ProductSummary product={product} badge={
            <div className="flex flex-wrap items-center gap-2">
              {filled ? <Badge tone="amber">Group filled</Badge> : <Badge tone="teal">Group open</Badge>}
              {myOrder && <Badge tone="navy">You ordered {number(myOrder.qty)}</Badge>}
              <span className="text-xs text-slate">{group.id}</span>
            </div>
          } />

          <section className="card p-5 sm:p-6">
            <h2 className="text-lg font-semibold">Group progress</h2>
            <div className="mb-3 mt-5 flex items-end justify-between gap-4">
              <p><span className="text-[28px] font-bold leading-none text-navy">{number(view.combined)}</span> <span className="text-slate">of {number(group.targetQty)} packs</span></p>
              <p className="text-lg font-semibold text-navy">{view.pct}%</p>
            </div>
            <ProgressBar pct={view.pct} label="Group progress" />
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2.5">
              <span className="inline-flex items-center gap-2"><Store className="size-4 text-teal" aria-hidden />{view.stores} stores participating</span>
              <span className="inline-flex items-center gap-2"><Clock className="size-4 text-teal" aria-hidden />
                {filled ? 'Closed to new orders' : `${group.closesInDays} ${group.closesInDays === 1 ? 'day' : 'days'} left, closes ${formatDate(view.closesAt)}`}
              </span>
            </div>
            <p className="mt-5 border-t border-line pt-4 text-[13px] text-slate">
              A group may not reach its target. If it closes short, no order is placed and you are not charged.
            </p>
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="text-lg font-semibold">How the price changes with volume</h2>
            <p className="mt-1 text-[13px] text-slate">Estimated price per pack for everyone in the group.</p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-3">
              {group.slabs.map((s, i) => (
                <li key={s.minQty} aria-current={i === current || undefined} className={`rounded-control border p-4 ${i === current ? 'border-teal bg-teal-soft/60' : 'border-line'}`}>
                  <p className="text-xs text-slate">{i === 0 ? `Under ${number(group.slabs[1].minQty)} packs` : i === group.slabs.length - 1 ? `Target: ${number(s.minQty)} packs` : `From ${number(s.minQty)} packs`}</p>
                  <p className="mt-1 text-xl font-bold text-navy">{unitPrice(s.price)}</p>
                  <p className="mt-1 text-xs font-medium">{i === current ? 'Current estimate' : i < current ? 'Passed' : `${number(s.minQty - view.combined)} packs to go`}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="card p-5 sm:p-6 xl:sticky xl:top-[96px]">
          <p className="text-[13px] text-slate">Current estimated price per pack</p>
          <p className="mt-1 text-[32px] font-bold leading-tight text-navy">{unitPrice(view.price)}</p>
          {saving !== null && saving > 0
            ? <p className="mt-1 text-[13px]"><span className="font-semibold text-success">{unitPrice(saving)} less</span> than the sample regular price of {unitPrice(product.regularPrice!)}</p>
            : <p className="mt-1 text-[13px] text-slate">No regular price is available to compare, so no saving is shown.</p>}
          <dl className="mt-5 space-y-3 border-t border-line pt-4 text-[13px]">
            <div className="flex justify-between gap-4"><dt className="text-slate">Supplier-confirmed price</dt><dd className="text-right font-medium">{confirmed ? `${unitPrice(myOrder.unitPrice!)} (simulated)` : 'Not confirmed yet'}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate">Smallest order</dt><dd className="font-medium">{number(group.minQty)} packs</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-slate">Delivery to your store</dt><dd className="font-medium">{group.deliveryFee ? rupees(group.deliveryFee) : 'Free'}</dd></div>
          </dl>
          {next && !filled && <Notice className="mt-5">{number(next.minQty - view.combined)} more packs would bring the estimate to <b className="font-semibold">{unitPrice(next.price)}</b> per pack.</Notice>}
          <div className="mt-5 space-y-2.5">
            {!filled && <Button className="w-full" onClick={() => setJoining(true)}>{myOrder ? 'Edit Quantity' : 'Join Group'}</Button>}
            {myOrder && <ButtonLink to={`/orders/${myOrder.id}`} variant="secondary" className="w-full">View My Order</ButtonLink>}
            {filled && !myOrder && <Button disabled className="w-full">Group Filled</Button>}
          </div>
          <p className="mt-5 flex gap-2.5 text-[13px] text-slate">
            {product.coldChain ? <Snowflake className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden /> : <Truck className="mt-0.5 size-4 shrink-0" aria-hidden />}
            {product.coldChain ?? 'Your packs are delivered to your own store, separately from the rest of the group.'}
          </p>
        </aside>
      </div>
      {joining && <JoinGroupModal group={group} onClose={() => setJoining(false)} />}
    </>
  )
}
