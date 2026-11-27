import { Link, NavLink, Outlet } from 'react-router'
import { useTheme } from '../hooks/useTheme'

// Routing: <NavLink> marks the link of the current route with the "active" class,
// <Outlet> renders the page of the matched child route.
export default function Layout() {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <>
      <header className="navbar">
        <nav className="navbar__inner">
          <Link to="/tasks" className="navbar__brand">
            ToDo
          </Link>
          <div className="navbar__links">
            <NavLink to="/tasks" end className="navbar__link">
              Tasks
            </NavLink>
            <NavLink to="/tasks/new" end className="navbar__link">
              New task
            </NavLink>
            <NavLink to="/stats" end className="navbar__link">
              Stats
            </NavLink>
          </div>
          <button type="button" className="btn" onClick={toggle} aria-label={`Switch to ${next} mode`}>
            {theme === 'dark' ? '☀ Light' : '☾ Dark'}
          </button>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
