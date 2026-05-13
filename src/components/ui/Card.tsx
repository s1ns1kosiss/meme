import { motion, MotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> &
  MotionProps & {
    hover?: boolean
    glass?: boolean
  }

export function Card({ hover = true, glass = true, className, children, ...props }: CardProps) {
  return (
    <motion.div
      whileHover={
        hover
          ? { scale: 1.03, y: -4, boxShadow: '0 20px 60px rgba(124,58,237,0.25)' }
          : undefined
      }
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'rounded-2xl border transition-colors duration-200',
        glass
          ? 'glass dark:border-dark-border border-gray-200'
          : 'bg-dark-surface dark:border-dark-border border-gray-200',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
