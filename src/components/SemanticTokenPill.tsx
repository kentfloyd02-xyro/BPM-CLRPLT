import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { type SemanticToken } from '../data/tokens'
import { SpotlightCard } from './SpotlightCard'

interface SemanticTokenPillProps {
  token: SemanticToken
  onCopy: (value: string, label: string) => void
}

export function SemanticTokenPill({ token, onCopy }: SemanticTokenPillProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    onCopy(token.hex, `${token.label} (${token.hex})`)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <SpotlightCard className="group hover:-translate-y-0.5">
      <button
        type="button"
        onClick={handleCopy}
        className="relative z-10 flex w-full items-center gap-3 px-4 py-3.5 text-left cursor-pointer focus-ring rounded-xl"
        title={`Click to copy ${token.hex}`}
      >
        <span
          className="h-3.5 w-3.5 rounded-full shrink-0 ring-4 transition-transform duration-150 group-hover:scale-110"
          style={{
            backgroundColor: token.hex,
            boxShadow: `0 0 0 4px ${token.hex}22`,
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-bold text-[#181B20] dark:text-[#F3F5F8] leading-snug">
            {token.label}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-1 font-mono text-[11px] text-[#5F666E] dark:text-[#949CA8]">
            <span>{token.hex}</span>
            <span className="opacity-75">({token.colorName})</span>
          </div>
        </div>
        <span className="text-[var(--fg-muted)] opacity-0 group-hover:opacity-100 transition-opacity">
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
        </span>
      </button>
    </SpotlightCard>
  )
}
