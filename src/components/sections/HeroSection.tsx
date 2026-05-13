import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ParticleCanvas } from './ParticleCanvas'
import { letterVariant, staggerFast, fadeInUp } from '@/lib/animations'

const title = 'Nexus UI'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden dark-gradient-bg">
      <ParticleCanvas />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-bg/80 pointer-events-none" />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <Badge color="primary">
            <Sparkles size={12} />
            Diseño & Desarrollo Premium
          </Badge>
        </motion.div>

        <motion.h1
          variants={staggerFast}
          initial="hidden"
          animate="visible"
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold mb-6 leading-none tracking-tight"
        >
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariant}
              className={`inline-block ${char === ' ' ? 'w-8' : ''} gradient-text`}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
          className="text-text-muted text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed text-balance"
        >
          Creamos interfaces digitales que conectan marcas con personas. Diseño impecable, código perfecto.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/work">
            <Button size="lg" glow className="group">
              Ver proyectos
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg">
              Hablemos
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-16 flex items-center justify-center gap-8 text-sm text-text-muted"
        >
          {['200+ Proyectos', '98% Satisfacción', '5 Años'].map((stat) => (
            <div key={stat} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              {stat}
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-primary/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}
