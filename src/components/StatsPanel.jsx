export default function StatsPanel({ writeups }) {
  const solved = writeups.filter((writeup) => writeup.status === 'Solved').length
  const inProgress = writeups.length - solved
  const platforms = new Set(writeups.map((writeup) => writeup.platform)).size

  const summary = ` stats
total        ${writeups.length}
solved       ${solved}
in progress  ${inProgress}
platforms    ${platforms}`

  return (
    <div className="stats" role="group" aria-label="Ringkasan writeup">
      <div className="stats-bar">
        <i></i>
        <i></i>
        <i></i>
        <span>stats</span>
      </div>
      <pre>
        <span className="tok-prompt">$</span>
        {summary}
      </pre>
    </div>
  )
}