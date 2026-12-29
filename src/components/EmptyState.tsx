import { PackageOpen } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <PackageOpen className="size-8 text-slate/60" aria-hidden />
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <div className="mt-2 max-w-sm text-slate">{children}</div>
    </div>
  )
}
