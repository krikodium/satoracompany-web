'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import { ChevronDown, Check } from 'lucide-react'

type Option = { value: string; label: string }

const SUBJECT_OPTIONS: Option[] = [
  { value: 'consulta', label: 'Consulta general' },
  { value: 'pedido', label: 'Estado de pedido' },
  { value: 'devolucion', label: 'Devolución' },
  { value: 'talla', label: 'Consulta de talla' },
  { value: 'otro', label: 'Otro' },
]

function SubjectSelect({
  value,
  onChange,
  options,
  placeholder = 'Selecciona un asunto',
}: {
  value: string
  onChange: (val: string) => void
  options: Option[]
  placeholder?: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [highlightIndex, setHighlightIndex] = useState<number>(-1)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      const currentIndex = options.findIndex(o => o.value === value)
      setHighlightIndex(currentIndex >= 0 ? currentIndex : 0)
    }
  }, [isOpen, options, value])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      setIsOpen(true)
      return
    }
    if (!isOpen) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlightIndex(prev => (prev + 1) % options.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlightIndex(prev => (prev - 1 + options.length) % options.length)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      const opt = options[highlightIndex]
      if (opt) {
        onChange(opt.value)
        setIsOpen(false)
      }
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setIsOpen(false)
    }
  }

  const selectedLabel = options.find(o => o.value === value)?.label

  return (
    <div className="relative" ref={containerRef}>
      <div
        role="button"
        tabIndex={0}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(o => !o)}
        onKeyDown={handleKeyDown}
        className="input flex items-center justify-between cursor-pointer select-none"
      >
        <span className={`truncate ${value ? 'text-black' : 'text-gray-400'}`}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown className="h-4 w-4 text-gray-500" />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            role="listbox"
            className="absolute z-20 mt-1 w-full bg-white border border-gray-200 shadow-lg rounded-md overflow-hidden"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value
              const isHighlighted = idx === highlightIndex
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightIndex(idx)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onChange(opt.value)
                    setIsOpen(false)
                  }}
                  className={`px-4 py-2 text-sm flex items-center justify-between cursor-pointer transition-colors ${
                    isHighlighted ? 'bg-black text-white' : 'hover:bg-black hover:text-white'
                  } ${isSelected && !isHighlighted ? 'bg-gray-100' : ''}`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="h-4 w-4" />}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simular envío
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    alert('¡Mensaje enviado correctamente! Te contactaremos pronto.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen bg-sand-50">
      <Header />
      
      <main className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Contactanos
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Estamos aquí para ayudarte. Envíanos tu consulta y te responderemos a la brevedad.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Información de contacto */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Información de Contacto
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cacao-100 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-cacao-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600">hola@satora.com</p>
                      <p className="text-sm text-gray-500">Respuesta en 24 horas</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cacao-100 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-cacao-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Teléfono</h3>
                      <p className="text-gray-600">+54 11 1234-5678</p>
                      <p className="text-sm text-gray-500">Lunes a Viernes 9:00-18:00</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cacao-100 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-cacao-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Ubicación</h3>
                      <p className="text-gray-600">Buenos Aires, Argentina</p>
                      <p className="text-sm text-gray-500">Showroom con cita previa</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-cacao-100 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-cacao-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Horarios</h3>
                      <p className="text-gray-600">Lunes a Viernes: 9:00 - 18:00</p>
                      <p className="text-gray-600">Sábados: 10:00 - 14:00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preguntas frecuentes */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-sand-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Preguntas Frecuentes
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900">¿Hacen envíos a todo el país?</h4>
                    <p className="text-sm text-gray-600">Sí, realizamos envíos a todo Argentina con seguimiento incluido.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">¿Cuánto demora la entrega?</h4>
                    <p className="text-sm text-gray-600">Los envíos a CABA demoran 24-48hs, al interior 3-5 días hábiles.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">¿Aceptan devoluciones?</h4>
                    <p className="text-sm text-gray-600">Sí, tienes 30 días para devolver tu compra en perfecto estado.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Formulario de contacto */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-lg shadow-sm border border-sand-200 p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Envíanos un Mensaje
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input"
                      placeholder="+54 11 1234-5678"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Asunto *
                    </label>
                    <SubjectSelect
                      value={formData.subject}
                      onChange={(val) => setFormData(prev => ({ ...prev, subject: val }))}
                      options={SUBJECT_OPTIONS}
                      placeholder="Selecciona un asunto"
                    />
                    {/* Input oculto para validación nativa del formulario */}
                    <input type="hidden" id="subject" name="subject" value={formData.subject} required />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="input resize-none"
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center ${
                    isSubmitting
                      ? 'bg-sand-300 text-gray-500 cursor-not-allowed'
                      : 'bg-cacao-600 text-white hover:bg-cacao-700'
                  }`}
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Enviar Mensaje
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

