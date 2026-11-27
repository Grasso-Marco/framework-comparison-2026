import { createBrowserRouter, redirect } from 'react-router'
import Layout from './components/Layout'
import EditTaskPage from './pages/EditTaskPage'
import NewTaskPage from './pages/NewTaskPage'
import TaskDetailPage from './pages/TaskDetailPage'
import TaskPage from './pages/TaskPage'

// Routing: a route table (data router). The layout route renders the navbar and
// an <Outlet> for the child pages.
export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, loader: () => redirect('/tasks') },
      { path: 'tasks', Component: TaskPage },
      { path: 'tasks/new', Component: NewTaskPage },
      { path: 'tasks/:id', Component: TaskDetailPage },
      { path: 'tasks/:id/edit', Component: EditTaskPage },
      {
        // Route-level code splitting: the Stats chunk is only downloaded on first visit
        path: 'stats',
        lazy: async () => ({ Component: (await import('./pages/StatsPage')).StatsPage }),
      },
      { path: '*', loader: () => redirect('/tasks') },
    ],
  },
])
