'use client'

import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { Cart, CartItem, Product } from '@/types'

type CartAction = 
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity?: number; selectedColor?: string; selectedSize?: string } }
  | { type: 'REMOVE_ITEM'; payload: { id: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: Cart }

interface CartContextType {
  cart: Cart
  addItem: (product: Product, quantity?: number, selectedColor?: string, selectedSize?: string) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getItemCount: () => number
  getTotal: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const cartReducer = (state: Cart, action: CartAction): Cart => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity = 1, selectedColor, selectedSize } = action.payload
      const existingItemIndex = state.items.findIndex(
        item => item.id === product.id && 
        item.selectedColor === selectedColor && 
        item.selectedSize === selectedSize
      )

      if (existingItemIndex > -1) {
        const updatedItems = [...state.items]
        updatedItems[existingItemIndex].quantity += quantity
        return {
          ...state,
          items: updatedItems,
          itemCount: state.itemCount + quantity,
          total: state.total + (product.price * quantity)
        }
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${selectedColor || 'default'}-${selectedSize || 'default'}`,
          product,
          quantity,
          selectedColor,
          selectedSize
        }
        return {
          ...state,
          items: [...state.items, newItem],
          itemCount: state.itemCount + quantity,
          total: state.total + (product.price * quantity)
        }
      }
    }

    case 'REMOVE_ITEM': {
      const itemToRemove = state.items.find(item => item.id === action.payload.id)
      if (!itemToRemove) return state

      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload.id),
        itemCount: state.itemCount - itemToRemove.quantity,
        total: state.total - (itemToRemove.product.price * itemToRemove.quantity)
      }
    }

    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload
      const itemIndex = state.items.findIndex(item => item.id === id)
      
      if (itemIndex === -1 || quantity < 0) return state

      const item = state.items[itemIndex]
      const quantityDiff = quantity - item.quantity
      
      if (quantity === 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== id),
          itemCount: state.itemCount - item.quantity,
          total: state.total - (item.product.price * item.quantity)
        }
      }

      const updatedItems = [...state.items]
      updatedItems[itemIndex].quantity = quantity

      return {
        ...state,
        items: updatedItems,
        itemCount: state.itemCount + quantityDiff,
        total: state.total + (item.product.price * quantityDiff)
      }
    }

    case 'CLEAR_CART':
      return {
        items: [],
        itemCount: 0,
        total: 0
      }

    case 'LOAD_CART':
      return action.payload

    default:
      return state
  }
}

const initialState: Cart = {
  items: [],
  itemCount: 0,
  total: 0
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, initialState)

  // Cargar carrito desde localStorage al montar
  useEffect(() => {
    const savedCart = localStorage.getItem('satora-cart')
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        dispatch({ type: 'LOAD_CART', payload: parsedCart })
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
      }
    }
  }, [])

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('satora-cart', JSON.stringify(cart))
  }, [cart])

  const addItem = (product: Product, quantity = 1, selectedColor?: string, selectedSize?: string) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, quantity, selectedColor, selectedSize }
    })
  }

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } })
  }

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const getItemCount = () => cart.itemCount

  const getTotal = () => cart.total

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemCount,
        getTotal
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

