import { summarizeWriteups } from '../lib/writeups'

export default function StatsPanel({ writeups }) {
  const { total, solved, inProgress, platforms } = summarizeWriteups(writeups)

  const summary = ` stats
total        ${total}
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