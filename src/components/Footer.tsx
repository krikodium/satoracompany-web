'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, CreditCard, Shield } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Ayuda',
      links: [
        { name: 'Preguntas Frecuentes', href: '/faq' },
        { name: 'Guía de Tallas', href: '/guia-tallas' },
        { name: 'Cuidado de Joyas', href: '/cuidado-joyas' },
        { name: 'Devoluciones', href: '/devoluciones' },
        { name: 'Envíos', href: '/envios' },
      ]
    },
    {
      title: 'Información',
      links: [
        { name: 'Sobre Nosotros', href: '/sobre-nosotros' },
        { name: 'Nuestra Historia', href: '/historia' },
        { name: 'Términos y Condiciones', href: '/terminos' },
        { name: 'Política de Privacidad', href: '/privacidad' },
        { name: 'Contacto', href: '/contacto' },
      ]
    },
    {
      title: 'Categorías',
      links: [
        { name: 'Brazaletes', href: '/categoria/brazaletes' },
        { name: 'Anillos', href: '/categoria/anillos' },
        { name: 'Collares', href: '/categoria/collares' },
        { name: 'Aros', href: '/categoria/aros' },
        { name: 'Varios', href: '/categoria/varios' },
      ]
    }
  ]

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
  ]

  const paymentMethods = [
    { name: 'Visa', icon: CreditCard },
    { name: 'Mastercard', icon: CreditCard },
    { name: 'American Express', icon: CreditCard },
    { name: 'Mercado Pago', icon: Shield },
  ]

  return (
    <footer className="bg-sand-100 border-t border-sand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Mantente al día con nuestras novedades
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Recibe ofertas exclusivas y descubre las últimas tendencias en joyería
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu email"
              className="input flex-1"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary whitespace-nowrap"
            >
              Suscribirse
            </motion.button>
          </div>
        </motion.div>

        {/* Contenido principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Información de contacto */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Satora</h4>
              <p className="text-gray-600 mb-4">
                Joyería elegante y minimalista para momentos especiales
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-gray-600">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>hola@satora.com</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+54 11 1234-5678</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Buenos Aires, Argentina</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Enlaces del footer */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-cacao-600 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Redes sociales y métodos de pago */}
        <div className="border-t border-sand-200 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Redes sociales */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <span className="text-gray-600 font-medium">Síguenos:</span>
              <div className="flex space-x-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-white rounded-full text-gray-600 hover:text-cacao-600 hover:bg-sand-50 transition-colors duration-200"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>

            {/* Métodos de pago */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-4"
            >
              <span className="text-gray-600 font-medium">Medios de pago:</span>
              <div className="flex space-x-2">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <div
                      key={method.name}
                      className="p-2 bg-white rounded border border-sand-200"
                      title={method.name}
                    >
                      <Icon className="h-5 w-5 text-gray-600" />
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </div>

          {/* Línea legal */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 pt-6 border-t border-sand-200 text-center text-sm text-gray-500"
          >
            <p>
              © {currentYear} Satora. Todos los derechos reservados. | 
              <Link href="/terminos" className="hover:text-cacao-600 transition-colors ml-1">
                Términos y Condiciones
              </Link>
              {' | '}
              <Link href="/privacidad" className="hover:text-cacao-600 transition-colors">
                Política de Privacidad
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

