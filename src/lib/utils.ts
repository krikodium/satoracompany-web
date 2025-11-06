import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS"
  }).format(price)
}

export function formatCategoryName(category: string): string {
  const categoryNames: Record<string, string> = {
    brazaletes: "Brazaletes",
    anillos: "Anillos", 
    collares: "Collares",
    aros: "Aros",
    varios: "Varios"
  }
  return categoryNames[category] || category
}

