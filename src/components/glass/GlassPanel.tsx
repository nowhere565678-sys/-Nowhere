
import type { HTMLAttributes } from 'react'

interface GlassPanelProps
  extends HTMLAttributes<HTMLDivElement> {
  intensity?: 'light' | 'medium' | 'strong'
}

export default function GlassPanel({
  children,
  className = '',
  intensity = 'medium',
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={`glass-panel glass-${intensity} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
