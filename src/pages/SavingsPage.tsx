import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { IndianRupee, PiggyBank, ShoppingBag, Wallet } from 'lucide-react'
import { Badge } from '../components/Badge'
import { DataTable, type Column } from '../components/DataTable'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'
import { ProductLine } from '../components/ProductImage'
import { SummaryCard } from '../components/SummaryCard'
import { useOrders } from '../context/OrdersContext'
import { getProduct } from '../data/products'
import { formatDate, number, rupees, unitPrice } from '../lib/format'
import { orderSavings, summarise } from '../lib/purchasing'
import type { Order } from '../types'

const columns: Column<Order>[] = [
  { label: 'Product', wide: true, render: (o) => <ProductLine product={getProduct(o.productId)} /> },
  { label: 'Delivered', render: (o) => formatDate(o.expectedAt) },
  { label: 'Previous Purchase Price', right: true, render: (o) => (o.previousPrice !== null ? unitPrice(o.previousPrice) : <span className="text-slate">Not recorded</span>) },
  { label: 'Group Purchase Price', right: true, render: (o) => unitPrice(o.unitPrice!) },
  { label: 'Quantity', right: true, render: (o) => number(o.qty) },
  { label: 'Savings', right: true, render: (o) => {
    const s = orderSavings(o)
    return s === null ? <span className="text-slate">Not counted</span> : <span className={`font-semibold ${s > 0 ? 'text-success' : 'text-ink'}`}>{rupees(s)}</span>
  } },
]

const monthKey = (d: Date) => d.getFullYear() * 12 + d.getMonth()

function byMonth(orders: Order[]) {
  const now = new Date()
  return Array.from({ length: 6 }, (_, i) => {
    const month = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)
    const savings = orders.filter((o) => monthKey(new Date(o.expectedAt)) === monthKey(month)).reduce((sum, o) => sum + (orderSavings(o) ?? 0), 0)
    return { month: month.toLocaleDateString('en-IN', { month: 'short' }), full: month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }), savings: Math.round(savings * 100) / 100 }
  })
}

function ChartTooltip({ active, payload }: { active?: boolean; payload?: readonly { payload?: { full: string; savings: number } }[] }) {
  const point = payload?.[0]?.payload
  if (!active || !point) return null
  return <div className="rounded-control border border-line bg-white px-3 py-2 shadow-raised"><p className="text-base font-bold text-navy">{rupees(point.savings)}</p><p className="text-xs text-slate">{point.full}</p></div>
}

export default function SavingsPage() {
  const { orders } = useOrders()
  const totals = summarise(orders)
  const delivered = orders.filter((o) => o.status === 'delivered')

  return (
    <>
      <PageHeader title="Your Savings" action={<Badge tone="grey">Sample data</Badge>}>What you saved on delivered group orders, compared with what you paid before.</PageHeader>
      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard icon={PiggyBank} label="Total estimated savings" value={rupees(totals.savings)} note="Before delivery charges" positive />
        <SummaryCard icon={ShoppingBag} label="Group purchases" value={number(totals.completed)} note={`${totals.comparable} with a price to compare`} />
        <SummaryCard icon={IndianRupee} label="Average savings per order" value={rupees(Math.round(totals.averageSavings))} note="Across comparable orders" />
        <SummaryCard icon={Wallet} label="Total purchasing value" value={rupees(Math.round(totals.purchaseValue))} note="Goods only, delivered orders" />
      </section>

      {delivered.length === 0 ? <div className="mt-6"><EmptyState title="No savings yet">Savings appear after your first group order is delivered.</EmptyState></div> : <>
        <section className="card mt-6 p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Monthly savings</h2>
          <p className="mt-0.5 text-[13px] text-slate">Rupees saved on orders delivered in the last six months</p>
          <div className="mt-5 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byMonth(delivered)} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="#E4EAF0" />
                <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: '#E4EAF0' }} tick={{ fill: '#687786', fontSize: 12 }} />
                <YAxis width={52} tickLine={false} axisLine={false} tick={{ fill: '#687786', fontSize: 12 }} tickFormatter={(v: number) => rupees(v)} />
                <Tooltip content={(p) => <ChartTooltip active={p.active} payload={p.payload} />} cursor={{ fill: '#F7F9FB' }} />
                <Bar dataKey="savings" name="Savings" fill="#168C83" maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="card mt-6 overflow-hidden">
          <div className="border-b border-line p-5">
            <h2 className="text-lg font-semibold">Savings history</h2>
            <p className="mt-0.5 text-[13px] text-slate">(Previous price − group price) × quantity. Orders without a previous price are not counted.</p>
          </div>
          <DataTable caption="Savings history" columns={columns} rows={delivered} rowKey={(o) => o.id} />
        </section>
      </>}
    </>
  )
}
