import type { ReactNode } from 'react'

export interface Column<T> {
  label: string
  render: (row: T) => ReactNode
  right?: boolean
  /** Full-width in the stacked mobile card, without its label (e.g. product name, action). */
  wide?: boolean
  width?: string
}

interface Props<T> { caption: string; columns: Column<T>[]; rows: T[]; rowKey: (row: T) => string }

/** A table where there is room for one; stacked cards in narrow containers (phones, tablets). */
export function DataTable<T>({ caption, columns, rows, rowKey }: Props<T>) {
  return (
    <div className="@container">
      <div className="hidden overflow-x-auto @4xl:block">
        <table className="w-full text-[13px]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-line">
              {columns.map((c) => (
                <th key={c.label} scope="col" style={{ width: c.width }} className={`whitespace-nowrap px-1.5 py-3 @5xl:px-3 text-xs font-medium text-slate first:pl-5 last:pr-5 ${c.right ? 'text-right' : 'text-left'}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={rowKey(row)} className="border-b border-line transition-colors last:border-0 hover:bg-canvas">
                {columns.map((c) => (
                  <td key={c.label} className={`whitespace-nowrap px-1.5 py-3 @5xl:px-3 first:pl-5 last:pr-5 ${c.right ? 'text-right tabular-nums' : ''}`}>{c.render(row)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="grid divide-y divide-line @2xl:grid-cols-2 @2xl:divide-x @4xl:hidden" aria-label={caption}>
        {rows.map((row) => (
          <li key={rowKey(row)} className="space-y-2.5 p-4">
            {columns.map((c) =>
              c.wide ? (
                <div key={c.label} className="[&>a]:w-full [&>button]:w-full">{c.render(row)}</div>
              ) : (
                <div key={c.label} className="flex items-center justify-between gap-6 text-[13px]">
                  <span className="shrink-0 text-slate">{c.label}</span>
                  <span className="text-right tabular-nums">{c.render(row)}</span>
                </div>
              ),
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
