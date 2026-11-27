import { useCallback, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { deleteTask, getTask } from '../api/tasks'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import { ErrorState, LoadingState } from '../components/StateViews'
import { useFetch } from '../hooks/useFetch'
import { formatDateTime, formatDueDate } from '../lib/format'

export default function TaskDetailPage() {
  // Routing: read the :id parameter of the URL
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const load = useCallback(() => getTask(id), [id])
  const { data: task, error, loading, reload } = useFetch(load)

  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  async function handleDelete() {
    if (!window.confirm('Delete this task? This cannot be undone.')) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteTask(id)
      navigate('/tasks') // Routing: programmatic navigation
    } catch (e) {
      setDeleteError((e as Error).message)
      setDeleting(false)
    }
  }

  if (loading) return <div className="page"><LoadingState message="Loading task…" /></div>

  if (error || !task)
    return (
      <div className="page">
        <ErrorState message={error?.message ?? 'Task not found'} onRetry={error?.status === 404 ? undefined : reload}>
          <Link to="/tasks">Back to tasks</Link>
        </ErrorState>
      </div>
    )

  return (
    <div className="page">
      <article className="card">
        <div className="detail__header">
          <h1>{task.title}</h1>
          <div className="badges">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
        </div>

        <dl className="detail-list">
          <dt>Short description</dt>
          <dd>{task.descriptionShort ?? '—'}</dd>
          <dt>Long description</dt>
          <dd>{task.descriptionLong ?? '—'}</dd>
          <dt>Due date</dt>
          <dd>{task.dueDate ? formatDueDate(task.dueDate) : '—'}</dd>
          <dt>Created</dt>
          <dd>{formatDateTime(task.dateCreated)}</dd>
        </dl>

        {deleteError && (
          <div className="alert" role="alert">
            {deleteError}
          </div>
        )}

        <div className="detail__actions">
          <Link to={`/tasks/${task.id}/edit`} className="btn btn--primary">
            Edit
          </Link>
          <button type="button" className="btn btn--danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
          <Link to="/tasks" className="btn">
            Back to list
          </Link>
        </div>
      </article>
    </div>
  )
}
