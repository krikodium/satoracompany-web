import { Product } from '@/types'

export const sampleProducts: Product[] = [
  // Anillos (4)
  {
    id: "1",
    name: "Anillo de Oro Elegante",
    price: 45000,
    image: "https://via.placeholder.com/400x400/f5f3f0/8a7c6b?text=Anillo+Oro+Elegante",
    category: "anillos",
    featured: true,
    colors: ["#D4AF37", "#C0C0C0"],
    sizes: ["16", "17", "18", "19", "20"],
    description: "Anillo de oro 18k con diseño clásico y elegante",
    stock: 5
  },
  {
    id: "2", 
    name: "Anillo Minimalista Plata",
    price: 28000,
    image: "https://via.placeholder.com/400x400/e8e3dd/8a7c6b?text=Anillo+Minimalista",
    category: "anillos",
    featured: true,
    colors: ["#C0C0C0"],
    sizes: ["15", "16", "17", "18", "19"],
    description: "Anillo de plata 925 con diseño minimalista",
    stock: 8
  },
  {
    id: "3",
    name: "Anillo Vintage Dorado",
    price: 52000,
    image: "https://via.placeholder.com/400x400/d9d1c7/8a7c6b?text=Anillo+Vintage+Dorado",
    category: "anillos",
    colors: ["#D4AF37"],
    sizes: ["16", "17", "18", "19"],
    description: "Anillo vintage con detalles artesanales en oro",
    stock: 3
  },
  {
    id: "4",
    name: "Anillo Moderno Rose Gold",
    price: 38000,
    image: "https://via.placeholder.com/400x400/b5a899/8a7c6b?text=Anillo+Rose+Gold",
    category: "anillos",
    colors: ["#E8B4B8", "#D4AF37"],
    sizes: ["15", "16", "17", "18", "19", "20"],
    description: "Anillo moderno en rose gold con acabado brillante",
    stock: 6
  },

  // Brazaletes (2)
  {
    id: "5",
    name: "Brazalete de Plata Delicado",
    price: 35000,
    image: "https://via.placeholder.com/400x400/c7bdb0/8a7c6b?text=Brazalete+Delicado",
    category: "brazaletes",
    featured: true,
    colors: ["#C0C0C0"],
    sizes: ["S", "M", "L"],
    description: "Brazalete de plata 925 con diseño delicado y femenino",
    stock: 4
  },
  {
    id: "6",
    name: "Brazalete de Oro Clásico",
    price: 65000,
    image: "https://via.placeholder.com/400x400/b5a899/8a7c6b?text=Brazalete+Clásico",
    category: "brazaletes",
    colors: ["#D4AF37"],
    sizes: ["S", "M", "L"],
    description: "Brazalete de oro 18k con diseño clásico atemporal",
    stock: 2
  },

  // Collares (2)
  {
    id: "7",
    name: "Collar de Perlas Elegante",
    price: 75000,
    image: "https://via.placeholder.com/400x400/e8e3dd/8a7c6b?text=Collar+Perlas",
    category: "collares",
    featured: true,
    colors: ["#FFFFFF", "#F5F5DC"],
    sizes: ["40cm", "45cm", "50cm"],
    description: "Collar de perlas naturales con cierre de oro",
    stock: 3
  },
  {
    id: "8",
    name: "Collar Minimalista Plata",
    price: 42000,
    image: "https://via.placeholder.com/400x400/f5f3f0/8a7c6b?text=Collar+Minimalista",
    category: "collares",
    colors: ["#C0C0C0"],
    sizes: ["40cm", "45cm"],
    description: "Collar minimalista de plata con colgante geométrico",
    stock: 5
  },

  // Aros (2)
  {
    id: "9",
    name: "Aros de Oro Clásicos",
    price: 32000,
    image: "https://via.placeholder.com/400x400/d9d1c7/8a7c6b?text=Aros+Oro+Clásicos",
    category: "aros",
    featured: true,
    colors: ["#D4AF37"],
    sizes: ["Único"],
    description: "Aros de oro 18k con diseño clásico y elegante",
    stock: 7
  },
  {
    id: "10",
    name: "Aros Modernos Plata",
    price: 25000,
    image: "https://via.placeholder.com/400x400/c7bdb0/8a7c6b?text=Aros+Plata+Modernos",
    category: "aros",
    colors: ["#C0C0C0"],
    sizes: ["Único"],
    description: "Aros modernos de plata con diseño contemporáneo",
    stock: 9
  },

  // Varios (2)
  {
    id: "11",
    name: "Set Completo Joyería",
    price: 120000,
    image: "https://via.placeholder.com/400x400/e8e3dd/8a7c6b?text=Set+Completo",
    category: "varios",
    featured: true,
    colors: ["#D4AF37", "#C0C0C0"],
    sizes: ["Único"],
    description: "Set completo de joyería con anillo, collar y aros",
    stock: 2
  },
  {
    id: "12",
    name: "Reloj de Lujo Oro",
    price: 180000,
    image: "https://via.placeholder.com/400x400/d9d1c7/8a7c6b?text=Reloj+Lujo",
    category: "varios",
    colors: ["#D4AF37"],
    sizes: ["Único"],
    description: "Reloj de lujo con correa de cuero y detalles en oro",
    stock: 1
  }
];
