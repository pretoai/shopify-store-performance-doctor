'use client'

import { useState, useEffect } from 'react'

export function useShop() {
  const [shop, setShop] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get shop from localStorage on mount
    const storedShop = localStorage.getItem('shop')
    if (storedShop) {
      setShop(storedShop)
    }
    setLoading(false)
  }, [])

  const saveShop = (shopDomain: string) => {
    localStorage.setItem('shop', shopDomain)
    setShop(shopDomain)
  }

  const clearShop = () => {
    localStorage.removeItem('shop')
    setShop(null)
  }

  return {
    shop,
    saveShop,
    clearShop,
    loading
  }
} 