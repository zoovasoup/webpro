export default function AppHeader({ total, onAddClick, children }) {
  return (
    <header className="page-head">
      <img
        className="avatar"
        src="/avatar.webp"
        alt="Avatar zoovasoup"
        width="72"
        height="72"
      />
      <div className="page-head-copy">
        <h1>CTF Writeups</h1>
        <p>Track rooms, platforms, and what I learned along the way.</p>
        <div className="page-head-actions">
          {onAddClick && <button type="button" className="btn-primary" onClick={onAddClick}>
            Tambah writeup
          </button>}
          <a href="/">Portfolio home</a>
          <span className="page-head-count">{total} writeup tercatat</span>
        </div>
      </div>
      {children}
    </header>
  )
}