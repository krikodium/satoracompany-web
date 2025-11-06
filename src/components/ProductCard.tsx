'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { useFavorites } from '@/context/FavoritesContext'
import { formatPrice } from '@/lib/utils'
import { ShoppingCart, Heart, Check } from 'lucide-react'

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [showAdded, setShowAdded] = useState(false)
  const [favBurst, setFavBurst] = useState(false)
  const [selectedColor, setSelectedColor] = useState<string | undefined>()
  const [selectedSize, setSelectedSize] = useState<string | undefined>()
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(product.id)

  const handleAddToCart = async () => {
    if (isAdding) return

    setIsAdding(true)
    setShowAdded(true)

    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 500))

    addItem(product, 1, selectedColor, selectedSize)
    setIsAdding(false)

    // Mostrar feedback visual
    setTimeout(() => setShowAdded(false), 2000)
  }

  const handleColorSelect = (color: string) => {
    setSelectedColor(color)
  }

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group card card-hover"
    >
      {/* Imagen del producto */}
      <div className="relative overflow-hidden">
        <Link href={`/producto/${product.id}`}>
          <div className="aspect-square relative">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {product.featured && (
              <div className="absolute top-2 left-2">
                <span className="bg-black text-white text-xs font-light tracking-wider px-3 py-1 uppercase">
                  Destacado
                </span>
              </div>
            )}
          </div>
        </Link>

        {/* Botón de favoritos */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-pressed={favorite}
          aria-label={favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            toggleFavorite(product.id)
            if (!favorite) {
              setFavBurst(true)
              setTimeout(() => setFavBurst(false), 450)
            }
          }}
          className={`absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 border ${
            favorite ? 'border-red-500' : 'border-transparent'
          }`}
          title={favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <div className="relative">
            {favBurst && (
              <motion.span
                initial={{ scale: 0.6, opacity: 0.6 }}
                animate={{ scale: 1.6, opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-red-500/20"
              />
            )}
            <Heart
              className={`h-4 w-4 transition-colors ${
                favorite ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
              }`}
              fill={favorite ? 'currentColor' : 'none'}
            />
          </div>
        </motion.button>
      </div>

      {/* Contenido del producto */}
      <div className="p-4">
        <Link href={`/producto/${product.id}`}>
          <h3 className="font-light text-black mb-3 line-clamp-2 group-hover:text-gray-600 transition-colors tracking-wide">
            {product.name}
          </h3>
        </Link>

        <p className="text-2xl font-thin text-black mb-4 tracking-wider">
          {formatPrice(product.price)}
        </p>

        {/* Colores */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-gray-500 mb-3 font-light tracking-wider uppercase">Colores</p>
            <div className="flex space-x-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorSelect(color)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${
                    selectedColor === color
                      ? 'border-black scale-110'
                      : 'border-gray-300 hover:border-gray-600'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tallas */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-4">
            <p className="text-xs text-gray-500 mb-3 font-light tracking-wider uppercase">Tallas</p>
            <div className="flex flex-wrap gap-1">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeSelect(size)}
                  className={`px-3 py-1 text-xs font-light tracking-wider border transition-all ${
                    selectedSize === size
                      ? 'border-black bg-black text-white'
                      : 'border-gray-300 hover:border-gray-600'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Botón de agregar al carrito */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          disabled={isAdding}
            className={`w-full py-3 px-4 font-light tracking-wider uppercase transition-all duration-300 flex items-center justify-center ${
              showAdded
                ? 'bg-green-500 text-white'
                : isAdding
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
        >
          {isAdding ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
            />
          ) : showAdded ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center"
            >
              <Check className="h-4 w-4 mr-2" />
              Agregado
            </motion.div>
          ) : (
            <div className="flex items-center">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Agregar al carrito
            </div>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}
