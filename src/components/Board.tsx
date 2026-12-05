import { useCallback, useState } from 'react'
import type { CardData, CardInput, ColumnData } from '../types'
import { Column } from './Column'
import { CardModal } from './CardModal'
import { ConfirmDeleteModal } from './ConfirmDeleteModal'
import { Snackbar } from './ui'

type ModalState =
  | { mode: 'closed' }
  | { mode: 'confirm-delete'; card: CardData }
  | { mode: 'add'; columnId: string } | { mode: 'edit'; card: CardData }

interface Props {
  columns: ColumnData[]
  cards: CardData[]
  onAdd: (columnId: string, input: CardInput) => void
  onUpdate: (id: string, input: CardInput) => void
  onDelete: (id: string) => void
  onMove: (id: string, columnId: string, beforeId?: string) => void
}

export function Board({ columns, cards, onAdd, onUpdate, onDelete, onMove }: Props) {
  const [modal, setModal] = useState<ModalState>({ mode: 'closed' })
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [snackbar, setSnackbar] = useState<string | null>(null)
  const close = () => setModal({ mode: 'closed' })
  const clearSnackbar = useCallback(() => setSnackbar(null), [])

  const handleDrop = (columnId: string, beforeId?: string) => {
    if (draggingId) onMove(draggingId, columnId, beforeId)
    setDraggingId(null)
  }

  const handleSave = (input: CardInput) => {
    if (modal.mode === 'edit') onUpdate(modal.card.id, input)
    else if (modal.mode === 'add') onAdd(modal.columnId, input)
    close()
  }

  return (
    <>
      <main className="board">
        {columns.map((col) => (
          <Column
            key={col.id}
            column={col}
            cards={cards.filter((c) => c.columnId === col.id)}
            draggingId={draggingId}
            onAdd={(columnId) => setModal({ mode: 'add', columnId })}
            onOpen={(card) => setModal({ mode: 'edit', card })}
            onDragStart={setDraggingId}
            onDragEnd={() => setDraggingId(null)}
            onDrop={handleDrop}
          />
        ))}
      </main>
      {(modal.mode === 'add' || modal.mode === 'edit') && (
        <CardModal
          card={modal.mode === 'edit' ? modal.card : undefined}
          onSave={handleSave}
          onDelete={
            modal.mode === 'edit'
              ? () => setModal({ mode: 'confirm-delete', card: modal.card })
              : undefined
          }
          onClose={close}
        />
      )}
      {modal.mode === 'confirm-delete' && (
        <ConfirmDeleteModal
          onCancel={() => setModal({ mode: 'edit', card: modal.card })}
          onConfirm={() => {
            onDelete(modal.card.id)
            setSnackbar(`"${modal.card.title}" was deleted`)
            close()
          }}
        />
      )}
      {snackbar && <Snackbar message={snackbar} onClose={clearSnackbar} />}
    </>
  )
}
