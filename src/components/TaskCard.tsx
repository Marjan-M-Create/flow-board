import type { DragEvent, KeyboardEvent } from 'react'
import type { CardData } from '../types'
import { AlertIcon, CategoryBadge, PriorityBadge } from './ui'

interface Props {
  card: CardData
  dragging: boolean
  /** Card sits in the Done column, so it can't be overdue. */
  done: boolean
  onOpen: (card: CardData) => void
  onDragStart: (id: string) => void
  onDragEnd: () => void
  onDropOnCard: (targetId: string) => void
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function isOverdue(iso: string): boolean {
  const [y, m, d] = iso.split('-').map(Number)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(y, m - 1, d) < today
}

export function TaskCard({ card, dragging, done, onOpen, onDragStart, onDragEnd, onDropOnCard }: Props) {
  const handleDragStart = (e: DragEvent<HTMLElement>) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', card.id)
    onDragStart(card.id)
  }
  const handleKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpen(card)
    }
  }

  const overdue = !done && isOverdue(card.dueDate)

  return (
    <article
      className={`task-card${dragging ? ' task-card--dragging' : ''}${overdue ? ' task-card--overdue' : ''}`}
      role="button"
      tabIndex={0}
      draggable
      onClick={() => onOpen(card)}
      onKeyDown={handleKey}
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onDropOnCard(card.id)
      }}
    >
      <p className="task-card__title">{card.title}</p>
      <div className="task-card__meta">
        <span className="task-card__badges">
          <PriorityBadge priority={card.priority} />
          {card.category && <CategoryBadge category={card.category} />}
        </span>
        <span className={overdue ? 'task-card__due task-card__due--overdue' : 'task-card__due'}>
          {overdue && <AlertIcon />}
          {overdue && <span className="sr-only">Overdue: </span>}
          {formatDate(card.dueDate)}
        </span>
      </div>
    </article>
  )
}
