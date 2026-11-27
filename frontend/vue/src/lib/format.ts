const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const dateTimeFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

// dueDate is a plain date (YYYY-MM-DD). Build a local date so no time zone shifts it.
export function formatDueDate(value: string): string {
  const [year, month, day] = value.split('-').map(Number)
  return dateFormat.format(new Date(year, month - 1, day))
}

// dateCreated is a UTC timestamp, shown in the user's time zone
export const formatDate = (value: string) => dateFormat.format(new Date(value))
export const formatDateTime = (value: string) => dateTimeFormat.format(new Date(value))
