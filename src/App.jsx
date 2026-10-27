import { useMemo, useState } from 'react'
import AppHeader from './components/AppHeader'
import FilterBar from './components/FilterBar'
import StatsPanel from './components/StatsPanel'
import WriteupForm from './components/WriteupForm'
import WriteupList from './components/WriteupList'
import { initialWriteups } from './data/writeups'

export default function App() {
  const [writeups, setWriteups] = useState(initialWriteups)
  const [filters, setFilters] = useState({ platform: 'all', difficulty: 'all' })

  const platforms = useMemo(
    () => [...new Set(writeups.map((writeup) => writeup.platform))].sort(),
    [writeups],
  )

  const filteredWriteups = useMemo(
    () =>
      writeups.filter((writeup) => {
        const platformMatch =
          filters.platform === 'all' || writeup.platform === filters.platform
        const difficultyMatch =
          filters.difficulty === 'all' || writeup.difficulty === filters.difficulty
        return platformMatch && difficultyMatch
      }),
    [writeups, filters],
  )

  function addWriteup(data) {
    setWriteups((current) => [
      { ...data, id: crypto.randomUUID() },
      ...current,
    ])
    setFilters({ platform: 'all', difficulty: 'all' })
  }

  function deleteWriteup(id) {
    setWriteups((current) => current.filter((writeup) => writeup.id !== id))
  }

  function changeFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }))
  }

  function resetFilters() {
    setFilters({ platform: 'all', difficulty: 'all' })
  }

  function focusForm() {
    document.getElementById('writeup-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
    document.getElementById('writeup-title')?.focus({ preventScroll: true })
  }

  return (
    <>
      <nav>
        <a className="brand" href="/">
          zoovasoup
        </a>
        <div className="nav-links">
          <a className="active" href="/tracker.html" aria-current="page">
            Writeups
          </a>
        </div>
        <a className="nav-cta" href="https://github.com/zoovasoup">
          GitHub
        </a>
      </nav>

      <main className="sheet">
        <AppHeader total={writeups.length} onAddClick={focusForm}>
          <StatsPanel writeups={writeups} />
        </AppHeader>

        <div className="workspace">
          <aside className="tools">
            <WriteupForm onAdd={addWriteup} />
          </aside>

          <section className="entries" aria-labelledby="entries-title">
            <FilterBar
              platforms={platforms}
              filters={filters}
              resultCount={filteredWriteups.length}
              total={writeups.length}
              onChange={changeFilter}
              onReset={resetFilters}
            />

            <div className="entries-head">
              <h2 id="entries-title" className="bracket">
                Semua writeup
              </h2>
              <span className="entries-count" aria-live="polite">
                {filteredWriteups.length} / {writeups.length}
              </span>
            </div>

            <WriteupList
              writeups={filteredWriteups}
              total={writeups.length}
              onDelete={deleteWriteup}
              onReset={resetFilters}
            />
          </section>
        </div>
      </main>

      <footer>
        <span>&copy; 2026 zoovasoup</span>
        <span>React + Vite</span>
      </footer>
    </>
  )
}