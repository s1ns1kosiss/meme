import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useCounter } from '@/hooks/useCounter'
import { STATS } from '@/lib/constants'
import { staggerContainer, fadeInUp } from '@/lib/animations'

function StatCard({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const count = useCounter(value, 2000, start)
  return (
    <div className="text-center">
      <div className="font-display text-5xl md:text-6xl font-bold gradient-text mb-2">
        {count}{suffix}
      </div>
      <p className="text-text-muted text-sm font-sans">{label}</p>
    </div>
  )
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [started, setStarted] = useState(false)

  if (inView && !started) setStarted(true)

  return (
    <section
      ref={ref}
      className="py-24 px-4 sm:px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 dark:bg-dark-surface bg-gray-50" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-10"
        >
          {STATS.map((stat) => (
            <motion.div key={stat.label} variants={fadeInUp}>
              <StatCard
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                start={started}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
