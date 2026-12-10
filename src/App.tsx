import { Check, Moon, Sparkles, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ColorSwatchCard } from './components/ColorSwatchCard'
import {
  INITIAL_INVOICES,
  InteractivePlayground,
  type InvoiceItem,
  formatPHP,
} from './components/InteractivePlayground'
import { LivePreviewComparison } from './components/LivePreviewComparison'
import { SemanticTokenPill } from './components/SemanticTokenPill'
import { type InvoiceStatus } from './components/StatusBadge'
import { VanguardLogo } from './components/VanguardLogo'
import { DARK_MODE_TOKENS, LIGHT_MODE_TOKENS, SEMANTIC_TOKENS } from './data/tokens'

const STATUS_ORDER: InvoiceStatus[] = ['paid', 'due_soon', 'overdue', 'unpaid', 'draft']

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [sandboxMode, setSandboxMode] = useState<'light' | 'dark'>('light')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const playgroundRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const showToast = (message: string) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200)
  }

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {})
    showToast(`Copied ${label}`)
  }

  const handleAddInvoice = (item: Omit<InvoiceItem, 'id' | 'invoiceNo'>) => {
    const nextNum = 422 + invoices.length
    const created: InvoiceItem = {
      ...item,
      id: `inv-${Date.now()}`,
      invoiceNo: `VCL-2026-0${nextNum}`,
    }
    setInvoices((prev) => [created, ...prev])
    showToast(`Added ${created.invoiceNo} (${formatPHP(created.amount)})`)
  }

  const handleCycleStatus = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== id) return inv
        const nextStatus = STATUS_ORDER[(STATUS_ORDER.indexOf(inv.status) + 1) % STATUS_ORDER.length]
        return { ...inv, status: nextStatus }
      }),
    )
  }

  const handleDeleteInvoice = (id: string) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id))
  }

  const handleResetInvoices = () => {
    setInvoices(INITIAL_INVOICES)
    showToast('Restored Core Transaction 3 sample ledger')
  }

  const handlePreviewCreateClick = (mode: 'light' | 'dark') => {
    setSandboxMode(mode)
    setShowCreateForm(true)
    playgroundRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Live totals shared with the Side-by-Side Live Preview cards
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0)
  const paidTotal = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0)
  const dueSoonTotal = invoices.filter((i) => i.status === 'due_soon').reduce((s, i) => s + i.amount, 0)
  const overdueTotal = invoices.filter((i) => i.status === 'overdue').reduce((s, i) => s + i.amount, 0)
  const unpaidTotal = invoices.filter((i) => i.status === 'unpaid').reduce((s, i) => s + i.amount, 0)
  const maxBar = Math.max(paidTotal, dueSoonTotal, overdueTotal, unpaidTotal, 1)

  const liveChartValues = [
    {
      label: 'Overdue',
      heightPct: Math.round((overdueTotal / maxBar) * 100),
      color: '#B81D24',
      amount: formatPHP(overdueTotal),
    },
    {
      label: 'Paid',
      heightPct: Math.round((paidTotal / maxBar) * 100),
      color: '#10B981',
      amount: formatPHP(paidTotal),
    },
    {
      label: 'Due Soon',
      heightPct: Math.round((dueSoonTotal / maxBar) * 100),
      color: '#F59E0B',
      amount: formatPHP(dueSoonTotal),
    },
    {
      label: 'Unpaid',
      heightPct: Math.round((unpaidTotal / maxBar) * 100),
      color: '#3B82F6',
      amount: formatPHP(unpaidTotal),
    },
  ]

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-200">
      {/* Subtle top ambient accent bar */}
      <div
        className="h-1 w-full"
        style={{
          background:
            'linear-gradient(90deg, #B81D24 0%, #E0313A 45%, #25292E 100%)',
        }}
      />

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 glass-header">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Brand Identity */}
            <div className="flex items-center gap-3.5">
              <VanguardLogo className="h-11 w-11 shrink-0" />
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--fg)] leading-tight">
                  VANGUARD CRANE &amp; LOGISTICS INC.
                </h1>
                <p className="text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[var(--fg-muted)] mt-0.5">
                  Verified System Color Palette &amp; UI Design Tokens (Core Transaction 3)
                </p>
              </div>
            </div>

            {/* Right Audit Pill + Theme Toggle */}
            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <div className="flex flex-col items-start md:items-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-semibold tracking-wide text-[var(--fg)] shadow-2xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
                  v2.0 — LIVE CODE AUDIT
                </span>
                <span className="mt-1 text-[10.5px] font-semibold tracking-wider uppercase text-[var(--fg-muted)]">
                  Light &amp; Dark Mode Design System
                </span>
              </div>

              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-semibold text-[#181B20] dark:text-[#F3F5F8] hover:border-[var(--primary)] transition-all cursor-pointer shadow-2xs focus-ring"
                aria-label="Toggle site theme"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-4 w-4 text-[#B81D24]" />
                    <span>Dark Mode</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4 text-amber-400" />
                    <span>Light Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Jump Sub-nav */}
          <nav
            aria-label="Design system sections"
            className="mt-3.5 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5F666E] dark:text-[#949CA8]"
          >
            {[
              { href: '#light-palette', label: 'Light Palette' },
              { href: '#dark-palette', label: 'Dark Surfaces' },
              { href: '#semantic-tokens', label: 'Semantic Status' },
              { href: '#live-preview', label: 'Light vs. Dark Preview' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-1 hover:bg-[var(--border)]/40 hover:text-[var(--fg)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#try-it"
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] hover:bg-[var(--primary)]/18 px-3 py-1 font-semibold transition-colors whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Try It Live
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-11">
        {/* SECTION 1: PRIMARY BRAND & LIGHT MODE PALETTE */}
        <section id="light-palette" className="scroll-mt-36">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--fg-muted)]">
              Primary Brand &amp; Light Mode Palette (index.css &amp; tailwind.config.js)
            </h2>
            <span className="text-[11px] font-mono text-[var(--fg-muted)]">
              Click any swatch to copy hex or CSS variable
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {LIGHT_MODE_TOKENS.map((token) => (
              <ColorSwatchCard key={token.id} token={token} onCopy={handleCopy} />
            ))}
          </div>
        </section>

        {/* SECTION 2: DARK MODE ACCENT & LAYERED SURFACES */}
        <section id="dark-palette" className="scroll-mt-36">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--fg-muted)]">
              Dark Mode Accent &amp; Layered Surfaces (.dark)
            </h2>
            <span className="text-[11px] font-mono text-[var(--fg-muted)]">
              3-tier dark elevation: #0B0D10 → #12151A → #181C23
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {DARK_MODE_TOKENS.map((token) => (
              <ColorSwatchCard key={token.id} token={token} onCopy={handleCopy} />
            ))}
          </div>
        </section>

        {/* SECTION 3: SEMANTIC STATUS BADGES & ANALYTICS CHART COLORS */}
        <section id="semantic-tokens" className="scroll-mt-36">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--fg-muted)]">
              Semantic Status Badges &amp; Analytics Chart Colors (StatusBadge.tsx &amp; Recharts)
            </h2>
            <span className="text-[11px] font-mono text-[var(--fg-muted)]">
              5 verified status tokens
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {SEMANTIC_TOKENS.map((token) => (
              <SemanticTokenPill key={token.id} token={token} onCopy={handleCopy} />
            ))}
          </div>
        </section>

        {/* SECTION 4: LIGHT MODE VS. DARK MODE LIVE UI PREVIEW */}
        <section id="live-preview" className="scroll-mt-36">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--fg-muted)]">
              Light Mode vs. Dark Mode Live UI Preview
            </h2>
            <span className="text-[11px] font-mono text-[var(--fg-muted)]">
              Synced with the interactive sandbox below · Click &ldquo;+ Create Invoice&rdquo; to try
            </span>
          </div>
          <LivePreviewComparison
            totalAmountFormatted={formatPHP(totalAmount)}
            chartValues={liveChartValues}
            onCreateInvoiceClick={handlePreviewCreateClick}
          />
        </section>

        {/* SECTION 5: INTERACTIVE TRY-IT PLAYGROUND */}
        <section id="try-it" ref={playgroundRef} className="scroll-mt-36">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <div>
              <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--primary)]">
                Interactive Design System Playground
              </h2>
              <p className="mt-1 text-sm text-[var(--fg-muted)]">
                Try Vanguard Core Transaction 3 live — create invoices, cycle semantic status badges, test WCAG contrast pairings, or export verified tokens.
              </p>
            </div>
          </div>

          <InteractivePlayground
            invoices={invoices}
            onAddInvoice={handleAddInvoice}
            onCycleStatus={handleCycleStatus}
            onDeleteInvoice={handleDeleteInvoice}
            onResetInvoices={handleResetInvoices}
            sandboxMode={sandboxMode}
            onSandboxModeChange={setSandboxMode}
            showCreateForm={showCreateForm}
            onShowCreateFormChange={setShowCreateForm}
            onCopy={handleCopy}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[var(--border)] bg-[var(--surface)]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--fg-muted)]">
          <div className="flex items-center gap-2">
            <VanguardLogo className="h-6 w-6" />
            <span className="font-semibold text-[var(--fg)]">
              Vanguard Crane &amp; Logistics Inc.
            </span>
            <span>· Core Transaction 3 Design System</span>
          </div>
          <div className="font-mono text-[11px]">
            v2.0 Live Code Audit · React + TypeScript + Tailwind CSS
          </div>
        </div>
      </footer>

      {/* Floating Copy / Action Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl border border-[#242A33] bg-[#181B20] px-4 py-2.5 text-xs font-medium text-[#F3F5F8] shadow-xl animate-fade-up"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <Check className="h-3.5 w-3.5" />
          </span>
          {toast}
        </div>
      )}
    </div>
  )
}

export default App
