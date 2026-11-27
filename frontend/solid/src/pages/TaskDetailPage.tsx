import { useNavigate, useParams } from '@solidjs/router'
import { createMemo, createSignal, Show } from 'solid-js'
import { deleteTask, getTask } from '../api/tasks'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import { AsyncBoundary } from '../components/StateViews'
import { formatDateTime, formatDueDate } from '../lib/format'

export default function TaskDetailPage() {
  // Routing: read the :id parameter of the URL, the task reloads when it changes
  const params = useParams<{ id: string }>()
  const navigate = useNavigate()
  const task = createMemo(() => getTask(params.id))

  const [deleting, setDeleting] = createSignal(false)
  const [deleteError, setDeleteError] = createSignal<string | null>(null)

  async function handleDelete() {
    if (!window.confirm('Delete this task? This cannot be undone.')) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteTask(params.id)
      navigate('/tasks') // Routing: programmatic navigation
    } catch (e) {
      setDeleteError((e as Error).message)
      setDeleting(false)
    }
  }

  return (
    <div class="page">
      <AsyncBoundary loading="Loading task…" errorExtra={<a href="/tasks">Back to tasks</a>}>
        <article class="card">
          <div class="detail__header">
            <h1>{task().title}</h1>
            <div class="badges">
              <StatusBadge status={task().status} />
              <PriorityBadge priority={task().priority} />
            </div>
          </div>

          <dl class="detail-list">
            <dt>Short description</dt>
            <dd>{task().descriptionShort ?? '—'}</dd>
            <dt>Long description</dt>
            <dd>{task().descriptionLong ?? '—'}</dd>
            <dt>Due date</dt>
            <dd>{task().dueDate ? formatDueDate(task().dueDate!) : '—'}</dd>
            <dt>Created</dt>
            <dd>{formatDateTime(task().dateCreated)}</dd>
          </dl>

          <Show when={deleteError()}>
            <div class="alert" role="alert">
              {deleteError()}
            </div>
          </Show>

          <div class="detail__actions">
            <a href={`/tasks/${task().id}/edit`} class="btn btn--primary">
              Edit
            </a>
            <button type="button" class="btn btn--danger" onClick={handleDelete} disabled={deleting()}>
              {deleting() ? 'Deleting…' : 'Delete'}
            </button>
            <a href="/tasks" class="btn">
              Back to list
            </a>
          </div>
        </article>
      </AsyncBoundary>
    </div>
  )
}
