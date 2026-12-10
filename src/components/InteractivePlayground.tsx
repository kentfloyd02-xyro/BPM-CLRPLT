import {
  ArrowLeftRight,
  Check,
  Code2,
  Contrast,
  Copy,
  Layers,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
  X,
} from 'lucide-react'
import { type FormEvent, useState } from 'react'
import {
  ALL_CONTRAST_SWATCHES,
  EXPORT_CSS_SNIPPET,
  EXPORT_TAILWIND_SNIPPET,
  getContrastRatio,
  getWcagGrade,
} from '../data/tokens'
import { type InvoiceStatus, StatusBadge } from './StatusBadge'

export interface InvoiceItem {
  id: string
  invoiceNo: string
  client: string
  equipment: string
  dueDate: string
  amount: number
  status: InvoiceStatus
}

export const INITIAL_INVOICES: InvoiceItem[] = [
  {
    id: 'inv-1',
    invoiceNo: 'VCL-2026-0412',
    client: 'Metro Port Terminal Corp.',
    equipment: '250T All-Terrain Crane · Pier 4',
    dueDate: 'Dec 18, 2026',
    amount: 1850000,
    status: 'paid',
  },
  {
    id: 'inv-2',
    invoiceNo: 'VCL-2026-0415',
    client: 'North Luzon Rail Builders',
    equipment: '160T Crawler Crane · Viaduct B',
    dueDate: 'Dec 14, 2026',
    amount: 1245240,
    status: 'due_soon',
  },
  {
    id: 'inv-3',
    invoiceNo: 'VCL-2026-0398',
    client: 'Pacific Steel Erectors Inc.',
    equipment: '80T Rough-Terrain Crane · Cavite',
    dueDate: 'Nov 29, 2026',
    amount: 895000,
    status: 'overdue',
  },
  {
    id: 'inv-4',
    invoiceNo: 'VCL-2026-0419',
    client: 'Apex Heavy Logistics Ph',
    equipment: 'Lowbed Rigging + 50T Crane',
    dueDate: 'Dec 26, 2026',
    amount: 620000,
    status: 'unpaid',
  },
  {
    id: 'inv-5',
    invoiceNo: 'VCL-2026-0421',
    client: 'Skyline Industrial Park',
    equipment: 'Tower Crane Dismantle Quote',
    dueDate: 'Draft',
    amount: 320000,
    status: 'draft',
  },
]

const STATUS_CYCLE: InvoiceStatus[] = ['paid', 'due_soon', 'overdue', 'unpaid', 'draft']

const ACCENT_PRESETS = [
  { name: 'Vanguard Crimson', light: '#B81D24', dark: '#E0313A' },
  { name: 'Emerald', light: '#059669', dark: '#10B981' },
  { name: 'Steel Blue', light: '#2563EB', dark: '#3B82F6' },
  { name: 'Amber', light: '#D97706', dark: '#F59E0B' },
]

