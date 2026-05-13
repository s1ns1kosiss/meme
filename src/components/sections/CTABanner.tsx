import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { staggerContainer, fadeInUp } from '@/lib/animations'

export function CTABanner() {
  return (
    <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-dark-bg to-accent/10" />
      <div className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(124,58,237,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(6,182,212,0.1) 0%, transparent 50%)',
        }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative max-w-4xl mx-auto text-center"
      >
        <motion.div variants={fadeInUp} className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl glow-primary animate-float">
            <Sparkles size={28} className="text-white" />
          </div>
        </motion.div>

        <motion.h2
          variants={fadeInUp}
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
        >
          ¿Listo para crear algo{' '}
          <span className="gradient-text">extraordinario?</span>
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="text-text-muted text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Cuéntanos tu idea y la convertiremos en una experiencia digital que supere tus expectativas.
        </motion.p>

        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button size="lg" glow className="group w-full sm:w-auto">
              Empezar proyecto
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/work">
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/5">
              Ver portafolio
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
