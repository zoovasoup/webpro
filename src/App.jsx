import { useEffect, useMemo, useState } from 'react'
import AppHeader from './components/AppHeader'
import FilterBar from './components/FilterBar'
import StatsPanel from './components/StatsPanel'
import WriteupForm from './components/WriteupForm'
import AdminLogin from './components/AdminLogin'
import WriteupList from './components/WriteupList'
import useDebouncedValue from './hooks/useDebouncedValue'
import { filterWriteups } from './lib/writeups'

const PAGE_SIZE = 6
async function request(path = '', method = 'GET', data, token) {
  const response = await fetch('/api/writeups' + path, {
    method,
    headers: { ...(token && { Authorization: `Bearer ${token}` }), ...(data && { 'Content-Type': 'application/json' }) },
    body: data && JSON.stringify(data),
  })
  if (!response.ok) {
    const problem = await response.json().catch(() => null)
    throw Object.assign(new Error([problem?.message || 'API tidak tersedia.'].flat().join(' ')), { status: response.status })
  }
  return response.json()
}

export default function App() {
  const [writeups, setWriteups] = useState([])
  const [token, setToken] = useState('')
  function logout() { setToken(''); setEditing(null) }
  const [editing, setEditing] = useState(null)
  const [pending, setPending] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setError('')
    request().then(entries => {
      if (active) { setWriteups(entries); setLoaded(true) }
    }).catch(() => { if (active) setError('Gagal memuat writeup. Periksa koneksi API.') })
    return () => { active = false }
  }, [attempt])
  const [filters, setFilters] = useState({ platform: 'all', difficulty: 'all', query: '' })
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const debouncedQuery = useDebouncedValue(filters.query)

  const platforms = useMemo(
    () => [...new Set(writeups.map((writeup) => writeup.platform))].sort(),
    [writeups],
  )

  const filteredWriteups = useMemo(
    () => filterWriteups(writeups, { ...filters, query: debouncedQuery }),
    [writeups, filters, debouncedQuery],
  )
  const visibleWriteups = filteredWriteups.slice(0, visibleCount)

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [filters.platform, filters.difficulty, debouncedQuery])

  async function mutate(action) {
    setPending(true)
    setError('')
    try { await action(); return true }
    catch (err) { if (err.status === 401) logout(); setError(err.message); return false }
    finally { setPending(false) }
  }

  function saveWriteup(data) {
    return mutate(async () => {
      const saved = editing ? await request('/' + editing.id, 'PATCH', data, token) : await request('', 'POST', data, token)
      setWriteups(current => editing ? current.map(item => item.id === saved.id ? saved : item) : [saved, ...current])
      setEditing(null)
      resetFilters()
    })
  }

  function deleteWriteup(id) {
    return mutate(async () => {
      await request('/' + id, 'DELETE', undefined, token)
      setWriteups(current => current.filter(item => item.id !== id))
      if (editing?.id === id) setEditing(null)
    })
  }

  function openForm(entry) {
    if (pending || !loaded) return
    setEditing(entry)
    setError('')
    requestAnimationFrame(focusForm)
  }

  function changeFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }))
  }

  function resetFilters() {
    setFilters({ platform: 'all', difficulty: 'all', query: '' })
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
        <AppHeader total={writeups.length} onAddClick={token ? () => openForm(null) : null}>
          <StatsPanel writeups={writeups} />
        </AppHeader>

        {error && <p role="alert">{error} {!loaded && <button onClick={() => setAttempt(n => n + 1)}>Coba lagi</button>}</p>}
        {!loaded && !error && <p role="status">Memuat writeup…</p>}
        {loaded && <div className="workspace" inert={pending}>
          <aside className="tools">
            {token ? <><button type="button" className="delete-button" onClick={logout}>Keluar admin</button>
            <WriteupForm key={editing?.id ?? 'new'} entry={editing} onSave={saveWriteup} onCancel={() => openForm(null)} /></> : <AdminLogin onLogin={value => { setToken(value); setError('') }} />}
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
              writeups={visibleWriteups}
              total={writeups.length}
              onDelete={token ? deleteWriteup : null}
              onEdit={token ? openForm : null}
              onReset={resetFilters}
            />
            {visibleWriteups.length < filteredWriteups.length && (
              <button
                type="button"
                className="load-more"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                Muat {Math.min(PAGE_SIZE, filteredWriteups.length - visibleWriteups.length)} writeup lagi
              </button>
            )}
          </section>
        </div>}
      </main>

      <footer>
        <span>&copy; 2026 zoovasoup</span>
        <span>React + Vite</span>
      </footer>
    </>
  )
}