import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { CardData, CardInput, ColumnData } from '../types'

type CardRow = {
  id: string
  column_id: string
  title: string
  description: string
  priority: CardData['priority']
  category: CardData['category']
  due_date: string
  position: number
}

const CARD_COLUMNS = 'id,column_id,title,description,priority,category,due_date,position'

const fromRow = (r: CardRow): CardData => ({
  id: r.id,
  columnId: r.column_id,
  title: r.title,
  description: r.description,
  priority: r.priority,
  category: r.category,
  dueDate: r.due_date,
  position: r.position,
})

const byPosition = (a: CardData, b: CardData) => a.position - b.position

export function useBoardData(boardId: string) {
  const [name, setName] = useState('')
  const [columns, setColumns] = useState<ColumnData[]>([])
  const [cards, setCards] = useState<CardData[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    const [board, cols, cds] = await Promise.all([
      supabase.from('boards').select('name').eq('id', boardId).maybeSingle(),
      supabase.from('columns').select('id,title,position').eq('board_id', boardId).order('position'),
      supabase.from('cards').select(CARD_COLUMNS).eq('board_id', boardId).order('position'),
    ])
    const err = board.error ?? cols.error ?? cds.error
    if (err) {
      setError(err.message)
    } else if (!board.data) {
      setNotFound(true)
    } else {
      setName(board.data.name)
      setColumns(cols.data ?? [])
      setCards((cds.data ?? []).map(fromRow))
    }
    setLoading(false)
  }, [boardId])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load()
  }, [load])

  /** On failure, surface the error and resync from the server. */
  const fail = useCallback(
    (message: string) => {
      setError(message)
      void load()
    },
    [load],
  )

  const lastPosition = (columnId: string, excludeId?: string) => {
    const col = cards.filter((c) => c.columnId === columnId && c.id !== excludeId)
    return col.length ? col[col.length - 1].position : 0
  }

  const addCard = useCallback(
    async (columnId: string, input: CardInput) => {
      const col = cards.filter((c) => c.columnId === columnId)
      const position = (col.length ? col[col.length - 1].position : 0) + 1
      const { data, error: err } = await supabase
        .from('cards')
        .insert({
          board_id: boardId,
          column_id: columnId,
          title: input.title,
          description: input.description,
          priority: input.priority,
          category: input.category,
          due_date: input.dueDate,
          position,
        })
        .select(CARD_COLUMNS)
        .single()
      if (err) return fail(err.message)
      setCards((prev) => [...prev, fromRow(data)].sort(byPosition))
    },
    [boardId, cards, fail],
  )

  const updateCard = useCallback(
    async (id: string, input: CardInput) => {
      setCards((prev) => prev.map((c) => (c.id === id ? { ...c, ...input } : c)))
      const { error: err } = await supabase
        .from('cards')
        .update({
          title: input.title,
          description: input.description,
          priority: input.priority,
          category: input.category,
          due_date: input.dueDate,
        })
        .eq('id', id)
      if (err) fail(err.message)
    },
    [fail],
  )

  const deleteCard = useCallback(
    async (id: string) => {
      setCards((prev) => prev.filter((c) => c.id !== id))
      const { error: err } = await supabase.from('cards').delete().eq('id', id)
      if (err) fail(err.message)
    },
    [fail],
  )

  /** Move a card to a column; insert before `beforeId` if given, otherwise at the end. */
  const moveCard = useCallback(
    async (id: string, columnId: string, beforeId?: string) => {
      if (id === beforeId) return
      const target = cards.filter((c) => c.columnId === columnId && c.id !== id)
      const idx = beforeId ? target.findIndex((c) => c.id === beforeId) : -1
      let position: number
      if (idx === -1) position = lastPosition(columnId, id) + 1
      else if (idx === 0) position = target[0].position - 1
      else position = (target[idx - 1].position + target[idx].position) / 2
      setCards((prev) => prev.map((c) => (c.id === id ? { ...c, columnId, position } : c)).sort(byPosition))
      const { error: err } = await supabase.from('cards').update({ column_id: columnId, position }).eq('id', id)
      if (err) fail(err.message)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cards, fail],
  )

  return {
    name,
    columns,
    cards,
    loading,
    notFound,
    error,
    clearError: () => setError(null),
    addCard,
    updateCard,
    deleteCard,
    moveCard,
  }
}
