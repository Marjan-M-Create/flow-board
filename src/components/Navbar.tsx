import { Link, Outlet } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../auth/useAuth'
import { Avatar, BoardsIcon } from './ui'

/** Primary navbar plus an outlet for the signed-in pages. */
export function AppLayout() {
  const { session } = useAuth()
  const email = session?.user.email ?? ''

  return (
    <>
      <nav className="navbar">
        <div className="navbar__left">
          <Link to="/" className="navbar__brand">
            <span className="navbar__logo">
              <BoardsIcon />
            </span>
            FlowBoard
          </Link>
          <Link to="/">Boards</Link>
        </div>
        <div className="navbar__right">
          <Avatar name={email} />
          <button type="button" className="navbar__signout" onClick={() => void supabase.auth.signOut()}>
            Sign out
          </button>
        </div>
      </nav>
      <Outlet />
    </>
  )
}
