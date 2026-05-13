import { motion } from 'framer-motion'
import { Badge } from './Badge'
import { fadeInUp, staggerContainer } from '@/lib/animations'

interface SectionTitleProps {
  badge?: string
  title: string
  subtitle?: string
  centered?: boolean
}

export function SectionTitle({ badge, title, subtitle, centered = true }: SectionTitleProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={centered ? 'text-center' : ''}
    >
      {badge && (
        <motion.div variants={fadeInUp} className={centered ? 'flex justify-center mb-4' : 'mb-4'}>
          <Badge color="primary">{badge}</Badge>
        </motion.div>
      )}
      <motion.h2
        variants={fadeInUp}
        className="font-display text-4xl md:text-5xl font-bold mb-4 dark:text-text-primary text-gray-900"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className={`text-text-muted text-lg leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        variants={fadeInUp}
        className={`mt-6 h-px bg-gradient-to-r from-primary/60 via-accent/40 to-transparent ${centered ? 'mx-auto w-24' : 'w-24'}`}
      />
    </motion.div>
  )
}
