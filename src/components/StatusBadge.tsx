export type InvoiceStatus = 'paid' | 'due_soon' | 'overdue' | 'unpaid' | 'draft'

interface StatusBadgeProps {
  status: InvoiceStatus
  forceMode?: 'light' | 'dark'
  size?: 'xs' | 'sm'
  interactive?: boolean
  onClick?: () => void
  title?: string
}

const STATUS_META: Record<
  InvoiceStatus,
  {
    label: string
    dot: string
    lightBg: string
    lightText: string
    lightBorder: string
    darkBg: string
    darkText: string
    darkBorder: string
  }
> = {
  paid: {
    label: 'PAID',
    dot: '#10B981',
    lightBg: 'rgba(16, 185, 129, 0.12)',
    lightText: '#047857',
    lightBorder: 'rgba(16, 185, 129, 0.28)',
    darkBg: 'rgba(16, 185, 129, 0.16)',
    darkText: '#34D399',
    darkBorder: 'rgba(16, 185, 129, 0.32)',
  },
  due_soon: {
    label: 'DUE SOON',
    dot: '#F59E0B',
    lightBg: 'rgba(245, 158, 11, 0.13)',
    lightText: '#B45309',
    lightBorder: 'rgba(245, 158, 11, 0.30)',
    darkBg: 'rgba(245, 158, 11, 0.15)',
    darkText: '#FBBF24',
    darkBorder: 'rgba(245, 158, 11, 0.30)',
  },
  overdue: {
    label: 'OVERDUE',
    dot: '#F43F5E',
    lightBg: 'rgba(244, 63, 94, 0.12)',
    lightText: '#BE123C',
    lightBorder: 'rgba(244, 63, 94, 0.28)',
    darkBg: 'rgba(244, 63, 94, 0.16)',
    darkText: '#FB7185',
    darkBorder: 'rgba(244, 63, 94, 0.32)',
  },
  unpaid: {
    label: 'UNPAID',
    dot: '#3B82F6',
    lightBg: 'rgba(59, 130, 246, 0.12)',
    lightText: '#1D4ED8',
    lightBorder: 'rgba(59, 130, 246, 0.28)',
    darkBg: 'rgba(59, 130, 246, 0.16)',
    darkText: '#60A5FA',
    darkBorder: 'rgba(59, 130, 246, 0.32)',
  },
  draft: {
    label: 'DRAFT',
    dot: '#64748B',
    lightBg: 'rgba(100, 116, 139, 0.12)',
    lightText: '#334155',
    lightBorder: 'rgba(100, 116, 139, 0.28)',
    darkBg: 'rgba(100, 116, 139, 0.20)',
    darkText: '#CBD5E1',
    darkBorder: 'rgba(100, 116, 139, 0.34)',
  },
}

export function StatusBadge({
  status,
  forceMode,
  size = 'sm',
  interactive = false,
  onClick,
  title,
}: StatusBadgeProps) {
  const cfg = STATUS_META[status]
  const sizeClass = size === 'xs' ? 'px-2 py-0.5 text-[10px] gap-1' : 'px-2.5 py-1 text-[11px] gap-1.5'

  const baseClass = `inline-flex items-center rounded-md font-semibold tracking-wider uppercase border transition-all duration-150 select-none ${sizeClass} ${
    interactive ? 'cursor-pointer hover:scale-[1.03] active:scale-[0.98] focus-ring' : ''
  }`

  if (forceMode === 'light' || forceMode === 'dark') {
    const isDark = forceMode === 'dark'
    const style = {
      backgroundColor: isDark ? cfg.darkBg : cfg.lightBg,
      color: isDark ? cfg.darkText : cfg.lightText,
      borderColor: isDark ? cfg.darkBorder : cfg.lightBorder,
    }
    if (interactive) {
      return (
        <button type="button" onClick={onClick} style={style} className={baseClass} title={title}>
          <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: cfg.dot }} />
          {cfg.label}
        </button>
      )
    }
    return (
      <span style={style} className={baseClass} title={title}>
        <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: cfg.dot }} />
        {cfg.label}
      </span>
    )
  }

  // Theme-reactive badge using CSS classes
  const themeClasses: Record<InvoiceStatus, string> = {
    paid: 'bg-emerald-500/12 text-emerald-700 border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30',
    due_soon: 'bg-amber-500/12 text-amber-700 border-amber-500/25 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30',
    overdue: 'bg-rose-500/12 text-rose-700 border-rose-500/25 dark:bg-rose-500/15 dark:text-rose-400 dark:border-rose-500/30',
    unpaid: 'bg-blue-500/12 text-blue-700 border-blue-500/25 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/30',
    draft: 'bg-slate-500/12 text-slate-700 border-slate-500/25 dark:bg-slate-500/20 dark:text-slate-300 dark:border-slate-500/35',
  }

  if (interactive) {
    return (
      <button type="button" onClick={onClick} className={`${baseClass} ${themeClasses[status]}`} title={title}>
        <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: cfg.dot }} />
        {cfg.label}
      </button>
    )
  }

  return (
    <span className={`${baseClass} ${themeClasses[status]}`} title={title}>
      <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: cfg.dot }} />
      {cfg.label}
    </span>
  )
}
