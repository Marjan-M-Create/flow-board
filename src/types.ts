export type Priority = 'High' | 'Medium' | 'Low'

export const PRIORITIES: Priority[] = ['High', 'Medium', 'Low']

export type Category = 'Design' | 'Bug' | 'Research'

export const CATEGORIES: Category[] = ['Design', 'Bug', 'Research']

export interface BoardSummary {
  id: string
  name: string
  createdAt: string
}

export interface ColumnData {
  id: string
  title: string
  position: number
}

export interface CardData {
  id: string
  columnId: string
  title: string
  description: string
  priority: Priority
  category: Category | null
  dueDate: string // yyyy-mm-dd
  position: number
}

export type CardInput = Pick<CardData, 'title' | 'description' | 'priority' | 'category' | 'dueDate'>
