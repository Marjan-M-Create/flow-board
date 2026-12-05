import { Button, Modal } from './ui'

interface Props {
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDeleteModal({ onConfirm, onCancel }: Props) {
  return (
    <Modal title="Remove card" onClose={onCancel}>
      <p>Are you sure you want to remove this card</p>
      <div className="form__actions">
        <Button variant="ghost" onClick={onCancel}>
          No
        </Button>
        <Button onClick={onConfirm} autoFocus>
          Yes
        </Button>
      </div>
    </Modal>
  )
}
