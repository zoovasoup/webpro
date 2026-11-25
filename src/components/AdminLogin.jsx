import { useState } from 'react'

export default function AdminLogin({onLogin}) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const password = new FormData(event.currentTarget).get('password')
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!response.ok) throw new Error(response.status === 429 ? 'Terlalu banyak percobaan. Tunggu satu menit.' :
        response.status === 401 || response.status === 400 ? 'Kata sandi salah.' : 'API tidak tersedia.')
      const { accessToken } = await response.json()
      onLogin(accessToken)
    } catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }

  return <form className="form-card" onSubmit={submit}>
    <h2 className="bracket">Masuk admin</h2>
    <label className="field">Kata sandi
      <input name="password" type="password" autoComplete="current-password" required />
    </label>
    {error && <p role="alert">{error}</p>}
    <button type="submit" className="btn-primary" disabled={busy}>{busy ? 'Memeriksa…' : 'Masuk'}</button>
  </form>
}
