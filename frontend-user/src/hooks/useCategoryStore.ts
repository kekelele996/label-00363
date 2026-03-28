import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getStorageData, setStorageData } from '../services/storage'
import type { Category } from '../types'

interface UseCategoryStoreReturn {
  categories: Category[]
  loading: boolean
  addCategory: (category: Omit<Category, 'id' | 'order'>) => Category
  updateCategory: (id: string, updates: Partial<Category>) => void
  deleteCategory: (id: string) => void
  importFromExtension: (data: { categories?: Category[] }) => void
}

export function useCategoryStore(): UseCategoryStoreReturn {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const data = getStorageData()
    setCategories(data.categories)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      const data = getStorageData()
      setStorageData({ ...data, categories })
    }
  }, [categories, loading])

  const addCategory = useCallback((category: Omit<Category, 'id' | 'order'>): Category => {
    const newCategory: Category = {
      ...category,
      id: uuidv4(),
      order: categories.length,
    }
    setCategories(prev => [...prev, newCategory])
    return newCategory
  }, [categories.length])

  const updateCategory = useCallback((id: string, updates: Partial<Category>): void => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c))
  }, [])

  const deleteCategory = useCallback((id: string): void => {
    setCategories(prev => prev.filter(c => c.id !== id))
  }, [])

  const importFromExtension = useCallback((data: { categories?: Category[] }): void => {
    if (data.categories) {
      setCategories(prev => {
        const existingIds = new Set(prev.map(c => c.id))
        const newCategories = data.categories!.filter(c => !existingIds.has(c.id))
        return [...prev, ...newCategories]
      })
    }
  }, [])

  return {
    categories,
    loading,
    addCategory,
    updateCategory,
    deleteCategory,
    importFromExtension,
  }
}
