import type { Category, Priority } from '../../types'

export function CountPill({ count }: { count: number }) {
  return <span className="ui-count-pill">{count}</span>
}

export function Avatar({ name }: { name: string }) {
  return (
    <span className="ui-avatar" aria-hidden="true">
      {(name.trim()[0] ?? '?').toUpperCase()}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <span className={`ui-badge ui-badge--${priority.toLowerCase()}`}>{priority}</span>
}

export function CategoryBadge({ category }: { category: Category }) {
  return <span className={`ui-badge ui-badge--${category.toLowerCase()}`}>{category}</span>
}

interface ToggleProps<T extends string> {
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

export function SegmentedToggle<T extends string>({ options, value, onChange }: ToggleProps<T>) {
  return (
    <div className="ui-toggle" role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={o.value === value}
          className={`ui-toggle__item${o.value === value ? ' ui-toggle__item--active' : ''}`}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Notice({ kind, children }: { kind: 'error' | 'info'; children: React.ReactNode }) {
  return (
    <p className={`ui-notice ui-notice--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  )
}
