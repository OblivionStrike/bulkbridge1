interface Props {
  tone?: 'dark' | 'light'
  tagline?: boolean
  iconOnly?: boolean
}

/** Two connected points under one arch: two shops, one bridge. */
export function Logo({ tone = 'dark', tagline, iconOnly }: Props) {
  const main = tone === 'light' ? '#FFFFFF' : '#102B46'
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 32 22" className="h-[22px] w-8 shrink-0" role={iconOnly ? 'img' : undefined} aria-label={iconOnly ? 'BulkBridge' : undefined} aria-hidden={!iconOnly}>
        <path d="M5 16a11 11 0 0 1 22 0" fill="none" stroke={main} strokeWidth="3" />
        <path d="M5 16h22" stroke="#168C83" strokeWidth="3" />
        <circle cx="5" cy="16" r="4.5" fill={main} />
        <circle cx="27" cy="16" r="4.5" fill="#168C83" />
      </svg>
      {!iconOnly && (
        <span className="leading-none">
          <span className="block text-[17px] font-bold tracking-[0.02em]" style={{ color: main }}>BULKBRIDGE</span>
          {tagline && (
            <span className={`mt-1.5 block text-[9px] font-medium tracking-[0.09em] ${tone === 'light' ? 'text-white/65' : 'text-slate'}`}>
              TOGETHER WE BUY BETTER.
            </span>
          )}
        </span>
      )}
    </span>
  )
}
