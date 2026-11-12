import { useState } from 'react'
import { DIFFICULTIES, PLATFORMS, STATUSES } from '../data/writeups'

const today = () => new Date().toISOString().slice(0, 10)

const emptyForm = () => ({
  title: '',
  platform: PLATFORMS[0],
  difficulty: 'Easy',
  date: today(),
  status: 'Solved',
  notes: '',
})

export default function WriteupForm({ entry, onSave, onCancel }) {
  const [form, setForm] = useState(() => entry ? Object.fromEntries(Object.keys(emptyForm()).map(key => [key, entry[key]])) : emptyForm())

  function update(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const title = form.title.trim()
    if (!title) return

    const saved = await onSave({
      ...form,
      title,
      notes: form.notes.trim(),
    })
    if (saved && !entry) setForm(emptyForm())
  }

  const canSubmit = form.title.trim().length > 0

  return (
    <form id="writeup-form" className="form-card" onSubmit={handleSubmit}>
      <h2 className="bracket">{entry ? 'Ubah writeup' : 'Tambah writeup'}</h2>

      <label className="field">
        <span>Judul</span>
        <input
          id="writeup-title"
          type="text"
          value={form.title}
          onChange={update('title')}
          placeholder="Contoh: BoardLight"
          autoComplete="off"
          required
        />
      </label>

      <div className="field-row">
        <label className="field">
          <span>Platform</span>
          <select id="writeup-platform" value={form.platform} onChange={update('platform')}>
            {PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Kesulitan</span>
          <select id="writeup-difficulty" value={form.difficulty} onChange={update('difficulty')}>
            {DIFFICULTIES.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>Tanggal</span>
          <input id="writeup-date" type="date" value={form.date} onChange={update('date')} required />
        </label>

        <label className="field">
          <span>Status</span>
          <select id="writeup-status" value={form.status} onChange={update('status')}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span>Catatan</span>
        <textarea
          id="writeup-notes"
          rows="3"
          value={form.notes}
          onChange={update('notes')}
          placeholder="Apa yang dipelajari dari room ini?"
        />
      </label>

      <button type="submit" className="btn-primary btn-block" disabled={!canSubmit}>
        {entry ? 'Simpan perubahan' : 'Tambah'}
      </button>
      {entry && <button type="button" onClick={onCancel}>Batal</button>}
    </form>
  )
}