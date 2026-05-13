import { cn } from '@/lib/utils'
import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react'

const baseClass =
  'w-full rounded-xl border bg-white/5 dark:bg-white/5 border-dark-border dark:border-dark-border border-gray-200 px-4 py-3 text-sm text-text-primary dark:text-text-primary text-gray-900 placeholder-text-muted outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 font-sans'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(baseClass, className)} {...props} />
  )
)
Input.displayName = 'Input'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(baseClass, 'resize-none', className)} {...props} />
  )
)
Textarea.displayName = 'Textarea'
