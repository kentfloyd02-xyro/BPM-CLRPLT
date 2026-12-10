import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { type ColorToken, getContrastRatio } from '../data/tokens'
import { SpotlightCard } from './SpotlightCard'

interface ColorSwatchCardProps {
  token: ColorToken
  onCopy: (value: string, label: string) => void
}

export function ColorSwatchCard({ token, onCopy }: ColorSwatchCardProps) {
  const [copiedKey, setCopiedKey] = useState<'hex' | 'var' | null>(null)

  const contrastOnWhite = getContrastRatio(token.hex, '#FFFFFF')
  const contrastOnDark = getContrastRatio(token.hex, '#0B0D10')
  const isLightSwatch = contrastOnWhite < 1.6

  const triggerCopy = (value: string, label: string, key: 'hex' | 'var') => {
    onCopy(value, label)
    setCopiedKey(key)
    window.setTimeout(() => setCopiedKey(null), 1500)
  }

  return (
    <SpotlightCard className="group flex flex-col hover:-translate-y-0.5">
      {/* Color Swatch Block */}
      <button
        type="button"
        onClick={() => triggerCopy(token.hex, `${token.name} (${token.hex})`, 'hex')}
        className="relative h-24 w-full cursor-pointer text-left focus-ring rounded-t-[11px] overflow-hidden"
        style={{ backgroundColor: token.hex }}
        aria-label={`Copy ${token.name} hex ${token.hex}`}
      >
        {isLightSwatch && (
          <div className="absolute inset-x-0 bottom-0 h-px bg-[#E4E7EC] dark:bg-[#242A33]" />
        )}

        {/* Top-right copy badge on hover */}
        <div
          className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-mono font-medium backdrop-blur-md transition-all duration-150 ${
            copiedKey === 'hex'
              ? 'opacity-100 scale-100 bg-emerald-600 text-white shadow-sm'
              : isLightSwatch
                ? 'opacity-0 group-hover:opacity-100 bg-[#181B20]/80 text-white'
                : 'opacity-0 group-hover:opacity-100 bg-black/45 text-white border border-white/15'
          }`}
        >
          {copiedKey === 'hex' ? (
            <>
              <Check className="h-3 w-3" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              {token.hex}
            </>
          )}
        </div>

        {/* Contrast pill in bottom-left on hover */}
        <div
          className={`absolute bottom-2 left-2.5 rounded px-1.5 py-0.5 text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-150 ${
            isLightSwatch ? 'bg-[#181B20]/75 text-white' : 'bg-black/40 text-white/90'
          }`}
        >
          {token.category === 'light' ? `${contrastOnWhite}:1 vs #FFF` : `${contrastOnDark}:1 vs #0B0D10`}
        </div>
      </button>

      {/* Metadata Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-3.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[13px] font-bold tracking-tight text-[var(--fg)] leading-snug">
              {token.name}
            </h3>
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => triggerCopy(token.hex, `${token.name} hex`, 'hex')}
              className="font-mono text-[11px] font-medium text-[var(--fg-muted)] hover:text-[var(--primary)] transition-colors cursor-pointer focus-ring rounded"
              title="Click to copy hex"
            >
              {token.hex}
            </button>
            <span className="text-[var(--border)]">·</span>
            <button
              type="button"
              onClick={() => triggerCopy(`var(${token.cssVar})`, `${token.name} CSS var`, 'var')}
              className="font-mono text-[10px] text-[var(--fg-muted)] hover:text-[var(--primary)] transition-colors cursor-pointer focus-ring rounded truncate"
              title={`Click to copy var(${token.cssVar})`}
            >
              {copiedKey === 'var' ? 'Copied var!' : token.cssVar}
            </button>
          </div>
        </div>

        <p className="mt-2 pt-2 border-t border-[var(--border-subtle)] text-[11px] text-[var(--fg-muted)] leading-snug">
          {token.usage}
        </p>
      </div>
    </SpotlightCard>
  )
}
