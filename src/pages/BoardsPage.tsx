import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBoards } from '../hooks/useBoards'
import { Button, Notice } from '../components/ui'
import { ProjectBoardCard } from '../components/ProjectBoardCard'
import { CreateBoardModal } from '../components/CreateBoardModal'

export function BoardsPage() {
  const { boards, loading, error, createBoard } = useBoards()
  const [creating, setCreating] = useState(false)
  const navigate = useNavigate()

  const handleCreate = async (name: string) => {
    const id = await createBoard(name)
    if (id) navigate(`/boards/${id}`)
  }

  return (
    <main className="page">
      <div className="page__header">
        <h1 className="page__title">My Boards</h1>
        <Button onClick={() => setCreating(true)}>New board</Button>
      </div>
      {error && <Notice kind="error">{error}</Notice>}
      {!loading && boards.length === 0 && !error && <p className="muted">No boards yet. Create your first one.</p>}
      <div className="board-grid">
        {boards.map((b) => (
          <ProjectBoardCard key={b.id} board={b} />
        ))}
      </div>
      {creating && <CreateBoardModal onCreate={handleCreate} onClose={() => setCreating(false)} />}
    </main>
  )
}
