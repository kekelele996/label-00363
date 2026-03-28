import type { Bookmark, Category } from '../types'

const STORAGE_KEY = 'browser-nav-data'

export interface StorageData {
  bookmarks: Bookmark[]
  categories: Category[]
}

export const storage = {
  /**
   * 从 localStorage 获取数据
   */
  getData: (): StorageData | null => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    
    try {
      return JSON.parse(stored) as StorageData
    } catch {
      console.error('Failed to parse stored data')
      return null
    }
  },

  /**
   * 将数据保存到 localStorage
   */
  setData: (data: StorageData): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  },

  /**
   * 清除存储的数据
   */
  clearData: (): void => {
    localStorage.removeItem(STORAGE_KEY)
  }
}
