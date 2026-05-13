import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  glow?: boolean
}

const styles: Record<Variant, string> = {
  primary:
    'bg-primary text-white hover:bg-violet-500 shadow-lg hover:shadow-primary/40',
  outline:
    'border border-primary text-primary hover:bg-primary/10 dark:text-violet-400',
  ghost:
    'text-text-muted hover:text-text-primary hover:bg-white/5',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', glow, className, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={cn(
          'relative inline-flex items-center gap-2 rounded-xl font-medium font-sans transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
          styles[variant],
          sizes[size],
          glow && 'animate-pulse-glow',
          className
        )}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
