export type Product = {
  id: string;
  name: string;
  price: number;           // ARS
  image: string;
  category: "brazaletes" | "anillos" | "collares" | "aros" | "varios";
  featured?: boolean;
  colors?: string[];       // hex
  sizes?: string[];        // S/M/L si aplica
  description?: string;
  stock?: number;
}

export type CartItem = {
  id: string;
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type Cart = {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export type FilterOptions = {
  colors: string[];
  sizes: string[];
  priceRange: {
    min: number;
    max: number;
  };
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

export type Category = "brazaletes" | "anillos" | "collares" | "aros" | "varios" | "contacto" | "medida-anillos";

export type LoadingState = "idle" | "loading" | "success" | "error";

