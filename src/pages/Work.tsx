import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Badge } from '@/components/ui/Badge'
import { PROJECTS } from '@/lib/constants'
import { staggerContainer, filterItemVariant } from '@/lib/animations'
import { ExternalLink } from 'lucide-react'

type Category = 'Todos' | 'Web' | 'App' | 'Branding'
const CATEGORIES: Category[] = ['Todos', 'Web', 'App', 'Branding']

export function Work() {
  const [active, setActive] = useState<Category>('Todos')

  const filtered = active === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.category === active)

  return (
    <PageWrapper>
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            badge="Portafolio"
            title="Nuestro trabajo"
            subtitle="Proyectos que combinan estrategia, diseño y tecnología para crear resultados extraordinarios."
          />

          <div className="flex items-center justify-center gap-2 mt-12 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-medium font-sans transition-all duration-200 ${
                  active === cat
                    ? 'text-white'
                    : 'dark:text-text-muted text-gray-500 dark:hover:text-text-primary hover:text-gray-900 dark:hover:bg-white/5 hover:bg-gray-100'
                }`}
              >
                {active === cat && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-xl bg-primary"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>

          <motion.div
            layout
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  variants={filterItemVariant}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                  className="group relative"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] dark:bg-dark-surface bg-gray-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                      <Badge color="primary" className="mb-3 w-fit">{project.category}</Badge>
                      <h3 className="font-display text-xl font-bold text-white mb-1">{project.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((t) => (
                          <span key={t} className="text-xs text-gray-300 bg-white/10 px-2.5 py-1 rounded-full">
                            {t}
                          </span>
                        ))}
                      </div>
                      <button className="flex items-center gap-2 text-sm text-primary font-medium group/btn w-fit">
                        <span>Ver proyecto</span>
                        <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 flex items-start justify-between">
                    <div>
                      <h3 className="font-display font-semibold dark:text-text-primary text-gray-900">{project.title}</h3>
                      <p className="text-sm text-text-muted">{project.category}</p>
                    </div>
                    <div
                      className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                      style={{ background: project.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  )
}
