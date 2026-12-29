import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

export function Notice({ children, icon: Icon = Info, className = '' }: { children: ReactNode; icon?: typeof Info; className?: string }) {
  return (
    <div className={`flex gap-2.5 rounded-control bg-teal-soft/60 px-3.5 py-3 text-[13px] text-ink ${className}`}>
      <Icon className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden />
      <div>{children}</div>
    </div>
  )
}