export function formatPHP(amount: number): string {
  return `₱${amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

interface InteractivePlaygroundProps {
  invoices: InvoiceItem[]
  onAddInvoice: (invoice: Omit<InvoiceItem, 'id' | 'invoiceNo'>) => void
  onCycleStatus: (id: string) => void
  onDeleteInvoice: (id: string) => void
  onResetInvoices: () => void
  sandboxMode: 'light' | 'dark'
  onSandboxModeChange: (mode: 'light' | 'dark') => void
  showCreateForm: boolean
  onShowCreateFormChange: (show: boolean) => void
  onCopy: (value: string, label: string) => void
}

export function InteractivePlayground({
  invoices,
  onAddInvoice,
  onCycleStatus,
  onDeleteInvoice,
  onResetInvoices,
  sandboxMode,
  onSandboxModeChange,
  showCreateForm,
  onShowCreateFormChange,
  onCopy,
}: InteractivePlaygroundProps) {
  const [activeTab, setActiveTab] = useState<'sandbox' | 'contrast' | 'export'>('sandbox')
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all')
  const [accentIdx, setAccentIdx] = useState(0)

  // New invoice form state
  const [client, setClient] = useState('')
  const [equipment, setEquipment] = useState('')
  const [amount, setAmount] = useState('450000')
  const [status, setStatus] = useState<InvoiceStatus>('due_soon')

  // Contrast checker state
  const [fgHex, setFgHex] = useState('#181B20')
  const [bgHex, setBgHex] = useState('#F8F9FB')

  // Export tab state
  const [exportFormat, setExportFormat] = useState<'css' | 'tailwind'>('css')
  const [copiedExport, setCopiedExport] = useState(false)

  const isDark = sandboxMode === 'dark'
  const accent = isDark ? ACCENT_PRESETS[accentIdx].dark : ACCENT_PRESETS[accentIdx].light

  const filteredInvoices =
    statusFilter === 'all' ? invoices : invoices.filter((inv) => inv.status === statusFilter)

  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const paidTotal = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0)
  const dueSoonTotal = invoices.filter((i) => i.status === 'due_soon').reduce((s, i) => s + i.amount, 0)
  const overdueTotal = invoices.filter((i) => i.status === 'overdue').reduce((s, i) => s + i.amount, 0)
  const unpaidTotal = invoices.filter((i) => i.status === 'unpaid').reduce((s, i) => s + i.amount, 0)
  const maxBar = Math.max(paidTotal, dueSoonTotal, overdueTotal, unpaidTotal, 1)

  const chartBars = [
    { label: 'Overdue / Brand', value: overdueTotal, color: accent },
    { label: 'Paid', value: paidTotal, color: '#10B981' },
    { label: 'Due Soon', value: dueSoonTotal, color: '#F59E0B' },
    { label: 'Unpaid / Maint.', value: unpaidTotal, color: '#3B82F6' },
  ]

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const parsedAmount = Number(amount)
    if (!client.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) return

    onAddInvoice({
      client: client.trim(),
      equipment: equipment.trim() || '100T Mobile Crane Dispatch',
      dueDate: status === 'draft' ? 'Draft' : 'Dec 30, 2026',
      amount: parsedAmount,
      status,
    })

    setClient('')
    setEquipment('')
    setAmount('450000')
    setStatus('due_soon')
    onShowCreateFormChange(false)
  }

  // Contrast calculations
  const contrastRatio = getContrastRatio(fgHex, bgHex)
  const wcag = getWcagGrade(contrastRatio)

  const handleCopyExport = () => {
    const snippet = exportFormat === 'css' ? EXPORT_CSS_SNIPPET : EXPORT_TAILWIND_SNIPPET
    onCopy(snippet, exportFormat === 'css' ? 'index.css tokens' : 'tailwind.config.js tokens')
    setCopiedExport(true)
    window.setTimeout(() => setCopiedExport(false), 1600)
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--card-shadow)] overflow-hidden">
      {/* Top Studio Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg)]/60">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('sandbox')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer focus-ring whitespace-nowrap ${
              activeTab === 'sandbox'
                ? 'bg-[var(--primary)] text-white shadow-sm'
                : 'text-[#5F666E] dark:text-[#949CA8] hover:text-[#181B20] dark:hover:text-[#F3F5F8] hover:bg-[var(--border)]/40'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Core Transaction 3 Sandbox
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contrast')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer focus-ring whitespace-nowrap ${
              activeTab === 'contrast'
                ? 'bg-[var(--primary)] text-white shadow-sm'
                : 'text-[#5F666E] dark:text-[#949CA8] hover:text-[#181B20] dark:hover:text-[#F3F5F8] hover:bg-[var(--border)]/40'
            }`}
          >
            <Contrast className="h-3.5 w-3.5" />
            WCAG Contrast Tester
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('export')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer focus-ring whitespace-nowrap ${
              activeTab === 'export'
                ? 'bg-[var(--primary)] text-white shadow-sm'
                : 'text-[#5F666E] dark:text-[#949CA8] hover:text-[#181B20] dark:hover:text-[#F3F5F8] hover:bg-[var(--border)]/40'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Export Tokens
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[10px] font-mono font-medium text-[var(--fg-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Interactive Prototype · Sample Data
        </span>
      </div>

      {/* TAB 1: LIVE CORE TRANSACTION 3 SANDBOX */}
      {activeTab === 'sandbox' && (
        <div className="p-5 sm:p-6">
          {/* Sandbox Controls Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-4">
              {/* Surface Mode Toggle */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  Preview Theme
                </span>
                <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5">
                  <button
                    type="button"
                    onClick={() => onSandboxModeChange('light')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                      !isDark
                        ? 'bg-white text-[#181B20] shadow-xs'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => onSandboxModeChange('dark')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                      isDark
                        ? 'bg-[#181C23] text-[#F3F5F8] shadow-xs'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    Dark
                  </button>
                </div>
              </div>

              {/* Accent Override */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)]">
                  Primary Accent
                </span>
                <div className="flex items-center gap-1.5">
                  {ACCENT_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setAccentIdx(idx)}
                      title={preset.name}
                      aria-label={`Use ${preset.name} accent`}
                      className={`h-6 w-6 rounded-full cursor-pointer transition-transform hover:scale-110 focus-ring flex items-center justify-center ${
                        accentIdx === idx ? 'ring-2 ring-offset-2 ring-[var(--fg)] ring-offset-[var(--surface)]' : ''
                      }`}
                      style={{ backgroundColor: isDark ? preset.dark : preset.light }}
                    >
                      {accentIdx === idx && <Check className="h-3 w-3 text-white stroke-[3]" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onResetInvoices}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer focus-ring"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Data
            </button>
          </div>

          {/* Live Simulated App Canvas */}
          <div
            className="rounded-xl p-4 sm:p-6 border transition-colors duration-200"
            style={{
              backgroundColor: isDark ? '#0B0D10' : '#F8F9FB',
              borderColor: isDark ? '#242A33' : '#E4E7EC',
              color: isDark ? '#F3F5F8' : '#181B20',
            }}
          >
            {/* Simulated Top Summary Card */}
            <div
              className="rounded-xl p-5 border flex flex-col md:flex-row md:items-center justify-between gap-5"
              style={{
                backgroundColor: isDark ? '#12151A' : '#FFFFFF',
                borderColor: isDark ? '#242A33' : '#E4E7EC',
              }}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                  <span
                    className="text-xs font-mono uppercase tracking-wider font-semibold"
                    style={{ color: isDark ? '#949CA8' : '#5F666E' }}
                  >
                    Vanguard Core Transaction 3 · Live Billing Ledger
                  </span>
                </div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight font-mono">
                  {formatPHP(totalAmount)}
                </div>
                <p className="mt-1 text-xs" style={{ color: isDark ? '#949CA8' : '#5F666E' }}>
                  {invoices.length} invoices tracked · Click any status badge below to test live state transitions
                </p>
              </div>

              <div className="flex items-end justify-between md:justify-end gap-5">
                {/* Interactive Live Bar Chart */}
                <div className="flex items-end gap-2 h-14 px-3 py-2 rounded-lg border"
                  style={{
                    backgroundColor: isDark ? '#181C23' : '#F8F9FB',
                    borderColor: isDark ? '#242A33' : '#E4E7EC',
                  }}
                >
                  {chartBars.map((bar) => {
                    const pct = Math.max(16, Math.round((bar.value / maxBar) * 100))
                    return (
                      <div key={bar.label} className="flex flex-col items-center gap-1 h-full justify-end group">
                        <div
                          title={`${bar.label}: ${formatPHP(bar.value)}`}
                          className="w-3.5 rounded-t-sm transition-all duration-300 group-hover:brightness-110"
                          style={{
                            height: `${pct}%`,
                            backgroundColor: bar.color,
                          }}
                        />
                      </div>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onShowCreateFormChange(!showCreateForm)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold text-white cursor-pointer transition-all duration-150 hover:brightness-110 active:scale-[0.98] shadow-sm focus-ring"
                  style={{ backgroundColor: accent }}
                >
                  {showCreateForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5 stroke-[2.5]" />}
                  {showCreateForm ? 'Close Form' : 'Create Invoice'}
                </button>
              </div>
            </div>

            {/* Inline Create Invoice Composer */}
            {showCreateForm && (
              <form
                onSubmit={handleSubmit}
                className="mt-4 rounded-xl p-4 sm:p-5 border animate-fade-up"
                style={{
                  backgroundColor: isDark ? '#181C23' : '#FFFFFF',
                  borderColor: isDark ? '#242A33' : '#E4E7EC',
                }}
              >
                <div className="flex items-center justify-between mb-3.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    New Core Transaction 3 Invoice
                  </h4>
                  <span className="text-[11px] font-mono" style={{ color: isDark ? '#949CA8' : '#5F666E' }}>
                    Updates total &amp; live preview cards immediately
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium mb-1" style={{ color: isDark ? '#949CA8' : '#5F666E' }}>
                      Client Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={client}
                      onChange={(e) => setClient(e.target.value)}
                      placeholder="e.g., Manila Bay Infrastructure"
                      className="w-full rounded-lg border px-3 py-2 text-xs outline-none focus:ring-2"
                      style={{
                        backgroundColor: isDark ? '#12151A' : '#F8F9FB',
                        borderColor: isDark ? '#242A33' : '#E4E7EC',
                        color: isDark ? '#F3F5F8' : '#181B20',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium mb-1" style={{ color: isDark ? '#949CA8' : '#5F666E' }}>
                      Crane / Logistics Scope
                    </label>
                    <input
                      type="text"
                      value={equipment}
                      onChange={(e) => setEquipment(e.target.value)}
                      placeholder="e.g., 200T Mobile Crane · Batangas"
                      className="w-full rounded-lg border px-3 py-2 text-xs outline-none focus:ring-2"
                      style={{
                        backgroundColor: isDark ? '#12151A' : '#F8F9FB',
                        borderColor: isDark ? '#242A33' : '#E4E7EC',
                        color: isDark ? '#F3F5F8' : '#181B20',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium mb-1" style={{ color: isDark ? '#949CA8' : '#5F666E' }}>
                      Amount (PHP ₱) *
                    </label>
                    <input
                      type="number"
                      min="0.01"
                      step="any"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full rounded-lg border px-3 py-2 text-xs font-mono outline-none focus:ring-2"
                      style={{
                        backgroundColor: isDark ? '#12151A' : '#F8F9FB',
                        borderColor: isDark ? '#242A33' : '#E4E7EC',
                        color: isDark ? '#F3F5F8' : '#181B20',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium mb-1" style={{ color: isDark ? '#949CA8' : '#5F666E' }}>
                      Semantic Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as InvoiceStatus)}
                      className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                      style={{
                        backgroundColor: isDark ? '#12151A' : '#F8F9FB',
                        borderColor: isDark ? '#242A33' : '#E4E7EC',
                        color: isDark ? '#F3F5F8' : '#181B20',
                      }}
                    >
                      <option value="paid">Paid (Emerald #10B981)</option>
                      <option value="due_soon">Due Soon (Amber #F59E0B)</option>
                      <option value="overdue">Overdue (Rose #F43F5E)</option>
                      <option value="unpaid">Unpaid (Steel Blue #3B82F6)</option>
                      <option value="draft">Draft (Slate #64748B)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onShowCreateFormChange(false)}
                    className="rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer"
                    style={{
                      borderColor: isDark ? '#242A33' : '#E4E7EC',
                      color: isDark ? '#949CA8' : '#5F666E',
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:brightness-110 transition-all"
                    style={{ backgroundColor: accent }}
                  >
                    Add to Ledger
                  </button>
                </div>
              </form>
            )}

            {/* Status Filter Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {(['all', ...STATUS_CYCLE] as const).map((filterKey) => {
                const count =
                  filterKey === 'all'
                    ? invoices.length
                    : invoices.filter((i) => i.status === filterKey).length
                const active = statusFilter === filterKey
                return (
                  <button
                    key={filterKey}
                    type="button"
                    onClick={() => setStatusFilter(filterKey)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide border transition-all cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? accent
                        : isDark
                          ? '#12151A'
                          : '#FFFFFF',
                      borderColor: active
                        ? accent
                        : isDark
                          ? '#242A33'
                          : '#E4E7EC',
                      color: active ? '#FFFFFF' : isDark ? '#949CA8' : '#5F666E',
                    }}
                  >
                    {filterKey.replace('_', ' ')}
                    <span className="font-mono opacity-80">({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Interactive Invoice Table */}
            <div
              className="mt-3 rounded-xl border overflow-hidden"
              style={{
                backgroundColor: isDark ? '#12151A' : '#FFFFFF',
                borderColor: isDark ? '#242A33' : '#E4E7EC',
              }}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      className="border-b text-[10.5px] font-mono uppercase tracking-wider"
                      style={{
                        borderColor: isDark ? '#242A33' : '#E4E7EC',
                        backgroundColor: isDark ? '#181C23' : '#F8F9FB',
                        color: isDark ? '#949CA8' : '#5F666E',
                      }}
                    >
                      <th className="py-2.5 px-4 font-semibold">Invoice</th>
                      <th className="py-2.5 px-4 font-semibold">Client &amp; Dispatch</th>
                      <th className="py-2.5 px-4 font-semibold">Status (Click to Cycle)</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Amount</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInvoices.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="py-8 text-center text-xs"
                          style={{ color: isDark ? '#949CA8' : '#5F666E' }}
                        >
                          No invoices match this status filter. Try clicking "+ Create Invoice" above.
                        </td>
                      </tr>
                    ) : (
                      filteredInvoices.map((inv) => (
                        <tr
                          key={inv.id}
                          className="border-b last:border-b-0 transition-colors"
                          style={{ borderColor: isDark ? '#1C2129' : '#EDF0F4' }}
                        >
                          <td className="py-3 px-4 font-mono text-xs font-semibold whitespace-nowrap">
                            {inv.invoiceNo}
                            <div
                              className="text-[10.5px] font-sans font-normal mt-0.5"
                              style={{ color: isDark ? '#949CA8' : '#5F666E' }}
                            >
                              {inv.dueDate}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="text-xs font-semibold">{inv.client}</div>
                            <div
                              className="text-[11px] mt-0.5"
                              style={{ color: isDark ? '#949CA8' : '#5F666E' }}
                            >
                              {inv.equipment}
                            </div>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <StatusBadge
                              status={inv.status}
                              forceMode={sandboxMode}
                              interactive
                              onClick={() => onCycleStatus(inv.id)}
                              title="Click to cycle to the next semantic status"
                            />
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-xs font-bold whitespace-nowrap">
                            {formatPHP(inv.amount)}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => onDeleteInvoice(inv.id)}
                              className="p-1.5 rounded-md opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                              style={{ color: '#F43F5E' }}
                              aria-label={`Delete invoice ${inv.invoiceNo}`}
                              title="Remove sample invoice"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE WCAG CONTRAST TESTER */}
      {activeTab === 'contrast' && (
        <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--fg)] mb-1.5">
                Foreground / Text Token
              </label>
              <select
                value={fgHex}
                onChange={(e) => setFgHex(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs font-medium text-[var(--fg)] focus-ring"
              >
                {ALL_CONTRAST_SWATCHES.map((s) => (
                  <option key={`fg-${s.name}-${s.hex}`} value={s.hex}>
                    {s.name} ({s.hex})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => {
                  const prevFg = fgHex
                  setFgHex(bgHex)
                  setBgHex(prevFg)
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[11px] font-semibold text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer focus-ring"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                Swap Tokens
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--fg)] mb-1.5">
                Background / Surface Token
              </label>
              <select
                value={bgHex}
                onChange={(e) => setBgHex(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs font-medium text-[var(--fg)] focus-ring"
              >
                {ALL_CONTRAST_SWATCHES.map((s) => (
                  <option key={`bg-${s.name}-${s.hex}`} value={s.hex}>
                    {s.name} ({s.hex})
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Verified Pairings */}
            <div className="pt-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-muted)] mb-2">
                Quick Vanguard Pairings
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Light Primary', fg: '#FFFFFF', bg: '#B81D24' },
                  { label: 'Dark Primary', fg: '#FFFFFF', bg: '#E0313A' },
                  { label: 'Light Body', fg: '#181B20', bg: '#F8F9FB' },
                  { label: 'Dark Body', fg: '#F3F5F8', bg: '#12151A' },
                  { label: 'Dark Muted', fg: '#949CA8', bg: '#12151A' },
                ].map((pair) => (
                  <button
                    key={pair.label}
                    type="button"
                    onClick={() => {
                      setFgHex(pair.fg)
                      setBgHex(pair.bg)
                    }}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--primary)] transition-colors cursor-pointer"
                  >
                    {pair.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Contrast Preview Card */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div
              className="rounded-xl p-6 border transition-colors duration-200 flex-1 flex flex-col justify-center"
              style={{
                backgroundColor: bgHex,
                color: fgHex,
                borderColor: 'var(--border)',
              }}
            >
              <div className="text-[11px] font-mono uppercase tracking-widest opacity-80">
                Vanguard Crane &amp; Logistics Inc.
              </div>
              <h4 className="mt-2 text-2xl font-extrabold tracking-tight">
                Core Transaction 3 — Dispatch &amp; Billing
              </h4>
              <p className="mt-2 text-sm leading-relaxed opacity-90">
                Verified WCAG 2.1 contrast check between foreground{' '}
                <code className="font-mono font-semibold">{fgHex}</code> and surface{' '}
                <code className="font-mono font-semibold">{bgHex}</code>.
              </p>
            </div>

            {/* Ratio Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
                <div className="text-[10.5px] font-mono uppercase text-[var(--fg-muted)]">
                  Contrast Ratio
                </div>
                <div className="mt-1 text-xl font-extrabold font-mono text-[var(--fg)]">
                  {contrastRatio}:1
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
                <div className="text-[10.5px] font-mono uppercase text-[var(--fg-muted)]">
                  WCAG Grade
                </div>
                <div
                  className="mt-1 text-xl font-extrabold font-mono"
                  style={{ color: wcag.pass ? '#10B981' : '#F43F5E' }}
                >
                  {wcag.label}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
                <div className="text-[10.5px] font-mono uppercase text-[var(--fg-muted)]">
                  Normal Text (AA)
                </div>
                <div
                  className="mt-1 text-sm font-bold mt-2"
                  style={{ color: contrastRatio >= 4.5 ? '#10B981' : '#F43F5E' }}
                >
                  {contrastRatio >= 4.5 ? 'PASS (≥ 4.5:1)' : 'FAIL (< 4.5:1)'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EXPORT TOKENS */}
      {activeTab === 'export' && (
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5">
              <button
                type="button"
                onClick={() => setExportFormat('css')}
                className={`rounded-md px-3 py-1.5 text-xs font-mono font-semibold cursor-pointer transition-all ${
                  exportFormat === 'css'
                    ? 'bg-[var(--surface)] text-[var(--fg)] shadow-xs'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                index.css
              </button>
              <button
                type="button"
                onClick={() => setExportFormat('tailwind')}
                className={`rounded-md px-3 py-1.5 text-xs font-mono font-semibold cursor-pointer transition-all ${
                  exportFormat === 'tailwind'
                    ? 'bg-[var(--surface)] text-[var(--fg)] shadow-xs'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                tailwind.config.js
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyExport}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] px-3.5 py-2 text-xs font-semibold text-white cursor-pointer transition-colors focus-ring"
            >
              {copiedExport ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedExport ? 'Copied to Clipboard' : 'Copy Snippet'}
            </button>
          </div>

          <pre className="rounded-xl border border-[#242A33] bg-[#0B0D10] p-4 sm:p-5 text-xs font-mono text-[#E4E7EC] overflow-x-auto leading-relaxed">
            <code>{exportFormat === 'css' ? EXPORT_CSS_SNIPPET : EXPORT_TAILWIND_SNIPPET}</code>
          </pre>
        </div>
      )}
    </div>
  )
}
