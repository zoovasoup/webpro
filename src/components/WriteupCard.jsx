function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function statusClass(status) {
  return status === 'Solved' ? 'status-solved' : 'status-progress'
}

export default function WriteupCard({ writeup, onDelete, onEdit }) {
  return (
    <article className="writeup-card">
      <div className="writeup-card-top">
        <div>
          <h3>{writeup.title}</h3>
          <p className="writeup-meta">
            <span>{writeup.platform}</span>
            <span>{writeup.difficulty}</span>
            <time dateTime={writeup.date}>{formatDate(writeup.date)}</time>
          </p>
        </div>

        <div className="writeup-actions">
          <span className={`status ${statusClass(writeup.status)}`}>
            {writeup.status}
          </span>
          {onEdit && <button type="button" className="delete-button" onClick={() => onEdit(writeup)} aria-label={`Ubah ${writeup.title}`}>Ubah</button>}
          {onDelete && <button
            type="button"
            className="delete-button"
            onClick={() => onDelete(writeup.id)}
            aria-label={`Hapus ${writeup.title}`}
          >
            Hapus
          </button>}
        </div>
      </div>

      {writeup.notes && <p className="writeup-notes">{writeup.notes}</p>}
    </article>
  )
}