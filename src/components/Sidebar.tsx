import { ClipboardList, LayoutDashboard, LogOut, Package, PanelLeftClose, PanelLeftOpen, PiggyBank, Settings, Users } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Logo } from './Logo'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Browse Products', icon: Package },
  { to: '/group-buying', label: 'Group Buying', icon: Users },
  { to: '/orders', label: 'My Orders', icon: ClipboardList },
  { to: '/savings', label: 'My Savings', icon: PiggyBank },
  { to: '/settings', label: 'Profile & Settings', icon: Settings },
]

interface Props {
  collapsed?: boolean
  onToggle?: () => void
  onNavigate?: () => void
}

export function Sidebar({ collapsed = false, onToggle, onNavigate }: Props) {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()
  const initials = profile.storeName.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  const row = `flex h-11 items-center gap-3 rounded-control text-sm font-medium transition-colors focus-visible:ring-offset-navy ${collapsed ? 'justify-center' : 'px-3'}`
  const Toggle = collapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <div className={`flex h-full flex-col overflow-y-auto bg-navy px-3 pb-4 text-white ${collapsed ? 'w-[72px]' : 'w-60'}`}>
      <div className={`flex h-[72px] shrink-0 items-center ${collapsed ? 'justify-center' : 'px-3'}`}>
        <Link to="/dashboard" onClick={onNavigate} aria-label="BulkBridge dashboard" className="rounded"><Logo tone="light" iconOnly={collapsed} /></Link>
      </div>
      <nav aria-label="Dashboard" className="mt-2 space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={onNavigate} title={collapsed ? label : undefined} aria-label={label}
            className={({ isActive }) => `${row} ${isActive ? 'bg-teal text-white' : 'text-white/80 hover:bg-navy-2 hover:text-white'}`}>
            <Icon className="size-[18px] shrink-0" aria-hidden />{!collapsed && label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto pt-6">
        {onToggle && (
          <button onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className={`${row} mb-2 w-full text-white/65 hover:bg-navy-2 hover:text-white`}>
            <Toggle className="size-[18px]" aria-hidden />{!collapsed && 'Collapse'}
          </button>
        )}
        <div className={`flex items-center gap-3 border-t border-white/15 pt-4 ${collapsed ? 'flex-col' : 'px-1'}`}>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-soft text-xs font-bold text-navy" title={profile.storeName}>{initials}</span>
          {!collapsed && <span className="min-w-0 flex-1"><span className="line-clamp-2 text-[13px] font-semibold leading-tight">{profile.storeName}</span><span className="mt-0.5 block truncate text-xs text-white/65">{profile.ownerName}</span></span>}
          <button onClick={() => { navigate('/'); signOut() }} aria-label="Log out" title="Log out" className="flex size-10 shrink-0 items-center justify-center rounded-control text-white/75 hover:bg-navy-2 hover:text-white"><LogOut className="size-[18px]" /></button>
        </div>
      </div>
    </div>
  )
}
