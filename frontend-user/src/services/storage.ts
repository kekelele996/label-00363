import type { Bookmark, Category } from '../types'

const STORAGE_KEY = 'browser-nav-data'

interface StorageData {
  bookmarks: Bookmark[]
  categories: Category[]
}

const defaultData: StorageData = {
  bookmarks: [],
  categories: [
    { id: 'default', name: '默认', icon: '📁', color: '#6b7280', order: 0 },
    { id: 'work', name: '工作', icon: '💼', color: '#3b82f6', order: 1 },
    { id: 'study', name: '学习', icon: '📚', color: '#10b981', order: 2 },
    { id: 'entertainment', name: '娱乐', icon: '🎮', color: '#f59e0b', order: 3 },
    { id: 'tools', name: '工具', icon: '🔧', color: '#8b5cf6', order: 4 },
  ],
}

export function getStorageData(): StorageData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const data = JSON.parse(stored) as Partial<StorageData>
      return {
        bookmarks: data.bookmarks || defaultData.bookmarks,
        categories: data.categories || defaultData.categories,
      }
    }
  } catch {
    console.error('Failed to parse stored data')
  }
  return { ...defaultData }
}

export function setStorageData(data: StorageData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    console.error('Failed to save data to storage')
  }
}

export function clearStorageData(): void {
  localStorage.removeItem(STORAGE_KEY)
}
