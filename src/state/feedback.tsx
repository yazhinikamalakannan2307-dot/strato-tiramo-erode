import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export interface FeedbackEntry {
  id: string
  name: string
  rating: number
  message: string
  createdAt: string
}

interface FeedbackValue {
  entries: FeedbackEntry[]
  addFeedback: (input: Omit<FeedbackEntry, 'id' | 'createdAt'>) => void
}

const FEEDBACK_KEY = 'strato.feedback'
const FeedbackContext = createContext<FeedbackValue | null>(null)

function readFeedback(): FeedbackEntry[] {
  try {
    const saved = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]') as unknown
    if (!Array.isArray(saved)) return []
    return saved.filter((entry): entry is FeedbackEntry => {
      if (!entry || typeof entry !== 'object') return false
      const item = entry as Partial<FeedbackEntry>
      return typeof item.id === 'string'
        && typeof item.name === 'string'
        && typeof item.message === 'string'
        && typeof item.createdAt === 'string'
        && typeof item.rating === 'number'
        && item.rating >= 1
        && item.rating <= 5
        && Number.isFinite(Date.parse(item.createdAt))
    }).slice(0, 50)
  } catch {
    return []
  }
}

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<FeedbackEntry[]>(readFeedback)

  useEffect(() => { try { localStorage.setItem(FEEDBACK_KEY, JSON.stringify(entries)) } catch {} }, [entries])

  const addFeedback = useCallback((input: Omit<FeedbackEntry, 'id' | 'createdAt'>) => {
    const entry: FeedbackEntry = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`,
      name: input.name.trim() || 'Anonymous',
      rating: Math.max(1, Math.min(5, Math.round(input.rating))),
      message: input.message.trim(),
      createdAt: new Date().toISOString(),
    }
    setEntries((current) => [entry, ...current].slice(0, 50))
  }, [])

  const value = useMemo<FeedbackValue>(() => ({ entries, addFeedback }), [entries, addFeedback])

  return <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>
}

export function useFeedback() {
  const context = useContext(FeedbackContext)
  if (!context) throw new Error('useFeedback must be used inside FeedbackProvider')
  return context
}
