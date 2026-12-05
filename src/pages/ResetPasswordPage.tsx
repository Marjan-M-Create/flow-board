import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Button, Notice, TextField } from '../components/ui'

export function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const { error: err } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (err) setError(err.message)
    else navigate('/')
  }

  return (
    <main className="auth">
      <div className="auth__card">
        <h1 className="auth__title">Set a new password</h1>
        <form className="form" onSubmit={(e) => void submit(e)}>
          <TextField
            label="New password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete="new-password"
            autoFocus
          />
          {error && <Notice kind="error">{error}</Notice>}
          <Button type="submit" fullWidth disabled={busy}>
            Update password
          </Button>
        </form>
      </div>
    </main>
  )
}
