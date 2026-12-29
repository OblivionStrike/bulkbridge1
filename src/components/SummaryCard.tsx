import type { LucideIcon } from 'lucide-react'

interface Props { label: string; value: string; note: string; icon: LucideIcon; positive?: boolean }

export function SummaryCard({ label, value, note, icon: Icon, positive }: Props) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[13px] font-medium text-slate">{label}</p>
        <Icon className="size-[18px] shrink-0 text-teal" aria-hidden />
      </div>
      <p className={`mt-3 text-[28px] font-bold leading-none tracking-tight ${positive ? 'text-success' : 'text-navy'}`}>{value}</p>
      <p className="mt-2.5 text-xs text-slate">{note}</p>
    </div>
  )
}
