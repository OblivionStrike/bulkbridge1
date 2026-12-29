import { useState } from 'react'
import { ButtonLink } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { OrderTable } from '../components/OrderTable'
import { PageHeader } from '../components/PageHeader'
import { Tabs } from '../components/Tabs'
import { useOrders } from '../context/OrdersContext'
import type { OrderStatus } from '../types'

const tabs: { id: string; label: string; statuses: OrderStatus[] | null }[] = [
  { id: 'all', label: 'All Orders', statuses: null },
  { id: 'active', label: 'Active', statuses: ['open', 'filled', 'confirmed', 'dispatched'] },
  { id: 'awaiting', label: 'Awaiting Confirmation', statuses: ['filled'] },
  { id: 'ready', label: 'Ready for Delivery', statuses: ['confirmed', 'dispatched'] },
  { id: 'delivered', label: 'Delivered', statuses: ['delivered'] },
  { id: 'cancelled', label: 'Cancelled', statuses: ['cancelled'] },
]

export function OrdersPage() {
  const { orders } = useOrders()
  const [tab, setTab] = useState('all')
  const inTab = (statuses: OrderStatus[] | null) => (statuses ? orders.filter((o) => statuses.includes(o.status)) : orders)
  const rows = inTab(tabs.find((t) => t.id === tab)!.statuses)

  return (
    <>
      <PageHeader title="My Orders" action={<ButtonLink to="/group-buying">Join a Group</ButtonLink>}>Track every order from joining a group to delivery at your store.</PageHeader>
      <div className="mb-4"><Tabs label="Order status" value={tab} onChange={setTab} items={tabs.map((t) => ({ id: t.id, label: t.label, count: inTab(t.statuses).length }))} /></div>
      {rows.length ? <div className="card overflow-hidden"><OrderTable rows={rows} /></div> : <EmptyState title="No orders here">Orders with this status will appear in this tab.</EmptyState>}
    </>
  )
}
