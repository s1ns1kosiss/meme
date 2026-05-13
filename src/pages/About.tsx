import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { TIMELINE, SKILLS, TEAM } from '@/lib/constants'
import { staggerContainer, fadeInUp, slideInLeft, slideInRight } from '@/lib/animations'

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium dark:text-text-primary text-gray-700 font-sans">{name}</span>
        <span className="text-sm text-text-muted font-sans">{level}%</span>
      </div>
      <div className="h-2 dark:bg-dark-border bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        />
      </div>
    </div>
  )
}

export function About() {
  return (
    <PageWrapper>
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">

          {/* Split Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <Badge color="primary" className="mb-6">Sobre nosotros</Badge>
              <h1 className="font-display text-4xl md:text-5xl font-bold dark:text-text-primary text-gray-900 mb-6 leading-tight">
                Transformamos ideas en{' '}
                <span className="gradient-text">experiencias</span>
              </h1>
              <p className="text-text-muted text-lg leading-relaxed mb-6">
                Somos un estudio de diseño y desarrollo digital con sede en Madrid. Nos especializamos en crear
                productos digitales que combinan belleza visual con funcionalidad impecable.
              </p>
              <p className="text-text-muted leading-relaxed">
                Nuestro enfoque multidisciplinario nos permite atacar cada proyecto desde múltiples ángulos:
                estrategia de marca, diseño de interfaz, ingeniería de software y optimización de conversión.
              </p>
            </motion.div>

            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary to-accent mx-auto mb-6 flex items-center justify-center shadow-2xl glow-primary animate-float">
                      <span className="font-display text-white text-5xl font-bold">NX</span>
                    </div>
                    <p className="font-display text-2xl font-bold dark:text-text-primary text-gray-900">Nexus UI Studio</p>
                    <p className="text-text-muted mt-2">Madrid, España</p>
                  </div>
                </div>
                <div className="absolute inset-0 glass rounded-3xl" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-accent">5+</div>
                  <div className="text-xs text-text-muted">años</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Timeline */}
          <div className="mb-24">
            <SectionTitle badge="Historia" title="Nuestro camino" centered={false} />
            <div className="mt-12 relative">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="space-y-10"
              >
                {TIMELINE.map((item, i) => (
                  <motion.div key={i} variants={fadeInUp} className="pl-16 relative">
                    <div className="absolute left-0 top-1 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg text-xs font-display font-bold text-white">
                      {item.year.slice(2)}
                    </div>
                    <Badge color="default" className="mb-2">{item.year}</Badge>
                    <h3 className="font-display text-xl font-bold dark:text-text-primary text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-text-muted leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Skills */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <div>
              <SectionTitle badge="Habilidades" title="Lo que hacemos" centered={false} />
              <div className="mt-10">
                {SKILLS.map((skill) => (
                  <SkillBar key={skill.name} {...skill} />
                ))}
              </div>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-2 gap-4 content-start"
            >
              {[
                { n: '200+', l: 'Proyectos entregados' },
                { n: '98%', l: 'Clientes satisfechos' },
                { n: '5+', l: 'Años de experiencia' },
                { n: '30+', l: 'Países alcanzados' },
              ].map((s) => (
                <motion.div key={s.l} variants={fadeInUp}>
                  <Card className="p-6 text-center">
                    <div className="font-display text-4xl font-bold gradient-text mb-2">{s.n}</div>
                    <p className="text-text-muted text-sm">{s.l}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Team */}
          <div>
            <SectionTitle badge="Equipo" title="Las personas detrás" subtitle="Un equipo pequeño pero extraordinario, apasionado por el diseño y la tecnología." />
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {TEAM.map((member) => (
                <motion.div key={member.name} variants={fadeInUp}>
                  <Card className="p-8 text-center group">
                    <div className="relative w-24 h-24 mx-auto mb-5">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full rounded-2xl object-cover dark:bg-dark-surface bg-gray-100 border-2 border-primary/20 group-hover:border-primary/60 transition-colors"
                      />
                      <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-emerald-500 border-2 dark:border-dark-surface border-white" />
                    </div>
                    <h3 className="font-display font-bold dark:text-text-primary text-gray-900 text-lg mb-1">{member.name}</h3>
                    <Badge color="primary" className="mb-4">{member.role}</Badge>
                    <p className="text-text-muted text-sm leading-relaxed">{member.bio}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>
    </PageWrapper>
  )
}
