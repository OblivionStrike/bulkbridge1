import { Bell, Menu, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'
import { findGroup } from '../data/groupOrders'
import { getProduct } from '../data/products'
import { formatDate } from '../lib/format'
import { viewGroup } from '../lib/purchasing'
import { load, save } from '../lib/storage'
import { Logo } from './Logo'
import { Sidebar } from './Sidebar'

interface Item { key: string; to: string; title: string; text: string }

function useNotifications(): Item[] {
  const { orders } = useOrders()
  const { profile } = useAuth()
  return orders.flatMap((o): Item[] => {
    const product = getProduct(o.productId)
    const name = `${product.name} ${product.packSize}`
    const base = { key: `${o.id}-${o.status}`, to: `/orders/${o.id}` }
    const group = findGroup(o.groupId)
    if (o.status === 'open' && group && profile.notifications.groupUpdates) {
      const view = viewGroup(group, orders)
      return view.pct >= 80 ? [{ ...base, title: `${name} group is ${view.pct}% full`, text: `Closes ${formatDate(view.closesAt)}` }] : []
    }
    if (o.status === 'dispatched' && profile.notifications.deliveryAlerts) return [{ ...base, title: `${name} is on the way`, text: `Expected ${formatDate(o.expectedAt)}` }]
    if (o.status === 'filled' && profile.notifications.groupUpdates) return [{ ...base, title: `${name} group is full`, text: 'Waiting for supplier confirmation' }]
    return []
  })
}

function Notifications() {
  const items = useNotifications()
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState<string[]>(() => load<string[]>('bulkbridge.seen.v1') ?? [])
  const box = useRef<HTMLDivElement>(null)
  const unread = items.filter((i) => !seen.includes(i.key)).length

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const toggle = () => {
    if (open) {
      const keys = items.map((i) => i.key)
      setSeen(keys)
      save('bulkbridge.seen.v1', keys)
    }
    setOpen(!open)
  }

  return (
    <div ref={box} className="relative">
      <button onClick={toggle} aria-expanded={open} aria-label={`Notifications, ${unread} unread`} className="relative flex size-11 items-center justify-center rounded-control border border-line bg-white text-navy hover:bg-canvas">
        <Bell className="size-[18px]" />
        {unread > 0 && <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-teal ring-2 ring-white" />}
      </button>
      {open && (
        <div className="card absolute right-0 top-[52px] z-20 w-[min(340px,calc(100vw-2.5rem))] shadow-raised">
          <h2 className="border-b border-line px-4 py-3 text-sm font-semibold">Notifications</h2>
          {items.length === 0 && <p className="px-4 py-6 text-center text-[13px] text-slate">Nothing new right now.</p>}
          <ul className="max-h-80 overflow-y-auto">
            {items.map((i) => (
              <li key={i.key} className="border-b border-line last:border-0">
                <Link to={i.to} onClick={toggle} className="block px-4 py-3 hover:bg-canvas"><span className="block text-[13px] font-medium">{i.title}</span><span className="text-xs text-slate">{i.text}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function AppLayout() {
  const { signedIn } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const drawer = useRef<HTMLDialogElement>(null)
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 1100)
  const urlQuery = location.pathname === '/products' ? (new URLSearchParams(location.search).get('q') ?? '') : ''

  if (!signedIn) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen shrink-0 md:block"><Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} /></aside>
      <dialog ref={drawer} aria-label="Menu" onClick={(e) => e.target === drawer.current && drawer.current.close()} className="m-0 h-full max-h-none bg-navy p-0 md:hidden">
        <Sidebar onNavigate={() => drawer.current?.close()} />
      </dialog>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-line bg-white">
          <div className="mx-auto flex h-[72px] max-w-[1240px] items-center gap-3 px-4 md:px-8">
            <button onClick={() => drawer.current?.showModal()} aria-label="Open menu" className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-control text-navy md:hidden"><Menu /></button>
            <Link to="/dashboard" className="shrink-0 rounded md:hidden"><Logo iconOnly /></Link>
            <form key={urlQuery} role="search" className="relative min-w-0 flex-1 md:max-w-md"
              onSubmit={(e) => {
                e.preventDefault()
                const q = String(new FormData(e.currentTarget).get('q')).trim()
                navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
              }}>
              <Search className="pointer-events-none absolute left-3 top-3.5 size-4 text-slate" aria-hidden />
              <input name="q" type="search" defaultValue={urlQuery} aria-label="Search all products" placeholder="Search products or brands" className="field pl-9!" />
            </form>
            <div className="ml-auto"><Notifications /></div>
          </div>
        </header>
        <main key={location.pathname} className="page-enter mx-auto w-full max-w-[1240px] flex-1 px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
        <p className="mx-auto w-full max-w-[1240px] px-4 pb-6 text-xs text-slate md:px-8">Demonstration prototype. All prices, stores, suppliers and orders shown are sample data.</p>
      </div>
    </div>
  )
}
