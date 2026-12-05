import { Link } from 'react-router-dom'

export function BoardHeader({ name, columnCount }: { name: string; columnCount: number }) {
  return (
    <div className="board-header">
      <Link to="/" className="board-header__crumb">
        Boards
      </Link>
      <span className="board-header__sep">/</span>
      <h1 className="board-header__title">{name}</h1>
      <span className="board-header__meta">
        {columnCount} {columnCount === 1 ? 'column' : 'columns'}
      </span>
    </div>
  )
}
