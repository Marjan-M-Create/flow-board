import { createContext } from 'react'
import type { Session } from '@supabase/supabase-js'

export interface AuthState {
  session: Session | null
  ready: boolean
}

export const AuthContext = createContext<AuthState>({ session: null, ready: false })
