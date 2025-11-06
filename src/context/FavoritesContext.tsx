'use client'

import React, { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'

type FavoritesContextType = {
  favoriteIds: string[]
  isFavorite: (productId: string) => boolean
  toggleFavorite: (productId: string) => void
  clearFavorites: () => void
  getCount: () => number
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>('satora-favorites', [])

  const isFavorite = (productId: string) => favoriteIds.includes(productId)

  const toggleFavorite = (productId: string) => {
    setFavoriteIds(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId)
      }
      return [...prev, productId]
    })
  }

  const clearFavorites = () => setFavoriteIds([])
  const getCount = () => favoriteIds.length

  const value = useMemo(
    () => ({ favoriteIds, isFavorite, toggleFavorite, clearFavorites, getCount }),
    [favoriteIds]
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (ctx === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return ctx
}


