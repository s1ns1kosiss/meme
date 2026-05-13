import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { TESTIMONIALS } from '@/lib/constants'

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = (delta: number) => {
    setDirection(delta)
    setActive((prev) => (prev + delta + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const t = TESTIMONIALS[active]

  return (
    <section className="py-24 px-4 sm:px-6 dark:bg-dark-surface bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          badge="Testimonios"
          title="Lo que dicen nuestros clientes"
        />

        <div className="mt-16 relative">
          <div className="absolute -top-6 left-8 text-primary/20">
            <Quote size={80} />
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-8 md:p-12 relative z-10"
            >
              <p className="text-lg md:text-xl dark:text-text-primary text-gray-800 leading-relaxed mb-8 font-sans italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full bg-dark-surface border-2 border-primary/30"
                />
                <div>
                  <div className="font-display font-semibold dark:text-text-primary text-gray-900">{t.name}</div>
                  <div className="text-sm text-text-muted">{t.role}</div>
                </div>
                <div className="ml-auto flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-4 text-amber-400">★</div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center dark:text-text-muted text-gray-500 hover:text-primary hover:border-primary/40 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > active ? 1 : -1); setActive(i) }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 bg-primary' : 'w-2 bg-text-muted/40 hover:bg-text-muted/60'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center dark:text-text-muted text-gray-500 hover:text-primary hover:border-primary/40 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
