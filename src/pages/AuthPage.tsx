import { useState } from 'react'
import type { FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { Button, BoardsIcon, Notice, SegmentedToggle, TextField } from '../components/ui'

type Mode = 'password' | 'magic' | 'signup'
type Message = { kind: 'error' | 'info'; text: string }

const MODES: { value: Mode; label: string }[] = [
  { value: 'password', label: 'Password' },
  { value: 'magic', label: 'Magic link' },
  { value: 'signup', label: 'Sign up' },
]

export function AuthPage() {
  const [mode, setMode] = useState<Mode>('password')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<Message | null>(null)

  const run = async (action: () => Promise<Message | null>) => {
    setBusy(true)
    setMessage(null)
    setMessage(await action())
    setBusy(false)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    void run(async () => {
      if (mode === 'password') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return error ? { kind: 'error', text: error.message } : null
      }
      if (mode === 'magic') {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin },
        })
        return error
          ? { kind: 'error', text: error.message }
          : { kind: 'info', text: 'Check your email for a sign-in link.' }
      }
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin },
      })
      if (error) return { kind: 'error', text: error.message }
      return data.session ? null : { kind: 'info', text: 'Check your email to confirm your account, then sign in.' }
    })
  }

  const forgotPassword = () => {
    if (!email) {
      setMessage({ kind: 'error', text: 'Enter your email address first.' })
      return
    }
    void run(async () => {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      return error
        ? { kind: 'error', text: error.message }
        : { kind: 'info', text: 'Check your email for a password reset link.' }
    })
  }

  const needsPassword = mode !== 'magic'
  const submitLabel = mode === 'password' ? 'Sign in' : mode === 'magic' ? 'Send magic link' : 'Create account'

  return (
    <main className="auth">
      <div className="auth__brand">
        <span className="auth__logo">
          <BoardsIcon />
        </span>
        <h1 className="auth__title">FlowBoard</h1>
        <p className="muted">Sign in to manage your boards</p>
      </div>
      <div className="auth__card">
        <SegmentedToggle
          options={MODES}
          value={mode}
          onChange={(m) => {
            setMode(m)
            setMessage(null)
          }}
        />
        <form className="form" onSubmit={submit}>
          <TextField
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          {needsPassword && (
            <TextField
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            />
          )}
          {mode === 'password' && (
            <div className="auth__forgot">
              <Button variant="link" onClick={forgotPassword}>
                Forgot password?
              </Button>
            </div>
          )}
          {message && <Notice kind={message.kind}>{message.text}</Notice>}
          <Button type="submit" fullWidth disabled={busy}>
            {submitLabel}
          </Button>
        </form>
      </div>
    </main>
  )
}
