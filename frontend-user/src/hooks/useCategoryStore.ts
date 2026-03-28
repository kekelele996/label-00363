import { useState, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Category, Bookmark } from '../types'

export const defaultCategories: Category[] = [
  { id: 'default', name: '默认', icon: '📁', color: '#6b7280', order: 0 },
  { id: 'work', name: '工作', icon: '💼', color: '#3b82f6', order: 1 },
  { id: 'study', name: '学习', icon: '📚', color: '#10b981', order: 2 },
  { id: 'entertainment', name: '娱乐', icon: '🎮', color: '#f59e0b', order: 3 },
  { id: 'tools', name: '工具', icon: '🔧', color: '#8b5cf6', order: 4 },
]

interface UseCategoryStoreReturn {
  categories: Category[]
  addCategory: (category: Omit<Category, 'id' | 'order'>) => Category
  updateCategory: (id: string, updates: Partial<Category>) => void
  deleteCategory: (id: string) => void
  initializeCategories: (categories: Category[]) => void
  importCategories: (newCategories: Category[]) => void
  updateBookmarksForDeletedCategory: (categoryId: string, setBookmarks: React.Dispatch<React.SetStateAction<Bookmark[]>>) => void
}

export function useCategoryStore(): UseCategoryStoreReturn {
  const [categories, setCategories] = useState<Category[]>(defaultCategories)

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

  const initializeCategories = useCallback((initialCategories: Category[]): void => {
    setCategories(initialCategories)
  }, [])

  const importCategories = useCallback((newCategories: Category[]): void => {
    setCategories(prev => {
      const existingIds = new Set(prev.map(c => c.id))
      const filteredNewCategories = newCategories.filter(c => !existingIds.has(c.id))
      return [...prev, ...filteredNewCategories]
    })
  }, [])

  const updateBookmarksForDeletedCategory = useCallback((
    categoryId: string,
    setBookmarks: React.Dispatch<React.SetStateAction<Bookmark[]>>
  ): void => {
    setBookmarks(prev => prev.map(b => b.categoryId === categoryId ? { ...b, categoryId: 'default' } : b))
  }, [])

  return {
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    initializeCategories,
    importCategories,
    updateBookmarksForDeletedCategory,
  }
}
