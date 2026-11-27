import type { TaskPriority, TaskStatus } from '../api/tasks'

export const StatusBadge = ({ status }: { status: TaskStatus }) => (
  <span className={`badge badge--status-${status}`}>{status}</span>
)

export const PriorityBadge = ({ priority }: { priority: TaskPriority }) => (
  <span className={`badge badge--priority-${priority}`}>{priority}</span>
)
