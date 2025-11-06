'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useFavorites } from '@/context/FavoritesContext'
import { useCart } from '@/context/CartContext'
import { sampleProducts } from '@/lib/sample-data'
import { Product } from '@/types'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Heart, Trash2, ShoppingCart } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

export default function FavoritesPage() {
  const { favoriteIds, toggleFavorite, getCount } = useFavorites()
  const { addItem } = useCart()
  const [active, setActive] = useState(0)
  const scrollerRef = useRef<HTMLDivElement | null>(null)

  const favorites: Product[] = useMemo(
    () => sampleProducts.filter(p => favoriteIds.includes(p.id)),
    [favoriteIds]
  )

  useEffect(() => {
    // Mantener el índice válido si se eliminan favoritos
    if (active >= favorites.length) {
      setActive(Math.max(0, favorites.length - 1))
    }
  }, [favorites.length, active])

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="minimalist-divider mb-10" />
            <h1 className="text-4xl md:text-5xl font-thin tracking-wider text-black mb-4">
              TUS FAVORITOS
            </h1>
            <p className="text-gray-600 mb-10">
              Aún no has agregado productos a favoritos.
            </p>
            <Link href="/categoria/anillos">
              <button className="btn-primary text-sm tracking-widest uppercase">
                Explorar Colección
              </button>
            </Link>
            <div className="minimalist-divider mt-10" />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const index = Math.round(el.scrollLeft / el.clientWidth)
    setActive(index)
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-thin tracking-wider text-black">
              TUS FAVORITOS
            </h1>
            <p className="text-gray-500 mt-2">{getCount()} productos</p>
          </div>

          {/* Visor horizontal tipo \"story\" */}
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            className="relative snap-x snap-mandatory overflow-x-auto no-scrollbar"
          >
            <div className="flex w-full">
              {favorites.map((product, idx) => (
                <section
                  key={product.id}
                  className="snap-center shrink-0 w-full"
                  aria-current={active === idx ? 'true' : 'false'}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-8"
                  >
                    {/* Imagen grande */}
                    <div className="relative w-full aspect-square lg:aspect-[4/3] bg-sand-50">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute top-4 right-4 p-2 bg-white/90 rounded-full border border-red-500"
                        aria-label="Quitar de favoritos"
                        title="Quitar de favoritos"
                      >
                        <Heart className="h-5 w-5 text-red-500" fill="currentColor" />
                      </button>
                    </div>

                    {/* Detalle minimalista */}
                    <div className="px-1">
                      <h2 className="text-3xl font-light tracking-wider text-black mb-3">
                        {product.name}
                      </h2>
                      <p className="text-2xl font-thin text-black mb-6">
                        {formatPrice(product.price)}
                      </p>
                      {product.description && (
                        <p className="text-gray-600 mb-8 max-w-prose">
                          {product.description}
                        </p>
                      )}

                      {/* Selección de variantes si existen */}
                      <div className="space-y-4 mb-8">
                        {product.colors && product.colors.length > 0 && (
                          <div>
                            <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Colores</p>
                            <div className="flex gap-2">
                              {product.colors.map((color) => (
                                <span
                                  key={color}
                                  className="w-6 h-6 rounded-full border border-gray-300"
                                  style={{ backgroundColor: color }}
                                  title={color}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                        {product.sizes && product.sizes.length > 0 && (
                          <div>
                            <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Tallas</p>
                            <div className="flex flex-wrap gap-2">
                              {product.sizes.map((size) => (
                                <span key={size} className="px-3 py-1 text-xs border border-gray-300">
                                  {size}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Acciones */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => addItem(product, 1)}
                          className="btn-primary flex items-center justify-center"
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Agregar al carrito
                        </button>
                        <Link href={`/categoria/${product.category}`}>
                          <button className="btn-outline flex items-center justify-center">
                            Ver más en categoría
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </section>
              ))}
            </div>
          </div>

          {/* Dots de navegación */}
          <div className="flex justify-center gap-2 mt-6">
            {favorites.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  const el = scrollerRef.current
                  if (!el) return
                  el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
                  setActive(i)
                }}
                aria-label={`Ir al favorito ${i + 1}`}
                className={`h-2 w-2 rounded-full transition-all ${active === i ? 'bg-black w-6' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}


