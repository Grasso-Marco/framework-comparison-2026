import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { getTasks, type TaskPriority, type TaskStatus } from '../api/tasks'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import { ErrorState, LoadingState } from '../components/StateViews'
import { useFetch } from '../hooks/useFetch'
import { formatDate, formatDueDate } from '../lib/format'
import { priorityOptions, statusOptions } from '../lib/labels'

export default function TaskPage() {
  const { data: tasks, error, loading, reload } = useFetch(getTasks)

  // Reactivity: the filters are state, the filtered list is derived from them.
  // Every keystroke or selection re-renders the list, no submit button needed.
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<TaskStatus | ''>('')
  const [priority, setPriority] = useState<TaskPriority | ''>('')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return (tasks ?? []).filter(
      (task) =>
        (!term || task.title.toLowerCase().includes(term) || (task.descriptionShort ?? '').toLowerCase().includes(term)) &&
        (!status || task.status === status) &&
        (!priority || task.priority === priority),
    )
  }, [tasks, search, status, priority])

  const hasFilters = search !== '' || status !== '' || priority !== ''

  function clearFilters() {
    setSearch('')
    setStatus('')
    setPriority('')
  }

  return (
    <div className="page">
      <div className="page__header">
        <h1>Tasks</h1>
        <Link to="/tasks/new" className="btn btn--primary">
          New task
        </Link>
      </div>

      <div className="filters">
        <input
          type="search"
          className="input"
          placeholder="Search title or description…"
          aria-label="Search tasks"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          className="input"
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value as TaskStatus | '')}
        >
          <option value="">All statuses</option>
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          className="input"
          aria-label="Filter by priority"
          value={priority}
          onChange={(event) => setPriority(event.target.value as TaskPriority | '')}
        >
          <option value="">All priorities</option>
          {priorityOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button type="button" className="btn" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      {loading && <LoadingState message="Loading tasks…" />}

      {error && <ErrorState message={error.message} onRetry={reload} />}

      {tasks && filtered.length === 0 && (
        <div className="state">
          <p>{hasFilters ? 'No tasks match your filters.' : 'No tasks yet. Create your first task!'}</p>
        </div>
      )}

      {tasks && filtered.length > 0 && (
        <>
          <p className="muted">
            Showing {filtered.length} of {tasks.length} tasks
          </p>
          <ul className="task-list">
            {filtered.map((task) => (
              <li key={task.id}>
                <Link to={`/tasks/${task.id}`} className="task-card">
                  <div className="task-card__header">
                    <span className="task-card__title">{task.title}</span>
                    <div className="badges">
                      <StatusBadge status={task.status} />
                      <PriorityBadge priority={task.priority} />
                    </div>
                  </div>
                  {task.descriptionShort && <p className="muted">{task.descriptionShort}</p>}
                  <div className="task-card__meta">
                    <span>{task.dueDate ? `Due ${formatDueDate(task.dueDate)}` : 'No due date'}</span>
                    <span>Created {formatDate(task.dateCreated)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
