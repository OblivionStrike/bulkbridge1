export function ProgressBar({ pct, label, showValue }: { pct: number; label: string; showValue?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="h-2 min-w-16 flex-1 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-teal transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      {showValue && <span className="w-9 text-right text-[13px] font-medium tabular-nums">{pct}%</span>}
    </div>
  )
}
