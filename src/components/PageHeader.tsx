import type { ReactNode } from 'react'

export function PageHeader({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-bold">{title}</h1>
        <p className="mt-1.5 max-w-2xl text-[15px] text-slate">{children}</p>
      </div>
      {action}
    </div>
  )
}
