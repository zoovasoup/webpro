export default function EmptyState({ hasData, onReset }) {
  return (
    <div className="empty-state" role="status">
      <h3>{hasData ? 'Tidak ada writeup yang cocok' : 'Belum ada data writeup'}</h3>
      <p>
        {hasData
          ? 'Coba longgarkan filter atau reset untuk melihat semua writeup.'
          : 'Tambahkan writeup pertama lewat form di samping. Entri akan tersimpan di state aplikasi.'}
      </p>
      {hasData && (
        <button type="button" className="btn-outline" onClick={onReset}>
          Reset filter
        </button>
      )}
    </div>
  )
}