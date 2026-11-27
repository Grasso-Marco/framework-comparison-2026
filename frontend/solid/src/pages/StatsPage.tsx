import { createMemo, For } from 'solid-js'
import { getTasks, type Task } from '../api/tasks'
import { AsyncBoundary } from '../components/StateViews'
import { priorityOptions, statusOptions } from '../lib/labels'

// Simulated loading delay (about 1 second) so the loading indicator is visible
async function loadTasksSlowly(): Promise<Task[]> {
  const [tasks] = await Promise.all([getTasks(), new Promise((resolve) => setTimeout(resolve, 1000))])
  return tasks
}

function StatCard(props: { label: string; value: number }) {
  return (
    <div class="stat-card">
      <span class="stat-card__value">{props.value}</span>
      <span class="stat-card__label">{props.label}</span>
    </div>
  )
}

// The default export is what the router loads lazily (see router.tsx)
export default function StatsPage() {
  const tasks = createMemo(loadTasksSlowly)

  return (
    <div class="page">
      <h1>Statistics</h1>

      <AsyncBoundary loading="Calculating statistics…">
        <section class="stats-section">
          <h2>Total</h2>
          <div class="stats-grid">
            <StatCard label="Tasks" value={tasks().length} />
          </div>
        </section>

        <section class="stats-section">
          <h2>By status</h2>
          <div class="stats-grid">
            <For each={statusOptions}>
              {(option) => (
                <StatCard label={option.label} value={tasks().filter((task) => task.status === option.value).length} />
              )}
            </For>
          </div>
        </section>

        <section class="stats-section">
          <h2>By priority</h2>
          <div class="stats-grid">
            <For each={priorityOptions}>
              {(option) => (
                <StatCard label={option.label} value={tasks().filter((task) => task.priority === option.value).length} />
              )}
            </For>
          </div>
        </section>
      </AsyncBoundary>
    </div>
  )
}
