export const PLATFORMS = ['HTB', 'FlagYard', 'TryHackMe', 'Other']
export const DIFFICULTIES = ['Very Easy', 'Easy', 'Medium', 'Hard', 'Insane']
export const STATUSES = ['Solved', 'In Progress']

export const initialWriteups = [
  {
    id: 'w-1',
    title: 'BoardLight',
    platform: 'HTB',
    difficulty: 'Easy',
    date: '2026-11-18',
    status: 'Solved',
    notes: 'Linux enumeration, a CMS takeover, and a root path through the monitoring stack.',
  },
  {
    id: 'w-2',
    title: 'Papercut',
    platform: 'HTB',
    difficulty: 'Easy',
    date: '2026-11-25',
    status: 'Solved',
    notes: 'Web exploit chain, a user pivot, and SSH key reuse.',
  },
  {
    id: 'w-3',
    title: 'Web Recon 101',
    platform: 'FlagYard',
    difficulty: 'Medium',
    date: '2026-12-01',
    status: 'In Progress',
    notes: 'Directory fuzzing, header analysis, and a stubborn login form.',
  },
  {
    id: 'w-4',
    title: 'Sau',
    platform: 'HTB',
    difficulty: 'Easy',
    date: '2026-12-03',
    status: 'Solved',
    notes: 'SSRF into an internal request basket, then a systemd path to root.',
  },
]