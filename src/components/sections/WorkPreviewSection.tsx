import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { staggerContainer, fadeInUp } from '@/lib/animations'
import { PROJECTS } from '@/lib/constants'

const preview = PROJECTS.slice(0, 6)

export function WorkPreviewSection() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          badge="Portafolio"
          title="Trabajo selecto"
          subtitle="Proyectos que demuestran nuestra capacidad para transformar ideas en experiencias digitales memorables."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {preview.map((project) => (
            <motion.div key={project.id} variants={fadeInUp} className="group relative">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-dark-surface">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <Badge color="primary" className="mb-3 w-fit">{project.category}</Badge>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs text-gray-400 bg-white/10 px-2 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="mt-4 flex items-center gap-2 text-sm text-primary font-medium hover:gap-3 transition-all">
                    Ver proyecto <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link to="/work">
            <Button variant="outline" size="lg" className="group">
              Ver todos los proyectos
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
