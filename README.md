# Satora - Sitio de Venta Directa de Joyería

Un sitio web elegante y minimalista para la venta de joyería, construido con Next.js, TypeScript y Tailwind CSS.

## 🚀 Características

- **Diseño Minimalista**: Estética clara y profesional con paleta de colores marrones y acentos elegantes
- **Carrito Funcional**: Sistema de carrito completo con persistencia en localStorage
- **Animaciones Suaves**: Microinteracciones implementadas con Framer Motion
- **Responsive**: Diseño completamente adaptable a todos los dispositivos
- **Filtros Avanzados**: Sistema de filtros por color, talla y precio
- **Estados de Carga**: Skeletons y animaciones de carga para mejor UX
- **Preparado para Pagos**: Estructura lista para integrar pasarelas de pago

## 🎨 Paleta de Colores

- **Sand**: `#faf9f7` (50) a `#5d5247` (900)
- **Cacao**: `#faf8f7` (50) a `#514238` (900)
- **Sage**: `#f6f7f6` (50) a `#2c342c` (900)
- **Powder**: `#fafafa` (50) a `#18181b` (900)
- **Terracotta**: `#fdf4f0` (50) a `#75271a` (900)
- **Gold Muted**: `#fefdf8` (50) a `#78591e` (900)

## 🛠️ Tecnologías

- **Next.js 15** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **Framer Motion** - Animaciones
- **Supabase** - Base de datos (configuración pendiente)
- **Lucide React** - Iconos

## 📦 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd satora-company
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   # Crear archivo .env.local
   cp supabase-config.example.js .env.local
   
   # Editar .env.local con tus credenciales de Supabase
   NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🗂️ Estructura del Proyecto

```
src/
├── app/                    # Páginas de Next.js
│   ├── categoria/         # Páginas de categorías
│   ├── contacto/          # Página de contacto
│   ├── medida-anillos/    # Guía de medidas
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página de inicio
├── components/            # Componentes reutilizables
│   ├── CartDrawer.tsx     # Drawer del carrito
│   ├── Footer.tsx         # Pie de página
│   ├── Header.tsx         # Encabezado
│   └── ProductCard.tsx    # Tarjeta de producto
├── context/               # Contextos de React
│   └── CartContext.tsx    # Contexto del carrito
├── hooks/                 # Hooks personalizados
│   └── useLocalStorage.ts # Hook para localStorage
├── lib/                   # Utilidades
│   ├── sample-data.ts     # Datos de muestra
│   ├── supabase.ts        # Configuración de Supabase
│   └── utils.ts           # Funciones utilitarias
└── types/                 # Tipos de TypeScript
    └── index.ts           # Definiciones de tipos
```

## 🛒 Funcionalidades del Carrito

- ✅ Agregar productos al carrito
- ✅ Cambiar cantidades
- ✅ Remover productos
- ✅ Persistencia en localStorage
- ✅ Cálculo automático de totales
- ✅ Selección de variantes (color/talla)
- ✅ Drawer animado lateral
- ✅ Validaciones básicas

## 🎯 Páginas Implementadas

- **Home** (`/`) - Página principal con hero y productos destacados
- **Categorías** (`/categoria/[slug]`) - Páginas de productos con filtros
- **Contacto** (`/contacto`) - Formulario de contacto
- **Medida Anillos** (`/medida-anillos`) - Guía de medidas

## 🎨 Categorías de Productos

1. **Brazaletes** - Pulseras y brazaletes elegantes
2. **Anillos** - Anillos de compromiso y decorativos
3. **Collares** - Collares y cadenas
4. **Aros** - Pendientes y aros
5. **Varios** - Otros accesorios y sets

## 🔧 Configuración de Supabase

Para conectar con Supabase:

1. Crear un proyecto en [Supabase](https://supabase.com)
2. Obtener la URL y clave anónima
3. Configurar las variables de entorno
4. Crear las tablas necesarias (ver `supabase-schema.sql`)

## 📱 Responsive Design

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid Responsive**: Adaptación automática de columnas
- **Menú Móvil**: Navegación colapsable en dispositivos pequeños

## 🎭 Animaciones

- **Hover Effects**: Elevación y escalado en tarjetas
- **Loading States**: Skeletons y spinners
- **Transitions**: Transiciones suaves entre páginas
- **Microinteractions**: Feedback visual en botones y acciones

## 🚀 Próximos Pasos

- [ ] Integración completa con Supabase
- [ ] Sistema de autenticación
- [ ] Pasarela de pagos
- [ ] Panel de administración
- [ ] Sistema de reviews
- [ ] Wishlist funcional
- [ ] SEO optimizado

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 👥 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

**Desarrollado con ❤️ para Satora**

