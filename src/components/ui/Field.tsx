import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface FieldShellProps {
  label: string
  /** Small uppercase muted label (used for secondary fields in the design). */
  caps?: boolean
  id: string
  children: ReactNode
}

function FieldShell({ label, caps, id, children }: FieldShellProps) {
  return (
    <div className="ui-field">
      <label htmlFor={id} className={`ui-field__label${caps ? ' ui-field__label--caps' : ''}`}>
        {label}
      </label>
      {children}
    </div>
  )
}

type Common = { label: string; caps?: boolean }

export function TextField({ label, caps, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <FieldShell label={label} caps={caps} id={id}>
      <input id={id} className="ui-control" {...rest} />
    </FieldShell>
  )
}

export function TextArea({ label, caps, ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <FieldShell label={label} caps={caps} id={id}>
      <textarea id={id} className="ui-control ui-control--textarea" {...rest} />
    </FieldShell>
  )
}

export function SelectField({ label, caps, children, ...rest }: Common & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <FieldShell label={label} caps={caps} id={id}>
      <select id={id} className="ui-control" {...rest}>
        {children}
      </select>
    </FieldShell>
  )
}

export function DateField({ label, caps, ...rest }: Common & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  const id = useId()
  return (
    <FieldShell label={label} caps={caps} id={id}>
      <input id={id} type="date" className="ui-control" {...rest} />
    </FieldShell>
  )
}
