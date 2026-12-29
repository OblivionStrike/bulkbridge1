import { useState } from 'react'
import { EmptyState } from '../components/EmptyState'
import { GroupOrderCard } from '../components/GroupOrderCard'
import { JoinGroupModal } from '../components/JoinGroupModal'
import { PageHeader } from '../components/PageHeader'
import { Tabs } from '../components/Tabs'
import { useOrders } from '../context/OrdersContext'
import { groupOrders } from '../data/groupOrders'
import { viewGroup } from '../lib/purchasing'
import type { GroupOrder } from '../types'

export function GroupBuyingPage() {
  const { orders } = useOrders()
  const [tab, setTab] = useState('all')
  const [sort, setSort] = useState('closing')
  const [joining, setJoining] = useState<GroupOrder | null>(null)

  const views = groupOrders.map((g) => viewGroup(g, orders))
  const tabs = [
    { id: 'all', label: 'All groups', rows: views },
    { id: 'available', label: 'Available to join', rows: views.filter((v) => !v.myOrder && !v.filled) },
    { id: 'joined', label: 'Joined', rows: views.filter((v) => v.myOrder) },
  ]
  const rows = [...tabs.find((t) => t.id === tab)!.rows].sort((a, b) =>
    Number(a.filled) - Number(b.filled) || (sort === 'closing' ? a.group.closesInDays - b.group.closesInDays : b.pct - a.pct))

  return (
    <>
      <PageHeader title="Group Buying">Each group combines orders for one exact product and pack size. You pay only for your own packs.</PageHeader>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <Tabs label="Group orders" value={tab} onChange={setTab} items={tabs.map((t) => ({ ...t, count: t.rows.length }))} />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort groups" className="field sm:w-48!">
          <option value="closing">Closing soonest</option>
          <option value="progress">Closest to target</option>
        </select>
      </div>
      {rows.length
        ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{rows.map((v) => <GroupOrderCard key={v.group.id} view={v} onJoin={(x) => setJoining(x.group)} />)}</div>
        : <EmptyState title="No groups here yet">Groups you join will appear in this list.</EmptyState>}
      {joining && <JoinGroupModal group={joining} onClose={() => setJoining(null)} />}
    </>
  )
}
