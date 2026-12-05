import { useEffect } from 'react'

interface Props {
  message: string
  onClose: () => void
  duration?: number
}

export function Snackbar({ message, onClose, duration = 4000 }: Props) {
  useEffect(() => {
    const t = setTimeout(onClose, duration)
    return () => clearTimeout(t)
  }, [message, duration, onClose])

  return (
    <div className="ui-snackbar" role="status" aria-live="polite">
      {message}
    </div>
  )
}
