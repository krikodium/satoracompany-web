'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { sampleProducts } from '@/lib/sample-data'
import { Product } from '@/types'
import { ArrowRight, Star, Sparkles } from 'lucide-react'

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simular carga de datos
    const loadProducts = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      const featured = sampleProducts.filter(product => product.featured)
      setFeaturedProducts(featured)
      setIsLoading(false)
    }

    loadProducts()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-white py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-8"
              >
                <h1 className="text-5xl md:text-7xl font-thin tracking-wider text-black mb-8">
                  JOYERÍA ELEGANTE
                  <span className="block text-2xl md:text-3xl font-light tracking-widest text-gray-600 mt-4">PARA MOMENTOS ESPECIALES</span>
                </h1>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 font-light tracking-wide">
                  Descubre nuestra colección exclusiva de joyas artesanales, 
                  diseñadas para realzar tu belleza natural con elegancia y sofisticación.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-8 justify-center"
              >
                <Link href="/categoria/anillos">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary text-sm tracking-widest uppercase flex items-center justify-center"
                  >
                    <span className="flex items-center">
                      Explorar Colección
                      <ArrowRight className="ml-3 h-4 w-4" />
                    </span>
                  </motion.button>
                </Link>
                <Link href="/contacto">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-outline text-sm tracking-widest uppercase flex items-center justify-center"
                  >
                    <span className="flex items-center">Contactar</span>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Elementos decorativos minimalistas */}
          <div className="absolute top-20 left-20 opacity-10">
            <div className="w-16 h-px bg-black"></div>
          </div>
          <div className="absolute bottom-20 right-20 opacity-10">
            <div className="w-12 h-px bg-black"></div>
          </div>
        </section>

        {/* Productos Destacados */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <div className="minimalist-divider mb-8"></div>
              <h2 className="text-4xl md:text-5xl font-thin tracking-wider text-black mb-6">
                PRODUCTOS DESTACADOS
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto font-light tracking-wide">
                Seleccionamos cuidadosamente cada pieza para ofrecerte lo mejor en joyería elegante y duradera
              </p>
              <div className="minimalist-divider mt-8"></div>
            </motion.div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(4)].map((_, index) => (
                  <div key={index} className="card">
                    <div className="aspect-square skeleton mb-4"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 skeleton w-3/4"></div>
                      <div className="h-6 skeleton w-1/2"></div>
                      <div className="h-10 skeleton w-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {featuredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link href="/categoria/anillos">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-outline"
                >
                  Ver Todos los Productos
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Banner Anillos */}
        <section className="py-24 bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center text-white"
            >
              <h2 className="text-4xl md:text-5xl font-thin tracking-wider mb-6">
                DESCUBRE NUESTRA COLECCIÓN DE ANILLOS
              </h2>
              <p className="text-lg mb-12 max-w-2xl mx-auto font-light tracking-wide opacity-80">
                Desde diseños clásicos hasta piezas modernas, encuentra el anillo perfecto para cada ocasión
              </p>
              <Link href="/categoria/anillos">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-black px-8 py-4 font-medium hover:bg-gray-100 transition-colors duration-300 text-sm tracking-widest uppercase"
                >
                  Ver Anillos
                  <ArrowRight className="ml-3 h-4 w-4 inline" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="minimalist-divider mb-8"></div>
              <h2 className="text-4xl font-thin tracking-wider text-black mb-6">
                MANTENTE ACTUALIZADO
              </h2>
              <p className="text-lg text-gray-500 mb-12 font-light tracking-wide">
                Recibe las últimas novedades, ofertas exclusivas y consejos de cuidado de joyas
              </p>
              <div className="flex flex-col sm:flex-row gap-6 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Tu dirección de email"
                  className="input flex-1 text-center"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary whitespace-nowrap text-sm tracking-widest uppercase"
                >
                  Suscribirse
                </motion.button>
              </div>
              <div className="minimalist-divider mt-8"></div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
