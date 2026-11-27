import { getTasks, type Task } from '../api/tasks'
import { ErrorState, LoadingState } from '../components/StateViews'
import { useFetch } from '../hooks/useFetch'
import { priorityOptions, statusOptions } from '../lib/labels'

// Simulated loading delay (about 1 second) so the loading indicator is visible
async function loadTasksSlowly(): Promise<Task[]> {
  const [tasks] = await Promise.all([getTasks(), new Promise((resolve) => setTimeout(resolve, 1000))])
  return tasks
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="stat-card">
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  )
}

// Exported by name; the router loads this module lazily (see router.tsx)
export function StatsPage() {
  const { data: tasks, error, loading, reload } = useFetch(loadTasksSlowly)

  return (
    <div className="page">
      <h1>Statistics</h1>

      {loading && <LoadingState message="Calculating statistics…" />}

      {error && <ErrorState message={error.message} onRetry={reload} />}

      {tasks && (
        <>
          <section className="stats-section">
            <h2>Total</h2>
            <div className="stats-grid">
              <StatCard label="Tasks" value={tasks.length} />
            </div>
          </section>

          <section className="stats-section">
            <h2>By status</h2>
            <div className="stats-grid">
              {statusOptions.map(({ value, label }) => (
                <StatCard key={value} label={label} value={tasks.filter((task) => task.status === value).length} />
              ))}
            </div>
          </section>

          <section className="stats-section">
            <h2>By priority</h2>
            <div className="stats-grid">
              {priorityOptions.map(({ value, label }) => (
                <StatCard key={value} label={label} value={tasks.filter((task) => task.priority === value).length} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
