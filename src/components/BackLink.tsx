import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export const BackLink = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="mb-4 inline-flex h-9 items-center gap-2 rounded text-[13px] font-medium text-slate transition-colors hover:text-navy"><ArrowLeft className="size-4" aria-hidden />{children}</Link>
)
