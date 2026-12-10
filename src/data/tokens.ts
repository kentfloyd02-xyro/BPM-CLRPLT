export interface ColorToken {
  id: string
  name: string
  hex: string
  cssVar: string
  usage: string
  category: 'light' | 'dark'
  secondaryHex?: string
}

export interface SemanticToken {
  id: 'paid' | 'due_soon' | 'overdue' | 'unpaid' | 'draft'
  label: string
  shortBadge: string
  hex: string
  colorName: string
  cssVar: string
  usage: string
}

export const LIGHT_MODE_TOKENS: ColorToken[] = [
  {
    id: 'vanguard-crimson',
    name: 'Vanguard Crimson',
    hex: '#B81D24',
    cssVar: '--primary',
    usage: '--primary (Light) / Charts',
    category: 'light',
  },
  {
    id: 'crimson-hover',
    name: 'Crimson Hover',
    hex: '#D1242C',
    cssVar: '--primary-hover',
    usage: '--primary-hover (Light)',
    category: 'light',
  },
  {
    id: 'charcoal-ink',
    name: 'Charcoal Ink',
    hex: '#181B20',
    cssVar: '--fg',
    usage: '--fg / Login Panel',
    category: 'light',
  },
  {
    id: 'steel-graphite',
    name: 'Steel Graphite',
    hex: '#25292E',
    cssVar: '--steel-graphite',
    usage: 'Brand / PDF Header',
    category: 'light',
  },
  {
    id: 'industrial-slate',
    name: 'Industrial Slate',
    hex: '#5F666E',
    cssVar: '--fg-muted',
    usage: '--fg-muted (Light)',
    category: 'light',
  },
  {
    id: 'brushed-silver',
    name: 'Brushed Silver',
    hex: '#E4E7EC',
    cssVar: '--border',
    usage: '--border / Soft #F8F9FB',
    category: 'light',
    secondaryHex: '#F8F9FB',
  },
]

export const DARK_MODE_TOKENS: ColorToken[] = [
  {
    id: 'crimson-bright',
    name: 'Crimson Bright',
    hex: '#E0313A',
    cssVar: '--primary',
    usage: '--primary (Dark)',
    category: 'dark',
  },
  {
    id: 'crimson-glow',
    name: 'Crimson Glow',
    hex: '#F0444D',
    cssVar: '--primary-hover',
    usage: '--primary-hover (Dark)',
    category: 'dark',
  },
  {
    id: 'obsidian-canvas',
    name: 'Obsidian Canvas',
    hex: '#0B0D10',
    cssVar: '--bg',
    usage: '--bg (Dark)',
    category: 'dark',
  },
  {
    id: 'carbon-surface',
    name: 'Carbon Surface',
    hex: '#12151A',
    cssVar: '--surface',
    usage: '--surface (Dark Cards)',
    category: 'dark',
  },
  {
    id: 'elevated-graphite',
    name: 'Elevated Graphite',
    hex: '#181C23',
    cssVar: '--surface-elevated',
    usage: '--surface-elevated',
    category: 'dark',
  },
  {
    id: 'steel-border',
    name: 'Steel Border',
    hex: '#242A33',
    cssVar: '--border',
    usage: '--border / Muted #949CA8',
    category: 'dark',
    secondaryHex: '#949CA8',
  },
]

