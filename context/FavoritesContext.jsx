'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('favoriteHalte')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }, [])

  const addFavorite = (halteId) => {
    const newFavorites = [...favorites, halteId]
    setFavorites(newFavorites)
    localStorage.setItem('favoriteHalte', JSON.stringify(newFavorites))
  }

  const removeFavorite = (halteId) => {
    const newFavorites = favorites.filter(id => id !== halteId)
    setFavorites(newFavorites)
    localStorage.setItem('favoriteHalte', JSON.stringify(newFavorites))
  }

  const isFavorite = (halteId) => favorites.includes(halteId)

  const toggleFavorite = (halteId) => {
    if (isFavorite(halteId)) {
      removeFavorite(halteId)
    } else {
      addFavorite(halteId)
    }
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}
