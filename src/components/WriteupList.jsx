import EmptyState from './EmptyState'
import WriteupCard from './WriteupCard'

export default function WriteupList({
  writeups,
  total,
  onDelete,
  onEdit,
  onReset,
}) {
  if (writeups.length === 0) {
    return <EmptyState hasData={total > 0} onReset={onReset} />
  }

  return (
    <div className="writeup-list">
      {writeups.map((writeup) => (
        <WriteupCard key={writeup.id} writeup={writeup} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  )
}