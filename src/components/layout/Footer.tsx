import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code2, AtSign, Users, Palette } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const links = {
  Pages: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'UI Design', href: '/work' },
    { label: 'Development', href: '/work' },
    { label: 'Branding', href: '/work' },
    { label: 'Strategy', href: '/about' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Team', href: '/about' },
    { label: 'Blog', href: '/' },
    { label: 'Careers', href: '/' },
  ],
}

const socials = [
  { icon: Code2, href: '#', label: 'GitHub' },
  { icon: AtSign, href: '#', label: 'Twitter' },
  { icon: Users, href: '#', label: 'LinkedIn' },
  { icon: Palette, href: '#', label: 'Dribbble' },
]

export function Footer() {
  return (
    <footer className="relative dark:bg-dark-surface bg-gray-50 border-t dark:border-dark-border border-gray-200 overflow-hidden">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-accent origin-left"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <span className="font-display text-white font-bold text-sm">NX</span>
              </div>
              <span className="font-display font-bold dark:text-text-primary text-gray-900 text-lg">Nexus UI</span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Estudio de diseño y desarrollo digital. Creamos experiencias que conectan marcas con personas.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg dark:bg-white/5 bg-gray-100 flex items-center justify-center text-text-muted hover:text-primary hover:dark:bg-primary/10 hover:bg-primary/10 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          {Object.entries(links).map(([title, items]) => (
            <motion.div key={title} variants={fadeInUp}>
              <h4 className="font-display font-semibold dark:text-text-primary text-gray-900 mb-4 text-sm">{title}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.href}
                      className="text-sm text-text-muted hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 pt-6 border-t dark:border-dark-border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            &copy; {new Date().getFullYear()} Nexus UI. Todos los derechos reservados.
          </p>
          <p className="text-text-muted text-xs">
            Diseñado y construido con{' '}
            <span className="text-primary">React + Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
