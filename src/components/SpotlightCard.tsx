import type { HTMLAttributes, MouseEvent, ReactNode } from 'react'

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function SpotlightCard({ children, className = '', onMouseMove, ...props }: SpotlightCardProps) {
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
    onMouseMove?.(e)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`spotlight-card rounded-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
