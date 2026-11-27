import { createMemo, createSignal, For, Show } from 'solid-js'
import { getTasks, type TaskPriority, type TaskStatus } from '../api/tasks'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import { AsyncBoundary } from '../components/StateViews'
import { formatDate, formatDueDate } from '../lib/format'
import { priorityOptions, statusOptions } from '../lib/labels'

export default function TaskPage() {
  // Async state: a memo that returns a promise reads like a plain value, Loading and Errored handle the rest
  const tasks = createMemo(() => getTasks())

  // Reactivity: the filters are signals, the filtered list is a memo derived from them.
  // Every keystroke or selection updates the list, no submit button needed.
  const [search, setSearch] = createSignal('')
  const [status, setStatus] = createSignal<TaskStatus | ''>('')
  const [priority, setPriority] = createSignal<TaskPriority | ''>('')

  const filtered = createMemo(() => {
    const term = search().trim().toLowerCase()
    return tasks().filter(
      (task) =>
        (!term || task.title.toLowerCase().includes(term) || (task.descriptionShort ?? '').toLowerCase().includes(term)) &&
        (!status() || task.status === status()) &&
        (!priority() || task.priority === priority()),
    )
  })

  const hasFilters = () => search() !== '' || status() !== '' || priority() !== ''

  function clearFilters() {
    setSearch('')
    setStatus('')
    setPriority('')
  }

  return (
    <div class="page">
      <div class="page__header">
        <h1>Tasks</h1>
        <a href="/tasks/new" class="btn btn--primary">
          New task
        </a>
      </div>

      <div class="filters">
        <input
          type="search"
          class="input"
          placeholder="Search title or description…"
          aria-label="Search tasks"
          value={search()}
          onInput={(e) => setSearch(e.currentTarget.value)}
        />
        <select
          class="input"
          aria-label="Filter by status"
          value={status()}
          onChange={(e) => setStatus(e.currentTarget.value as TaskStatus | '')}
        >
          <option value="">All statuses</option>
          <For each={statusOptions}>{(option) => <option value={option.value}>{option.label}</option>}</For>
        </select>
        <select
          class="input"
          aria-label="Filter by priority"
          value={priority()}
          onChange={(e) => setPriority(e.currentTarget.value as TaskPriority | '')}
        >
          <option value="">All priorities</option>
          <For each={priorityOptions}>{(option) => <option value={option.value}>{option.label}</option>}</For>
        </select>
        <button type="button" class="btn" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      <AsyncBoundary loading="Loading tasks…">
        <Show
          when={filtered().length > 0}
          fallback={
            <div class="state">
              <p>{hasFilters() ? 'No tasks match your filters.' : 'No tasks yet. Create your first task!'}</p>
            </div>
          }
        >
          <p class="muted">
            Showing {filtered().length} of {tasks().length} tasks
          </p>
          <ul class="task-list">
            <For each={filtered()}>
              {(task) => (
                <li>
                  <a href={`/tasks/${task.id}`} class="task-card">
                    <div class="task-card__header">
                      <span class="task-card__title">{task.title}</span>
                      <div class="badges">
                        <StatusBadge status={task.status} />
                        <PriorityBadge priority={task.priority} />
                      </div>
                    </div>
                    <Show when={task.descriptionShort}>
                      <p class="muted">{task.descriptionShort}</p>
                    </Show>
                    <div class="task-card__meta">
                      <span>{task.dueDate ? `Due ${formatDueDate(task.dueDate)}` : 'No due date'}</span>
                      <span>Created {formatDate(task.dateCreated)}</span>
                    </div>
                  </a>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </AsyncBoundary>
    </div>
  )
}
