interface Props { label: string; value: string; onChange: (id: string) => void; items: { id: string; label: string; count: number }[] }

export function Tabs({ label, value, onChange, items }: Props) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex max-w-[100vw] gap-1 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
      {items.map((t) => (
        <button key={t.id} aria-pressed={value === t.id} onClick={() => onChange(t.id)}
          className={`flex h-10 shrink-0 items-center gap-2 rounded-control px-3.5 text-[13px] font-medium transition-colors ${value === t.id ? 'bg-navy text-white' : 'text-slate hover:bg-line/60 hover:text-navy'}`}>
          {t.label}<span className={`text-xs tabular-nums ${value === t.id ? 'text-white/70' : ''}`}>{t.count}</span>
        </button>
      ))}
    </div>
  )
}
