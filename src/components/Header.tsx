'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import CartDrawer from './CartDrawer'
import { Search, User, Heart, ShoppingCart, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { getItemCount } = useCart()
  const pathname = usePathname()

  const categories = [
    { name: 'Brazaletes', href: '/categoria/brazaletes' },
    { name: 'Anillos', href: '/categoria/anillos' },
    { name: 'Collares', href: '/categoria/collares' },
    { name: 'Aros', href: '/categoria/aros' },
    { name: 'Varios', href: '/categoria/varios' },
    { name: 'Contacto', href: '/contacto' },
    { name: 'Medida Anillos', href: '/medida-anillos' },
  ]

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header principal */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-thin tracking-wider text-black"
            >
              SATORA
            </motion.div>
          </Link>

          {/* Búsqueda - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar joyas..."
                className="input pl-10 pr-4"
              />
            </div>
          </div>

          {/* Acciones - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-gray-600 hover:text-black transition-colors"
            >
              <User className="h-6 w-6" />
            </motion.button>
            
            <Link href="/favoritos" className="relative">
              <motion.span
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 inline-flex text-gray-600 hover:text-black transition-colors"
              >
                <Heart className="h-6 w-6" />
              </motion.span>
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-600 hover:text-cacao-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {getItemCount() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
                >
                  {getItemCount()}
                </motion.span>
              )}
            </motion.button>
          </div>

          {/* Menú móvil */}
          <div className="md:hidden flex items-center space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-gray-600 hover:text-black transition-colors"
            >
              <Search className="h-6 w-6" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-600 hover:text-cacao-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-cacao-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-600 hover:text-black transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Búsqueda móvil */}
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4"
          >
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar joyas..."
                className="input pl-10 pr-4"
              />
            </div>
          </motion.div>
        )}

        {/* Navegación */}
        <nav className="hidden md:block border-t border-gray-200">
          <div className="flex space-x-12 py-6">
            {categories.map((category) => {
              const isActive = pathname?.startsWith(category.href)
              return (
                <Link
                  key={category.name}
                  href={category.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative group font-light transition-colors duration-300 ${
                    isActive ? 'text-black' : 'text-gray-700 hover:text-black'
                  }`}
                >
                  <span className="relative">
                    {category.name}
                    <span
                      className={`absolute left-0 -bottom-1 h-[1px] bg-black transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </span>
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Menú móvil */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-sand-200 bg-white"
          >
            <div className="py-4 space-y-2">
              {categories.map((category) => {
                const isActive = pathname?.startsWith(category.href)
                return (
                  <Link
                    key={category.name}
                    href={category.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block px-4 py-2 transition-colors duration-300 ${
                      isActive
                        ? 'text-black bg-gray-50'
                        : 'text-gray-700 hover:text-black hover:bg-gray-50'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {category.name}
                  </Link>
                )
              })}
              <div className="border-t border-sand-200 pt-4 mt-4">
                <button className="flex items-center px-4 py-2 text-gray-700 hover:text-cacao-600 hover:bg-sand-50 transition-colors duration-200 w-full">
                  <User className="h-5 w-5 mr-3" />
                  Mi Cuenta
                </button>
                <button className="flex items-center px-4 py-2 text-gray-700 hover:text-cacao-600 hover:bg-sand-50 transition-colors duration-200 w-full">
                  <Heart className="h-5 w-5 mr-3" />
                  Favoritos
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </header>
  )
}
