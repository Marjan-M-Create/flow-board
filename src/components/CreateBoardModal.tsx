import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Modal, TextField } from './ui'

interface Props {
  onCreate: (name: string) => Promise<void>
  onClose: () => void
}

export function CreateBoardModal({ onCreate, onClose }: Props) {
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    await onCreate(name.trim())
    setBusy(false)
  }

  return (
    <Modal title="Create board" onClose={onClose}>
      <form className="form" onSubmit={(e) => void submit(e)}>
        <TextField
          label="Board name"
          placeholder="e.g. Product Roadmap"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={80}
          autoFocus
        />
        <div className="form__actions">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={busy || !name.trim()}>
            Create
          </Button>
        </div>
      </form>
    </Modal>
  )
}
