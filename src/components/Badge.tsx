import type { ReactNode } from 'react'
import type { OrderStatus } from '../types'

type Tone = 'teal' | 'amber' | 'green' | 'red' | 'grey' | 'navy'

const tones: Record<Tone, [chip: string, dot: string]> = {
  teal: ['bg-teal-soft text-navy', 'bg-teal'],
  amber: ['bg-warning/15 text-ink', 'bg-warning'],
  green: ['bg-success/10 text-success', 'bg-success'],
  red: ['bg-danger/10 text-ink', 'bg-danger'],
  grey: ['bg-canvas text-slate ring-1 ring-inset ring-line', 'bg-slate/60'],
  navy: ['bg-navy/8 text-navy', 'bg-navy'],
}

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  const [chip, dot] = tones[tone]
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium ${chip}`}>
      <span className={`size-1.5 rounded-full ${dot}`} aria-hidden />
      {children}
    </span>
  )
}

const statuses: Record<OrderStatus, [Tone, string]> = {
  open: ['teal', 'Group open'],
  filled: ['amber', 'Awaiting confirmation'],
  confirmed: ['navy', 'Ready for delivery'],
  dispatched: ['navy', 'Dispatched'],
  delivered: ['green', 'Delivered'],
  cancelled: ['red', 'Cancelled'],
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  const [tone, label] = statuses[status]
  return <Badge tone={tone}>{label}</Badge>
}
