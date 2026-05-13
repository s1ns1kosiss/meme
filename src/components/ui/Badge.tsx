import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

type Color = 'primary' | 'accent' | 'success' | 'warning' | 'default'

const colors: Record<Color, string> = {
  primary: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
  accent: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
  success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  default: 'bg-white/5 text-text-muted border-white/10',
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: Color
}

export function Badge({ color = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium font-sans tracking-wide',
        colors[color],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
