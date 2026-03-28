import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getStorageData, setStorageData } from '../services/storage'
import type { Bookmark } from '../types'

interface UseBookmarkStoreReturn {
  bookmarks: Bookmark[]
  loading: boolean
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt'>) => Bookmark
  updateBookmark: (id: string, updates: Partial<Bookmark>) => void
  deleteBookmark: (id: string) => void
  updateBookmarksCategory: (fromCategoryId: string, toCategoryId: string) => void
  importFromExtension: (data: { bookmarks: Bookmark[] }) => void
}

export function useBookmarkStore(): UseBookmarkStoreReturn {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const data = getStorageData()
    setBookmarks(data.bookmarks)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      const data = getStorageData()
      setStorageData({ ...data, bookmarks })
    }
  }, [bookmarks, loading])

  const addBookmark = useCallback((bookmark: Omit<Bookmark, 'id' | 'createdAt'>): Bookmark => {
    const newBookmark: Bookmark = {
      ...bookmark,
      id: uuidv4(),
      createdAt: Date.now(),
    }
    setBookmarks(prev => [...prev, newBookmark])
    return newBookmark
  }, [])

  const updateBookmark = useCallback((id: string, updates: Partial<Bookmark>): void => {
    setBookmarks(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b))
  }, [])

  const deleteBookmark = useCallback((id: string): void => {
    setBookmarks(prev => prev.filter(b => b.id !== id))
  }, [])

  const updateBookmarksCategory = useCallback((fromCategoryId: string, toCategoryId: string): void => {
    setBookmarks(prev => prev.map(b => b.categoryId === fromCategoryId ? { ...b, categoryId: toCategoryId } : b))
  }, [])

  const importFromExtension = useCallback((data: { bookmarks: Bookmark[] }): void => {
    if (data.bookmarks) {
      setBookmarks(prev => {
        const existingUrls = new Set(prev.map(b => b.url))
        const newBookmarks = data.bookmarks.filter(b => !existingUrls.has(b.url))
        return [...prev, ...newBookmarks]
      })
    }
  }, [])

  return {
    bookmarks,
    loading,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    updateBookmarksCategory,
    importFromExtension,
  }
}
