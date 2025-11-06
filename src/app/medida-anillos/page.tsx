'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Ruler, Download, Info, CheckCircle } from 'lucide-react'

export default function RingSizePage() {
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [circumference, setCircumference] = useState<number>(0)

  const ringSizes = [
    { size: '15', diameter: '47.8', circumference: '150' },
    { size: '16', diameter: '50.8', circumference: '160' },
    { size: '17', diameter: '53.8', circumference: '170' },
    { size: '18', diameter: '56.8', circumference: '180' },
    { size: '19', diameter: '59.8', circumference: '190' },
    { size: '20', diameter: '62.8', circumference: '200' },
    { size: '21', diameter: '65.8', circumference: '210' },
    { size: '22', diameter: '68.8', circumference: '220' },
  ]

  const handleCircumferenceChange = (value: number) => {
    setCircumference(value)
    // Encontrar la talla más cercana
    const closestSize = ringSizes.reduce((prev, curr) => 
      Math.abs(parseInt(curr.circumference) - value) < Math.abs(parseInt(prev.circumference) - value) 
        ? curr 
        : prev
    )
    setSelectedSize(closestSize.size)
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
              Guía de Medida de Anillos
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Encuentra tu talla perfecta con nuestra guía completa. Te ayudamos a medir tu dedo 
              de forma precisa para que tu anillo quede perfecto.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Métodos de medición */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              {/* Método 1: Circunferencia */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-sand-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Ruler className="h-6 w-6 mr-3 text-cacao-600" />
                  Método 1: Medir Circunferencia
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="circumference" className="block text-sm font-medium text-gray-700 mb-2">
                      Circunferencia del dedo (mm)
                    </label>
                    <input
                      type="number"
                      id="circumference"
                      value={circumference || ''}
                      onChange={(e) => handleCircumferenceChange(Number(e.target.value))}
                      className="input"
                      placeholder="Ej: 180"
                    />
                  </div>

                  {selectedSize && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-cacao-50 border border-cacao-200 rounded-lg p-4"
                    >
                      <div className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-cacao-600 mr-2" />
                        <span className="font-semibold text-cacao-800">
                          Tu talla recomendada es: {selectedSize}
                        </span>
                      </div>
                    </motion.div>
                  )}

                  <div className="text-sm text-gray-600 space-y-2">
                    <p><strong>Instrucciones:</strong></p>
                    <ol className="list-decimal list-inside space-y-1 ml-4">
                      <li>Envuelve una tira de papel alrededor del dedo donde quieres usar el anillo</li>
                      <li>Marca donde se superpone el papel</li>
                      <li>Mide la longitud con una regla en milímetros</li>
                      <li>Ingresa la medida en el campo de arriba</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* Método 2: Anillo existente */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-sand-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Método 2: Usar un Anillo Existente
                </h2>
                
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Si ya tienes un anillo que te queda bien, puedes medir su diámetro interno:
                  </p>
                  
                  <div className="bg-sand-50 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Tabla de Conversión</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-sand-200">
                            <th className="text-left py-2">Talla</th>
                            <th className="text-left py-2">Diámetro (mm)</th>
                            <th className="text-left py-2">Circunferencia (mm)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {ringSizes.map((ring) => (
                            <tr key={ring.size} className="border-b border-sand-100">
                              <td className="py-2 font-medium">{ring.size}</td>
                              <td className="py-2">{ring.diameter}</td>
                              <td className="py-2">{ring.circumference}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consejos */}
              <div className="bg-sage-50 border border-sage-200 rounded-lg p-6">
                <h3 className="font-semibold text-sage-800 mb-3 flex items-center">
                  <Info className="h-5 w-5 mr-2" />
                  Consejos Importantes
                </h3>
                <ul className="text-sm text-sage-700 space-y-2">
                  <li>• Mide el dedo al final del día cuando esté más hinchado</li>
                  <li>• La temperatura puede afectar el tamaño del dedo</li>
                  <li>• Los anillos anchos necesitan una talla más grande</li>
                  <li>• Si estás entre dos tallas, elige la más grande</li>
                </ul>
              </div>
            </motion.div>

            {/* Visualización y herramientas */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              {/* Guía visual */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-sand-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Guía Visual
                </h2>
                
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-cacao-100 to-cacao-200 rounded-full flex items-center justify-center mb-4">
                      <Ruler className="h-16 w-16 text-cacao-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Cómo Medir Correctamente
                    </h3>
                    <p className="text-gray-600">
                      Sigue estos pasos para obtener la medida más precisa
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-cacao-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        1
                      </div>
                      <p className="text-gray-700">
                        <strong>Envuelve el papel:</strong> Coloca una tira de papel de 1cm de ancho alrededor del dedo
                      </p>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-cacao-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        2
                      </div>
                      <p className="text-gray-700">
                        <strong>Marca la superposición:</strong> Haz una marca donde el papel se superpone
                      </p>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-cacao-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        3
                      </div>
                      <p className="text-gray-700">
                        <strong>Mide con regla:</strong> Usa una regla para medir la distancia en milímetros
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Herramientas de descarga */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-sand-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Herramientas de Ayuda
                </h2>
                
                <div className="space-y-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center space-x-3 bg-cacao-600 text-white py-3 px-4 rounded-lg hover:bg-cacao-700 transition-colors"
                  >
                    <Download className="h-5 w-5" />
                    <span>Descargar Guía de Medidas (PDF)</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center space-x-3 bg-sand-200 text-gray-700 py-3 px-4 rounded-lg hover:bg-sand-300 transition-colors"
                  >
                    <Ruler className="h-5 w-5" />
                    <span>Imprimir Medidor de Anillos</span>
                  </motion.button>
                </div>
              </div>

              {/* Contacto para ayuda */}
              <div className="bg-gradient-to-br from-cacao-50 to-cacao-100 rounded-lg p-6 border border-cacao-200">
                <h3 className="text-lg font-semibold text-cacao-800 mb-3">
                  ¿Necesitas Ayuda?
                </h3>
                <p className="text-cacao-700 mb-4">
                  Si tienes dudas sobre tu talla, nuestro equipo está aquí para ayudarte.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-cacao-600 text-white px-6 py-2 rounded-lg hover:bg-cacao-700 transition-colors"
                >
                  Contactar Asesor
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

