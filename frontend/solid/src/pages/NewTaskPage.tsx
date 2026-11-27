import { useNavigate } from '@solidjs/router'
import { createTask, type TaskInput } from '../api/tasks'
import TaskForm from '../components/TaskForm'

export default function NewTaskPage() {
  const navigate = useNavigate()

  async function save(input: TaskInput) {
    await createTask(input)
    navigate('/tasks')
  }

  return (
    <div class="page">
      <h1>New task</h1>
      <div class="card">
        <TaskForm submitLabel="Create task" cancelTo="/tasks" onSubmit={save} />
      </div>
    </div>
  )
}
