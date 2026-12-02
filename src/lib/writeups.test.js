import { describe, expect, it } from 'vitest'
import {
  filterWriteups,
  formatDate,
  statusClass,
  summarizeWriteups,
} from './writeups'

const entries = [
  {
    id: 1,
    title: 'BoardLight',
    platform: 'HTB',
    difficulty: 'Easy',
    date: '2026-11-18',
    status: 'Solved',
    notes: 'Linux enumeration and a CMS takeover.',
  },
  {
    id: 2,
    title: 'Papercut',
    platform: 'HTB',
    difficulty: 'Easy',
    date: '2026-11-25',
    status: 'Solved',
    notes: 'Web exploit chain and SSH key reuse.',
  },
  {
    id: 3,
    title: 'Web Recon 101',
    platform: 'FlagYard',
    difficulty: 'Medium',
    date: '2026-12-01',
    status: 'In Progress',
    notes: 'Directory fuzzing and header analysis.',
  },
]

describe('filterWriteups', () => {
  it('returns every writeup when each filter is "all"', () => {
    // Arrange
    const filters = { platform: 'all', difficulty: 'all' }

    // Act
    const result = filterWriteups(entries, filters)

    // Assert
    expect(result.map((entry) => entry.id)).toEqual([1, 2, 3])
  })

  it('keeps only the selected platform and difficulty, preserving order', () => {
    // Arrange
    const filters = { platform: 'HTB', difficulty: 'Easy' }

    // Act
    const result = filterWriteups(entries, filters)

    // Assert
    expect(result.map((entry) => entry.title)).toEqual(['BoardLight', 'Papercut'])
  })

  it('matches the query against title or notes without case sensitivity', () => {
    // Arrange
    const byTitle = { query: '  paper  ' }
    const byNotes = { query: 'DIRECTORY' }

    // Act
    const titleMatches = filterWriteups(entries, byTitle)
    const noteMatches = filterWriteups(entries, byNotes)

    // Assert
    expect(titleMatches.map((entry) => entry.id)).toEqual([2])
    expect(noteMatches.map((entry) => entry.id)).toEqual([3])
  })

  it('returns an empty list when nothing matches, including an empty source', () => {
    // Arrange
    const filters = { platform: 'TryHackMe' }

    // Act
    const noMatch = filterWriteups(entries, filters)
    const empty = filterWriteups([], filters)

    // Assert
    expect(noMatch).toEqual([])
    expect(empty).toEqual([])
  })
})

describe('summarizeWriteups', () => {
  it('counts solved, in progress, and distinct platforms', () => {
    // Arrange
    const writeups = entries

    // Act
    const summary = summarizeWriteups(writeups)

    // Assert
    expect(summary).toEqual({ total: 3, solved: 2, inProgress: 1, platforms: 2 })
  })

  it('returns zeros for an empty collection instead of NaN', () => {
    // Arrange
    const writeups = []

    // Act
    const summary = summarizeWriteups(writeups)

    // Assert
    expect(summary).toEqual({ total: 0, solved: 0, inProgress: 0, platforms: 0 })
  })

  it('treats any status other than "Solved" as in progress', () => {
    // Arrange
    const writeups = [{ ...entries[0], status: 'Blocked' }]

    // Act
    const summary = summarizeWriteups(writeups)

    // Assert
    expect(summary.solved).toBe(0)
    expect(summary.inProgress).toBe(1)
  })
})

describe('formatDate', () => {
  it('formats an ISO date in Indonesian short-month style', () => {
    // Arrange
    const value = '2026-11-18'

    // Act
    const result = formatDate(value)

    // Assert
    expect(result).toBe('18 Nov 2026')
  })

  it('keeps the calendar day for a leap day and for a month end', () => {
    // Arrange
    const leapDay = '2028-02-29'
    const monthEnd = '2026-12-31'

    // Act
    const leap = formatDate(leapDay)
    const end = formatDate(monthEnd)

    // Assert
    expect(leap).toBe('29 Feb 2028')
    expect(end).toBe('31 Des 2026')
  })

  it('renders a dash for malformed or impossible dates', () => {
    // Arrange
    const malformed = 'not-a-date'
    const impossible = '2026-02-30'

    // Act
    const first = formatDate(malformed)
    const second = formatDate(impossible)

    // Assert
    expect(first).toBe('—')
    expect(second).toBe('—')
  })
})

describe('statusClass', () => {
  it('maps a solved writeup to the solved badge class', () => {
    // Arrange
    const status = 'Solved'

    // Act
    const result = statusClass(status)

    // Assert
    expect(result).toBe('status-solved')
  })

  it('maps every other status to the in-progress badge class', () => {
    // Arrange
    const status = 'In Progress'

    // Act
    const result = statusClass(status)

    // Assert
    expect(result).toBe('status-progress')
  })

  it('falls back to in progress for an unexpected value', () => {
    // Arrange
    const status = undefined

    // Act
    const result = statusClass(status)

    // Assert
    expect(result).toBe('status-progress')
  })
})