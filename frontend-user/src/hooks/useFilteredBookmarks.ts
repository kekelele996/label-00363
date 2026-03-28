import { useMemo } from 'react'
import type { Bookmark } from '../types'

export function useFilteredBookmarks(
  bookmarks: Bookmark[],
  selectedCategory: string | null,
  searchQuery: string
): Bookmark[] {
  return useMemo(() => {
    return bookmarks
      .filter((b) => {
        if (selectedCategory && b.categoryId !== selectedCategory) return false
        if (searchQuery) {
          const query = searchQuery.toLowerCase()
          return (
            b.title.toLowerCase().includes(query) ||
            b.url.toLowerCase().includes(query) ||
            b.description?.toLowerCase().includes(query)
          )
        }
        return true
      })
      .sort((a, b) => b.createdAt - a.createdAt)
  }, [bookmarks, selectedCategory, searchQuery])
}
