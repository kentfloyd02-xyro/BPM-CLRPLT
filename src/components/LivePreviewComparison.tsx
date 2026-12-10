import { Plus } from 'lucide-react'
import { StatusBadge } from './StatusBadge'

interface LivePreviewComparisonProps {
  totalAmountFormatted: string
  chartValues: { label: string; heightPct: number; color: string; amount: string }[]
  onCreateInvoiceClick: (mode: 'light' | 'dark') => void
}

interface PreviewCardProps {
  mode: 'light' | 'dark'
  totalAmountFormatted: string
  chartValues: { label: string; heightPct: number; color: string; amount: string }[]
  onCreateInvoiceClick: (mode: 'light' | 'dark') => void
}

function ModePreviewCard({
  mode,
  totalAmountFormatted,
  chartValues,
  onCreateInvoiceClick,
}: PreviewCardProps) {
  const isDark = mode === 'dark'

  return (
    <div
      className="rounded-2xl p-5 sm:p-6 border transition-shadow duration-200"
      style={{
        backgroundColor: isDark ? '#0B0D10' : '#F8F9FB',
        borderColor: isDark ? '#242A33' : '#E4E7EC',
        boxShadow: isDark
          ? '0 8px 30px rgba(0, 0, 0, 0.32)'
          : '0 4px 20px rgba(24, 27, 32, 0.05)',
      }}
    >
      {/* Header Spec Line */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 mb-4 font-mono text-[11px] tracking-wide"
        style={{ color: isDark ? '#949CA8' : '#5F666E' }}
      >
        <span className="font-semibold">
          {isDark ? 'DARK MODE' : 'LIGHT MODE'}
        </span>
        <span className="opacity-85">
          {isDark
            ? 'Canvas #0B0D10 · Surface #12151A · Text #F3F5F8'
            : 'Canvas #F8F9FB · Surface #FFFFFF · Text #181B20'}
        </span>
      </div>

      {/* Inner Surface Card */}
      <div
        className="rounded-xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200"
        style={{
          backgroundColor: isDark ? '#12151A' : '#FFFFFF',
          borderColor: isDark ? '#242A33' : '#E4E7EC',
          boxShadow: isDark
            ? '0 2px 10px rgba(0,0,0,0.35)'
            : '0 1px 3px rgba(24,27,32,0.04)',
        }}
      >
        <div>
          <div
            className="text-[15px] font-bold tracking-tight"
            style={{ color: isDark ? '#F3F5F8' : '#181B20' }}
          >
            Vanguard Core Transaction 3
          </div>
          <div
            className="mt-1 text-xl font-extrabold tracking-tight font-mono"
            style={{ color: isDark ? '#F3F5F8' : '#181B20' }}
          >
            {totalAmountFormatted}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StatusBadge status="paid" forceMode={mode} size="xs" />
            <StatusBadge status="due_soon" forceMode={mode} size="xs" />
            <StatusBadge status="overdue" forceMode={mode} size="xs" />
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4">
          <button
            type="button"
            onClick={() => onCreateInvoiceClick(mode)}
            className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[12.5px] font-semibold text-white cursor-pointer transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-ring shadow-sm"
            style={{
              backgroundColor: isDark ? '#E0313A' : '#B81D24',
            }}
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
            Create Invoice
          </button>

          {/* 4-bar Recharts-inspired Mini Chart */}
          <div className="flex items-end gap-1.5 h-8" aria-label="Status distribution bars">
            {chartValues.map((bar) => (
              <div
                key={bar.label}
                title={`${bar.label}: ${bar.amount}`}
                className="w-2.5 rounded-t-sm transition-all duration-300 hover:opacity-80 cursor-help"
                style={{
                  height: `${Math.max(24, bar.heightPct)}%`,
                  backgroundColor: bar.color,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function LivePreviewComparison({
  totalAmountFormatted,
  chartValues,
  onCreateInvoiceClick,
}: LivePreviewComparisonProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <ModePreviewCard
        mode="light"
        totalAmountFormatted={totalAmountFormatted}
        chartValues={chartValues}
        onCreateInvoiceClick={onCreateInvoiceClick}
      />
      <ModePreviewCard
        mode="dark"
        totalAmountFormatted={totalAmountFormatted}
        chartValues={chartValues}
        onCreateInvoiceClick={onCreateInvoiceClick}
      />
    </div>
  )
}
