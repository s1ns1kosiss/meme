import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, AtSign, Code2, Users, CheckCircle, Send } from 'lucide-react'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { slideInLeft, slideInRight } from '@/lib/animations'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface Errors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'hola@nexus-ui.com' },
  { icon: MapPin, label: 'Ubicación', value: 'Madrid, España' },
]

const SOCIALS = [
  { icon: Code2, label: 'GitHub', handle: '@nexus-ui' },
  { icon: AtSign, label: 'Twitter', handle: '@nexusui' },
  { icon: Users, label: 'LinkedIn', handle: 'Nexus UI Studio' },
]

export function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = (): boolean => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = 'El nombre es requerido'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Email inválido'
    if (!form.subject.trim()) e.subject = 'El asunto es requerido'
    if (form.message.trim().length < 10) e.message = 'El mensaje debe tener al menos 10 caracteres'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  const field = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  return (
    <PageWrapper>
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            badge="Contacto"
            title="Hablemos"
            subtitle="¿Tienes un proyecto en mente? Cuéntanos y te respondemos en menos de 24 horas."
          />

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-3"
            >
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center min-h-[400px]"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mb-6"
                    >
                      <CheckCircle size={40} className="text-emerald-400" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-bold dark:text-text-primary text-gray-900 mb-3">
                      ¡Mensaje enviado!
                    </h3>
                    <p className="text-text-muted mb-8">
                      Gracias por contactarnos. Te responderemos en las próximas 24 horas.
                    </p>
                    <Button variant="outline" onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}>
                      Enviar otro mensaje
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="glass rounded-3xl p-8 space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium dark:text-text-primary text-gray-700 mb-2 font-sans">
                          Nombre *
                        </label>
                        <Input
                          placeholder="Tu nombre"
                          value={form.name}
                          onChange={(e) => field('name', e.target.value)}
                          className={errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
                        />
                        {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium dark:text-text-primary text-gray-700 mb-2 font-sans">
                          Email *
                        </label>
                        <Input
                          type="email"
                          placeholder="tu@email.com"
                          value={form.email}
                          onChange={(e) => field('email', e.target.value)}
                          className={errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
                        />
                        {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium dark:text-text-primary text-gray-700 mb-2 font-sans">
                        Asunto *
                      </label>
                      <Input
                        placeholder="¿En qué podemos ayudarte?"
                        value={form.subject}
                        onChange={(e) => field('subject', e.target.value)}
                        className={errors.subject ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
                      />
                      {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium dark:text-text-primary text-gray-700 mb-2 font-sans">
                        Mensaje *
                      </label>
                      <Textarea
                        rows={6}
                        placeholder="Cuéntanos sobre tu proyecto..."
                        value={form.message}
                        onChange={(e) => field('message', e.target.value)}
                        className={errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
                      />
                      {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                    </div>
                    <Button type="submit" size="lg" className="w-full justify-center group" disabled={loading}>
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full inline-block"
                          />
                          Enviando...
                        </span>
                      ) : (
                        <>
                          Enviar mensaje
                          <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Info lateral */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="glass rounded-3xl p-8">
                <h3 className="font-display font-bold dark:text-text-primary text-gray-900 text-lg mb-6">
                  Información de contacto
                </h3>
                <div className="space-y-5">
                  {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className="text-primary" />
                      </div>
                      <div>
                        <div className="text-xs text-text-muted">{label}</div>
                        <div className="text-sm dark:text-text-primary text-gray-900 font-medium">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-3xl p-8">
                <h3 className="font-display font-bold dark:text-text-primary text-gray-900 text-lg mb-6">
                  Redes sociales
                </h3>
                <div className="space-y-4">
                  {SOCIALS.map(({ icon: Icon, label, handle }) => (
                    <a
                      key={label}
                      href="#"
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-11 h-11 rounded-xl dark:bg-white/5 bg-gray-50 border dark:border-dark-border border-gray-200 flex items-center justify-center flex-shrink-0 group-hover:border-primary/40 group-hover:bg-primary/10 transition-all">
                        <Icon size={18} className="dark:text-text-muted text-gray-500 group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <div className="text-xs text-text-muted">{label}</div>
                        <div className="text-sm dark:text-text-primary text-gray-900 font-medium group-hover:text-primary transition-colors">{handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm text-emerald-400 font-medium">Disponible para proyectos</span>
                </div>
                <p className="text-text-muted text-sm leading-relaxed">
                  Actualmente tenemos capacidad para 2 proyectos nuevos este mes. ¡Contáctanos pronto!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
