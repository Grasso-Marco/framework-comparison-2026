import { useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getTask, updateTask } from '../api/tasks'
import { ErrorState, LoadingState } from '../components/StateViews'
import TaskForm from '../components/TaskForm'
import { useFetch } from '../hooks/useFetch'

// Reuses the form of NewTaskPage, pre-filled with the loaded task
export default function EditTaskPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const load = useCallback(() => getTask(id), [id])
  const { data: task, error, loading, reload } = useFetch(load)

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
      <h1>Edit task</h1>
      <div className="card">
        <TaskForm
          task={task}
          submitLabel="Save changes"
          cancelTo={`/tasks/${task.id}`}
          onSubmit={async (input) => {
            await updateTask(task.id, input)
            navigate(`/tasks/${task.id}`)
          }}
        />
      </div>
    </div>
  )
}