export const SEMANTIC_TOKENS: SemanticToken[] = [
  {
    id: 'paid',
    label: 'Success / Paid / Valid',
    shortBadge: 'PAID',
    hex: '#10B981',
    colorName: 'Emerald',
    cssVar: '--status-success',
    usage: 'Completed payments, valid crane certifications, positive variance',
  },
  {
    id: 'due_soon',
    label: 'Warning / Partial / Due Soon',
    shortBadge: 'DUE SOON',
    hex: '#F59E0B',
    colorName: 'Amber',
    cssVar: '--status-warning',
    usage: 'Partial settlements, invoices due within 7 days, inspection reminders',
  },
  {
    id: 'overdue',
    label: 'Danger / Overdue / Expired',
    shortBadge: 'OVERDUE',
    hex: '#F43F5E',
    colorName: 'Rose',
    cssVar: '--status-danger',
    usage: 'Past-due receivables, expired safety permits, critical alerts',
  },
  {
    id: 'unpaid',
    label: 'Info / Unpaid / Maint. Bar',
    shortBadge: 'UNPAID',
    hex: '#3B82F6',
    colorName: 'Steel Blue',
    cssVar: '--status-info',
    usage: 'Open invoices, scheduled maintenance bar in Recharts analytics',
  },
  {
    id: 'draft',
    label: 'Neutral / Draft / Inactive',
    shortBadge: 'DRAFT',
    hex: '#64748B',
    colorName: 'Slate',
    cssVar: '--status-neutral',
    usage: 'Draft billing entries, archived dispatches, inactive equipment',
  },
]

export const ALL_CONTRAST_SWATCHES = [
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Light Canvas', hex: '#F8F9FB' },
  ...LIGHT_MODE_TOKENS.map((t) => ({ name: t.name, hex: t.hex })),
  ...DARK_MODE_TOKENS.map((t) => ({ name: t.name, hex: t.hex })),
  { name: 'Dark Text', hex: '#F3F5F8' },
  { name: 'Dark Muted', hex: '#949CA8' },
  ...SEMANTIC_TOKENS.map((t) => ({ name: `${t.shortBadge} (${t.colorName})`, hex: t.hex })),
]

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1)
  const l2 = relativeLuminance(hex2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2))
}

export function getWcagGrade(ratio: number): { label: string; pass: boolean; level: 'AAA' | 'AA' | 'AA Large' | 'Fail' } {
  if (ratio >= 7) return { label: 'AAA', pass: true, level: 'AAA' }
  if (ratio >= 4.5) return { label: 'AA', pass: true, level: 'AA' }
  if (ratio >= 3) return { label: 'AA Large', pass: true, level: 'AA Large' }
  return { label: 'Fail', pass: false, level: 'Fail' }
}

export const EXPORT_CSS_SNIPPET = `:root {
  /* Vanguard Primary Brand & Light Mode */
  --primary: #B81D24;
  --primary-hover: #D1242C;
  --bg: #F8F9FB;
  --surface: #FFFFFF;
  --fg: #181B20;
  --steel-graphite: #25292E;
  --fg-muted: #5F666E;
  --border: #E4E7EC;

  /* Semantic Status & Recharts */
  --status-success: #10B981;
  --status-warning: #F59E0B;
  --status-danger: #F43F5E;
  --status-info: #3B82F6;
  --status-neutral: #64748B;
}

.dark {
  /* Vanguard Dark Mode Accent & Layered Surfaces */
  --primary: #E0313A;
  --primary-hover: #F0444D;
  --bg: #0B0D10;
  --surface: #12151A;
  --surface-elevated: #181C23;
  --fg: #F3F5F8;
  --fg-muted: #949CA8;
  --border: #242A33;
}`

export const EXPORT_TAILWIND_SNIPPET = `// tailwind.config.js (Vanguard Core Transaction 3)
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        vanguard: {
          crimson: '#B81D24',
          'crimson-hover': '#D1242C',
          'crimson-bright': '#E0313A',
          'crimson-glow': '#F0444D',
          charcoal: '#181B20',
          graphite: '#25292E',
          slate: '#5F666E',
          silver: '#E4E7EC',
          canvas: '#F8F9FB',
          obsidian: '#0B0D10',
          carbon: '#12151A',
          elevated: '#181C23',
          'steel-border': '#242A33',
        },
        status: {
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#F43F5E',
          info: '#3B82F6',
          neutral: '#64748B',
        },
      },
    },
  },
}`
