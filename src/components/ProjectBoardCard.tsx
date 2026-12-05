import { Link } from 'react-router-dom'
import type { BoardSummary } from '../types'

export function ProjectBoardCard({ board }: { board: BoardSummary }) {
  const date = new Date(board.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  return (
    <Link to={`/boards/${board.id}`} className="project-card">
      <span className="project-card__title">{board.name}</span>
      <span className="project-card__date">{date}</span>
    </Link>
  )
}
