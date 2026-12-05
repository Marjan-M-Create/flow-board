import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { BoardSummary } from '../types'

export function useBoards() {
  const [boards, setBoards] = useState<BoardSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    void supabase
      .from('boards')
      .select('id,name,created_at')
      .order('created_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (cancelled) return
        if (err) setError(err.message)
        else setBoards(data.map((b) => ({ id: b.id, name: b.name, createdAt: b.created_at })))
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  /** Returns the new board's id, or null on failure. */
  const createBoard = useCallback(async (name: string): Promise<string | null> => {
    const { data, error: err } = await supabase.from('boards').insert({ name }).select('id,name,created_at').single()
    if (err) {
      setError(err.message)
      return null
    }
    setBoards((prev) => [{ id: data.id, name: data.name, createdAt: data.created_at }, ...prev])
    return data.id
  }, [])

  return { boards, loading, error, createBoard }
}
