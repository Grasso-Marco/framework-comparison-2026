import { useLinkState } from '@solidjs/router'
import { Loading, type ParentProps } from 'solid-js'
import { useTheme } from '../hooks/useTheme'

function NavLink(props: ParentProps<{ href: string }>) {
  // Routing: useLinkState tells whether a link points at the current route. The shared SCSS styles ".active".
  const link = useLinkState(() => props.href, { end: true })
  return (
    <a href={props.href} class={{ navbar__link: true, active: link.active() }}>
      {props.children}
    </a>
  )
}

// Routing: the router renders the page of the matched route as props.children.
export default function Layout(props: ParentProps) {
  const { theme, toggle } = useTheme()
  const next = () => (theme() === 'dark' ? 'light' : 'dark')

  return (
    <>
      <header class="navbar">
        <nav class="navbar__inner">
          <a href="/tasks" class="navbar__brand">
            ToDo
          </a>
          <div class="navbar__links">
            <NavLink href="/tasks">Tasks</NavLink>
            <NavLink href="/tasks/new">New task</NavLink>
            <NavLink href="/stats">Stats</NavLink>
          </div>
          <button type="button" class="btn" onClick={toggle} aria-label={`Switch to ${next()} mode`}>
            {theme() === 'dark' ? '☀ Light' : '☾ Dark'}
          </button>
        </nav>
      </header>
      <main>
        {/* A lazy page (Stats) needs a Loading boundary above it for its first download */}
        <Loading fallback={null}>{props.children}</Loading>
      </main>
    </>
  )
}