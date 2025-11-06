'use client'

import { useState, useEffect, useMemo } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { sampleProducts } from '@/lib/sample-data'
import { Product, SortOption, Category } from '@/types'
import { formatCategoryName } from '@/lib/utils'
import { Filter, SortAsc, SortDesc, X } from 'lucide-react'

export default function CategoryPage() {
  const params = useParams()
  const category = params.slug as Category
  
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200000 })
  const [pricePreset, setPricePreset] = useState<string>('all')
  const [minInput, setMinInput] = useState<string>('0')
  const [maxInput, setMaxInput] = useState<string>('200000')
  const [isDesktop, setIsDesktop] = useState(false)

  // Determinar viewport sólo en cliente para evitar desajustes de hidratación
  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 1024)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Filtrar productos por categoría
  const categoryProducts = useMemo(() => {
    if (category === 'contacto' || category === 'medida-anillos') {
      return []
    }
    return sampleProducts.filter(product => product.category === category)
  }, [category])

  // Obtener opciones de filtros
  const availableColors = useMemo(() => {
    const colors = new Set<string>()
    categoryProducts.forEach(product => {
      product.colors?.forEach(color => colors.add(color))
    })
    return Array.from(colors)
  }, [categoryProducts])

  const availableSizes = useMemo(() => {
    const sizes = new Set<string>()
    categoryProducts.forEach(product => {
      product.sizes?.forEach(size => sizes.add(size))
    })
    return Array.from(sizes)
  }, [categoryProducts])

  // Filtrar y ordenar productos
  const filteredProducts = useMemo(() => {
    let filtered = categoryProducts.filter(product => {
      // Filtro por colores
      if (selectedColors.length > 0) {
        const hasSelectedColor = product.colors?.some(color => selectedColors.includes(color))
        if (!hasSelectedColor) return false
      }

      // Filtro por tallas
      if (selectedSizes.length > 0) {
        const hasSelectedSize = product.sizes?.some(size => selectedSizes.includes(size))
        if (!hasSelectedSize) return false
      }

      // Filtro por precio
      if (product.price < priceRange.min || product.price > priceRange.max) {
        return false
      }

      return true
    })

    // Ordenar productos
    switch (sortBy) {
      case 'price-asc':
        return filtered.sort((a, b) => a.price - b.price)
      case 'price-desc':
        return filtered.sort((a, b) => b.price - a.price)
      case 'name-asc':
        return filtered.sort((a, b) => a.name.localeCompare(b.name))
      case 'name-desc':
        return filtered.sort((a, b) => b.name.localeCompare(a.name))
      case 'featured':
      default:
        return filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
  }, [categoryProducts, selectedColors, selectedSizes, priceRange, sortBy])

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 800))
      setProducts(filteredProducts)
      setIsLoading(false)
    }

    loadProducts()
  }, [filteredProducts])

  const handleColorToggle = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) 
        ? prev.filter(c => c !== color)
        : [...prev, color]
    )
  }

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    )
  }

  const clearFilters = () => {
    setSelectedColors([])
    setSelectedSizes([])
    setPriceRange({ min: 0, max: 200000 })
    setPricePreset('all')
    setMinInput('0')
    setMaxInput('200000')
  }

  if (category === 'contacto' || category === 'medida-anillos') {
    return (
      <div className="min-h-screen bg-sand-50">
        <Header />
        <main className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {formatCategoryName(category)}
            </h1>
            <p className="text-lg text-gray-600">
              Esta página está en desarrollo. Pronto tendrás acceso a esta funcionalidad.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sand-50">
      <Header />
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header de la categoría */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {formatCategoryName(category)}
            </h1>
            <p className="text-gray-600">
              {filteredProducts.length} productos encontrados
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar de filtros */}
            <div className="lg:w-64 flex-shrink-0">
              <div className="lg:sticky lg:top-24">
                {/* Botón de filtros móvil */}
                <div className="lg:hidden mb-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowFilters(!showFilters)}
                    className="w-full flex items-center justify-center gap-2 btn-outline"
                  >
                    <Filter className="h-4 w-4" />
                    Filtros
                  </motion.button>
                </div>

                {/* Panel de filtros */}
                <motion.div
                  initial={false}
                  animate={{ 
                    // En el primer render (SSR y primer render del cliente) isDesktop=false,
                    // luego del montaje se actualiza sin romper la hidratación
                    height: showFilters || isDesktop ? 'auto' : 0,
                    opacity: showFilters || isDesktop ? 1 : 0
                  }}
                  className="lg:block overflow-hidden"
                >
                  <div className="bg-white rounded-lg shadow-sm border border-sand-200 p-6 space-y-6">
                    {/* Botón cerrar móvil */}
                    <div className="lg:hidden flex justify-between items-center">
                      <h3 className="text-lg font-semibold">Filtros</h3>
                      <button
                        onClick={() => setShowFilters(false)}
                        className="p-1 text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Ordenar */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Ordenar por</h4>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="w-full input"
                      >
                        <option value="featured">Más vendidos</option>
                        <option value="price-asc">Precio: Menor a Mayor</option>
                        <option value="price-desc">Precio: Mayor a Menor</option>
                        <option value="name-asc">Nombre: A-Z</option>
                        <option value="name-desc">Nombre: Z-A</option>
                      </select>
                    </div>

                    {/* Colores */}
                    {availableColors.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Colores</h4>
                        <div className="space-y-2">
                          {availableColors.map((color) => (
                            <label key={color} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={selectedColors.includes(color)}
                                onChange={() => handleColorToggle(color)}
                                className="mr-3 rounded border-gray-300 text-cacao-600 focus:ring-cacao-500"
                              />
                              <div className="flex items-center">
                                <div
                                  className="w-4 h-4 rounded-full mr-2 border border-gray-300"
                                  style={{ backgroundColor: color }}
                                />
                                <span className="text-sm text-gray-700">{color}</span>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tallas */}
                    {availableSizes.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Tallas</h4>
                        <div className="flex flex-wrap gap-2">
                          {availableSizes.map((size) => (
                            <button
                              key={size}
                              onClick={() => handleSizeToggle(size)}
                              className={`px-3 py-1 text-sm rounded border transition-colors ${
                                selectedSizes.includes(size)
                                  ? 'border-cacao-600 bg-cacao-50 text-cacao-600'
                                  : 'border-gray-300 hover:border-gray-400'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Precio estilo Amazon */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Precio</h4>
                      <div className="space-y-4">
                        {/* Presets */}
                        <div className="space-y-2">
                          {[
                            { id: 'all', label: 'Todos', min: 0, max: 999999999 },
                            { id: 'u25', label: 'Hasta $25.000', min: 0, max: 25000 },
                            { id: '25-50', label: '$25.000 a $50.000', min: 25000, max: 50000 },
                            { id: '50-100', label: '$50.000 a $100.000', min: 50000, max: 100000 },
                            { id: '100-200', label: '$100.000 a $200.000', min: 100000, max: 200000 },
                            { id: '200+', label: '$200.000 o más', min: 200000, max: 999999999 },
                          ].map(p => (
                            <label key={p.id} className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="pricePreset"
                                checked={pricePreset === p.id}
                                onChange={() => {
                                  setPricePreset(p.id)
                                  setPriceRange({ min: p.min, max: p.max })
                                  setMinInput(String(p.min))
                                  setMaxInput(p.max >= 999999999 ? '' : String(p.max))
                                }}
                                className="text-cacao-600 focus:ring-cacao-500"
                              />
                              <span className="text-sm text-gray-800">{p.label}</span>
                            </label>
                          ))}
                        </div>

                        {/* Min / Max + Aplicar */}
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            placeholder="Mín"
                            value={minInput}
                            onChange={(e) => setMinInput(e.target.value)}
                            className="input text-sm"
                          />
                          <span className="text-gray-400">-</span>
                          <input
                            type="number"
                            placeholder="Máx"
                            value={maxInput}
                            onChange={(e) => setMaxInput(e.target.value)}
                            className="input text-sm"
                          />
                          <button
                            onClick={() => {
                              const min = Math.max(0, Number(minInput) || 0)
                              const max = maxInput === '' ? 999999999 : Math.max(min, Number(maxInput) || 0)
                              setPriceRange({ min, max })
                              setPricePreset('custom')
                            }}
                            className="px-4 py-2 border-2 border-black text-black hover:bg-black hover:text-white transition-colors text-sm"
                          >
                            Aplicar
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Limpiar filtros */}
                    <button
                      onClick={clearFilters}
                      className="w-full text-sm text-cacao-600 hover:text-cacao-700 font-medium"
                    >
                      Limpiar filtros
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Grid de productos */}
            <div className="flex-1">
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, index) => (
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
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No se encontraron productos
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Intenta ajustar los filtros para ver más resultados
                  </p>
                  <button
                    onClick={clearFilters}
                    className="btn-primary"
                  >
                    Limpiar filtros
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

