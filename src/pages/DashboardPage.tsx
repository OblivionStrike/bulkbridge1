import { CircleCheck, PiggyBank, Truck, Users } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '../components/Badge'
import { ButtonLink } from '../components/Button'
import { DataTable, type Column } from '../components/DataTable'
import { GroupOrderCard } from '../components/GroupOrderCard'
import { JoinGroupModal } from '../components/JoinGroupModal'
import { PageHeader } from '../components/PageHeader'
import { ProductLine } from '../components/ProductImage'
import { ProgressBar } from '../components/ProgressBar'
import { SummaryCard } from '../components/SummaryCard'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'
import { groupOrders } from '../data/groupOrders'
import { getProduct } from '../data/products'
import { number, rupees, unitPrice } from '../lib/format'
import { summarise, viewGroup, type GroupView } from '../lib/purchasing'
import type { GroupOrder } from '../types'

function greeting() {
  const hour = new Date().getHours()
  return hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
}

const columns: Column<GroupView>[] = [
  { label: 'Product', wide: true, width: '30%', render: (v) => <ProductLine product={getProduct(v.group.productId)} /> },
  { label: 'Combined Quantity', right: true, render: (v) => `${number(v.combined)} of ${number(v.group.targetQty)}` },
  { label: 'Your Quantity', right: true, render: (v) => `${number(v.myOrder!.qty)} packs` },
  { label: 'Progress', width: '20%', render: (v) => <div className="w-36 @4xl:w-auto"><ProgressBar pct={v.pct} showValue label={`${getProduct(v.group.productId).name} progress`} /></div> },
  { label: 'Est. Price', right: true, render: (v) => <span className="font-medium">{unitPrice(v.price)}</span> },
  { label: 'Action', wide: true, right: true, render: (v) => <ButtonLink to={`/orders/${v.myOrder!.id}`} variant="secondary" size="sm">View Order</ButtonLink> },
]

export function DashboardPage() {
  const { profile } = useAuth()
  const { orders } = useOrders()
  const [joining, setJoining] = useState<GroupOrder | null>(null)
  const totals = summarise(orders)
  const views = groupOrders.map((g) => viewGroup(g, orders))
  const mine = views.filter((v) => v.myOrder && ['open', 'filled'].includes(v.myOrder.status))
  const recommended = views.filter((v) => !v.myOrder && !v.filled).sort((a, b) => b.pct - a.pct).slice(0, 3)

  return (
    <>
      <PageHeader title={`${greeting()}, ${profile.storeName}`} action={<Badge tone="grey">Sample data</Badge>}>Here's what's happening with your purchasing today.</PageHeader>

      <section aria-label="Summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard icon={Users} label="Active Group Orders" value={number(totals.activeGroups)} note="Open or awaiting confirmation" />
        <SummaryCard icon={PiggyBank} label="Total Savings" value={rupees(totals.savings)} note="Against your previous prices" positive />
        <SummaryCard icon={Truck} label="Pending Deliveries" value={number(totals.pendingDeliveries)} note="Ready or on the way" />
        <SummaryCard icon={CircleCheck} label="Completed Orders" value={number(totals.completed)} note="Delivered to your store" />
      </section>

      <section className="card mt-6" aria-labelledby="active">
        <div className="flex items-center justify-between gap-4 border-b border-line p-5">
          <div><h2 id="active" className="text-lg font-semibold">Active Group Orders</h2><p className="mt-0.5 text-[13px] text-slate">Prices are estimates until a supplier confirms.</p></div>
          <ButtonLink to="/orders" variant="ghost" size="sm">All orders</ButtonLink>
        </div>
        {mine.length
          ? <DataTable caption="Active group orders" columns={columns} rows={mine} rowKey={(v) => v.group.id} />
          : <p className="p-8 text-center text-slate">You have no active group orders. Join one below to get started.</p>}
      </section>

      <section className="mt-8" aria-labelledby="recommended">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div><h2 id="recommended" className="text-lg font-semibold">Recommended Group Orders</h2><p className="mt-0.5 text-[13px] text-slate">Closest to reaching their target.</p></div>
          <ButtonLink to="/group-buying" variant="ghost" size="sm">See all</ButtonLink>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recommended.map((v) => <GroupOrderCard key={v.group.id} view={v} onJoin={(x) => setJoining(x.group)} />)}
        </div>
      </section>
      {joining && <JoinGroupModal group={joining} onClose={() => setJoining(null)} />}
    </>
  )
}
