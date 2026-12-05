import { useEffect, useId } from 'react'
import type { ReactNode } from 'react'
import { CloseIcon } from './icons'
import { IconButton } from './Button'

interface Props {
  title: string
  onClose: () => void
  /** Show the X button in the header (used by the card modal in the design). */
  showClose?: boolean
  width?: number
  children: ReactNode
}

export function Modal({ title, onClose, showClose, width = 448, children }: Props) {
  const titleId = useId()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="ui-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ui-modal" role="dialog" aria-modal="true" aria-labelledby={titleId} style={{ maxWidth: width }}>
        <header className="ui-modal__header">
          <h2 id={titleId} className="ui-modal__title">
            {title}
          </h2>
          {showClose && (
            <IconButton label="Close" onClick={onClose}>
              <CloseIcon />
            </IconButton>
          )}
        </header>
        {children}
      </div>
    </div>
  )
}
