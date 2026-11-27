import type { TaskPriority, TaskStatus } from '../api/tasks'

export const StatusBadge = (props: { status: TaskStatus }) => (
  <span class={`badge badge--status-${props.status}`}>{props.status}</span>
)

export const PriorityBadge = (props: { priority: TaskPriority }) => (
  <span class={`badge badge--priority-${props.priority}`}>{props.priority}</span>
)