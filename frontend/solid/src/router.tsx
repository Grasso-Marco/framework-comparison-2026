import { createRouter, defineRoutes, useNavigate } from '@solidjs/router'
import { lazy } from 'solid-js'
import EditTaskPage from './pages/EditTaskPage'
import NewTaskPage from './pages/NewTaskPage'
import TaskDetailPage from './pages/TaskDetailPage'
import TaskPage from './pages/TaskPage'

// Route-level code splitting: the Stats chunk is only downloaded on first visit
const StatsPage = lazy(() => import('./pages/StatsPage'))

function Redirect() {
  const navigate = useNavigate()
  navigate('/tasks', { replace: true })
  return null
}

// Routing: one router instance created from a route table. The layout is passed to the
// <Router> component in index.tsx and renders the matched page as props.children.
export const Router = createRouter({
  routes: defineRoutes([
    { path: '/', component: Redirect },
    { path: '/tasks', component: TaskPage },
    { path: '/tasks/new', component: NewTaskPage },
    { path: '/tasks/:id', component: TaskDetailPage },
    { path: '/tasks/:id/edit', component: EditTaskPage },
    { path: '/stats', component: StatsPage },
    { path: '*404', component: Redirect },
  ]),
})