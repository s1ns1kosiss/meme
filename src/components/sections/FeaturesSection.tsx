import { motion } from 'framer-motion'
import { Layers, Zap, Shield } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const features = [
  {
    icon: Layers,
    title: 'Diseño de sistemas',
    desc: 'Creamos sistemas de diseño escalables, coherentes y fáciles de mantener para equipos de cualquier tamaño.',
    color: 'from-violet-500 to-purple-600',
    glow: 'rgba(124,58,237,0.3)',
  },
  {
    icon: Zap,
    title: 'Desarrollo ultrarrápido',
    desc: 'Código limpio y optimizado que garantiza experiencias de usuario fluidas con métricas Core Web Vitals perfectas.',
    color: 'from-cyan-500 to-blue-600',
    glow: 'rgba(6,182,212,0.3)',
  },
  {
    icon: Shield,
    title: 'Calidad garantizada',
    desc: 'Testing exhaustivo, accesibilidad WCAG 2.1 y auditorías de rendimiento en cada entrega de proyecto.',
    color: 'from-emerald-500 to-teal-600',
    glow: 'rgba(16,185,129,0.3)',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          badge="Servicios"
          title="Todo lo que necesitas"
          subtitle="Desde el primer píxel hasta el despliegue en producción, cubrimos cada aspecto de tu producto digital."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.map((f) => {
            const Icon = f.icon
            return (
              <motion.div key={f.title} variants={fadeInUp}>
                <Card className="p-8 h-full group">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    style={{ boxShadow: `0 8px 32px ${f.glow}` }}
                  >
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="font-display text-xl font-bold dark:text-text-primary text-gray-900 mb-3">
                    {f.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">{f.desc}</p>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
