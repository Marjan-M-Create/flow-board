import { useState } from 'react'
import type { FormEvent } from 'react'
import { CATEGORIES, PRIORITIES } from '../types'
import type { CardData, CardInput, Category, Priority } from '../types'
import { Button, DateField, Modal, SelectField, TextArea, TextField } from './ui'

interface Props {
  card?: CardData
  onSave: (input: CardInput) => void
  onDelete?: () => void
  onClose: () => void
}

export function CardModal({ card, onSave, onDelete, onClose }: Props) {
  const [title, setTitle] = useState(card?.title ?? '')
  const [description, setDescription] = useState(card?.description ?? '')
  const [priority, setPriority] = useState<Priority>(card?.priority ?? 'Medium')
  const [category, setCategory] = useState<Category | null>(card?.category ?? null)
  const [dueDate, setDueDate] = useState(card?.dueDate ?? '')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSave({ title: title.trim(), description: description.trim(), priority, category, dueDate })
  }

  return (
    <Modal title="Card" onClose={onClose} showClose width={512}>
      <form className="form" onSubmit={submit}>
        <TextField
          label="Name"
          placeholder="Enter card name..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          maxLength={120}
          autoFocus
        />
        <TextArea
          label="Description"
          caps
          placeholder="Add a description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={2000}
        />
        <div className="form__row">
          <SelectField label="Priority" caps value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </SelectField>
          <SelectField
            label="Category"
            caps
            value={category ?? ''}
            onChange={(e) => setCategory((e.target.value || null) as Category | null)}
          >
            <option value="">None</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </SelectField>
        </div>
        <DateField label="Due Date" caps value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
        <div className="form__footer">
          {onDelete ? (
            <Button variant="danger-link" onClick={onDelete}>
              Delete card
            </Button>
          ) : (
            <span />
          )}
          <div className="form__actions">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
