const MONTHS = { day: 'numeric', month: 'short', year: 'numeric' }

/**
 * Format a tracker date (YYYY-MM-DD) for display. Invalid input renders a dash
 * instead of the browser's "Invalid Date" text.
 */
export function formatDate(value) {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!parts) return '—'
  const date = new Date(`${value}T00:00:00`)
  const valid =
    date.getFullYear() === Number(parts[1]) &&
    date.getMonth() === Number(parts[2]) - 1 &&
    date.getDate() === Number(parts[3])
  if (!valid) return '—'
  return date.toLocaleDateString('id-ID', MONTHS)
}

export function statusClass(status) {
  return status === 'Solved' ? 'status-solved' : 'status-progress'
}

/**
 * Keep the writeups matching the active filters. `all` disables a dimension;
 * the query matches title or notes, ignoring case and surrounding whitespace.
 */
export function filterWriteups(writeups, filters = {}) {
  const { platform = 'all', difficulty = 'all', query = '' } = filters
  const needle = query.trim().toLowerCase()
  return writeups.filter((writeup) => {
    const platformMatch = platform === 'all' || writeup.platform === platform
    const difficultyMatch = difficulty === 'all' || writeup.difficulty === difficulty
    const queryMatch =
      !needle ||
      writeup.title.toLowerCase().includes(needle) ||
      (writeup.notes ?? '').toLowerCase().includes(needle)
    return platformMatch && difficultyMatch && queryMatch
  })
}

export function summarizeWriteups(writeups) {
  const solved = writeups.filter((writeup) => writeup.status === 'Solved').length
  return {
    total: writeups.length,
    solved,
    inProgress: writeups.length - solved,
    platforms: new Set(writeups.map((writeup) => writeup.platform)).size,
  }
}