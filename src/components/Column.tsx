import { useState } from 'react'
import type { CardData, ColumnData } from '../types'
import { Button, CountPill, PlusIcon } from './ui'
import { TaskCard } from './TaskCard'

interface Props {
  column: ColumnData
  cards: CardData[]
  draggingId: string | null
  onAdd: (columnId: string) => void
  onOpen: (card: CardData) => void
  onDragStart: (id: string) => void
  onDragEnd: () => void
  onDrop: (columnId: string, beforeId?: string) => void
}

export function Column({ column, cards, draggingId, onAdd, onOpen, onDragStart, onDragEnd, onDrop }: Props) {
  const [over, setOver] = useState(false)

  return (
    <section
      className={`column${over ? ' column--over' : ''}`}
      aria-label={column.title}
      onDragOver={(e) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
        setOver(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setOver(false)
        onDrop(column.id)
      }}
    >
      <header className="column__header">
        <h3 className="column__title">{column.title}</h3>
        <CountPill count={cards.length} />
      </header>
      <div className="column__cards">
        {cards.map((card) => (
          <TaskCard
            key={card.id}
            card={card}
            dragging={draggingId === card.id}
            done={column.title.trim().toLowerCase() === 'done'}
            onOpen={onOpen}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDropOnCard={(targetId) => {
              setOver(false)
              onDrop(column.id, targetId)
            }}
          />
        ))}
      </div>
      <Button variant="ghost" className="column__add" icon={<PlusIcon />} onClick={() => onAdd(column.id)}>
        Add card
      </Button>
    </section>
  )
}
