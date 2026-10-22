import { DIFFICULTIES } from '../data/writeups'

export default function FilterBar({
  platforms,
  filters,
  resultCount,
  total,
  onChange,
  onReset,
}) {
  const active = filters.platform !== 'all' || filters.difficulty !== 'all'

  return (
    <div className="filter-card">
      <div className="filter-head">
        <h2 className="bracket">Filter</h2>
        {active && (
          <button type="button" className="link-button" onClick={onReset}>
            Reset
          </button>
        )}
      </div>

      <div className="field-row">
        <label className="field">
          <span>Platform</span>
          <select
            id="filter-platform"
            value={filters.platform}
            onChange={(event) => onChange('platform', event.target.value)}
          >
            <option value="all">Semua</option>
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Kesulitan</span>
          <select
            id="filter-difficulty"
            value={filters.difficulty}
            onChange={(event) => onChange('difficulty', event.target.value)}
          >
            <option value="all">Semua</option>
            {DIFFICULTIES.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="filter-count">
        {resultCount} dari {total} writeup
      </p>
    </div>
  )
}