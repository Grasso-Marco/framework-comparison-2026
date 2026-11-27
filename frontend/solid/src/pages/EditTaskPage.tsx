import { useNavigate, useParams } from '@solidjs/router'
import { createMemo } from 'solid-js'
import { getTask, updateTask, type TaskInput } from '../api/tasks'
import { AsyncBoundary } from '../components/StateViews'
import TaskForm from '../components/TaskForm'

// Reuses the form of NewTaskPage, pre-filled with the loaded task
export default function EditTaskPage() {
  const params = useParams<{ id: string }>()
  const navigate = useNavigate()
  const task = createMemo(() => getTask(params.id))

  async function save(input: TaskInput) {
    await updateTask(params.id, input)
    navigate(`/tasks/${params.id}`)
  }

  return (
    <div class="page">
      <AsyncBoundary loading="Loading task…" errorExtra={<a href="/tasks">Back to tasks</a>}>
        <h1>Edit task</h1>
        <div class="card">
          <TaskForm task={task()} submitLabel="Save changes" cancelTo={`/tasks/${task().id}`} onSubmit={save} />
        </div>
      </AsyncBoundary>
    </div>
  )
}
