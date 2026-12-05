import { Link, useParams } from 'react-router-dom'
import { useBoardData } from '../hooks/useBoardData'
import { BoardHeader } from '../components/BoardHeader'
import { Board } from '../components/Board'
import { Button, Notice } from '../components/ui'

export function BoardPage() {
  const { boardId = '' } = useParams()
  const data = useBoardData(boardId)

  if (data.loading) return <p className="page muted">Loading…</p>
  if (data.notFound) {
    return (
      <main className="page">
        <p>Board not found.</p>
        <Link to="/">Back to My Boards</Link>
      </main>
    )
  }

  return (
    <>
      <BoardHeader name={data.name} columnCount={data.columns.length} />
      {data.error && (
        <div className="board-error">
          <Notice kind="error">{data.error}</Notice>
          <Button variant="link" onClick={data.clearError}>
            Dismiss
          </Button>
        </div>
      )}
      <Board
        columns={data.columns}
        cards={data.cards}
        onAdd={(columnId, input) => void data.addCard(columnId, input)}
        onUpdate={(id, input) => void data.updateCard(id, input)}
        onDelete={(id) => void data.deleteCard(id)}
        onMove={(id, columnId, beforeId) => void data.moveCard(id, columnId, beforeId)}
      />
    </>
  )
}
