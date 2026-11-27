import { useNavigate } from 'react-router'
import { createTask } from '../api/tasks'
import TaskForm from '../components/TaskForm'

export default function NewTaskPage() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <h1>New task</h1>
      <div className="card">
        <TaskForm
          submitLabel="Create task"
          cancelTo="/tasks"
          onSubmit={async (input) => {
            await createTask(input)
            navigate('/tasks')
          }}
        />
      </div>
    </div>
  )
}
