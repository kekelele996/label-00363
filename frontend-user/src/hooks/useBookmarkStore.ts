import { useState, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Bookmark } from '../types'

interface UseBookmarkStoreReturn {
  bookmarks: Bookmark[]
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt'>) => Bookmark
  updateBookmark: (id: string, updates: Partial<Bookmark>) => void
  deleteBookmark: (id: string) => void
  initializeBookmarks: (bookmarks: Bookmark[]) => void
  importBookmarks: (newBookmarks: Bookmark[]) => void
  moveBookmarksToDefaultCategory: (categoryId: string) => void
}

export function useBookmarkStore(): UseBookmarkStoreReturn {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])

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

  const initializeBookmarks = useCallback((initialBookmarks: Bookmark[]): void => {
    setBookmarks(initialBookmarks)
  }, [])

  const importBookmarks = useCallback((newBookmarks: Bookmark[]): void => {
    setBookmarks(prev => {
      const existingUrls = new Set(prev.map(b => b.url))
      const filteredNewBookmarks = newBookmarks.filter(b => !existingUrls.has(b.url))
      return [...prev, ...filteredNewBookmarks]
    })
  }, [])

  const moveBookmarksToDefaultCategory = useCallback((categoryId: string): void => {
    setBookmarks(prev => prev.map(b => b.categoryId === categoryId ? { ...b, categoryId: 'default' } : b))
  }, [])

  return {
    bookmarks,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    initializeBookmarks,
    importBookmarks,
    moveBookmarksToDefaultCategory,
  }
}
