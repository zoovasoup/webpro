import { useState } from 'react'

export default function Archive() {
  const [platform, setPlatform] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const visible = (platform === 'all' || platform === 'lorem') && (difficulty === 'all' || difficulty === 'medium')

  return (
    <>
      <header>
        <h1>Writeups</h1>
        <p>CTF writeups and notes.</p>
      </header>

      <section>
        <h2>Filter</h2>
        <label>Filter by platform:
          <select value={platform} onChange={event => setPlatform(event.target.value)}>
            <option value="all">All</option>
            <option value="htb">HTB</option>
            <option value="flagyard">FlagYard</option>
          </select>
        </label>
        <label>Filter by difficulty:
          <select value={difficulty} onChange={event => setDifficulty(event.target.value)}>
            <option value="all">All</option>
            <option value="very-easy">Very Easy</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
      </section>

      <section>
        <h2>All entries</h2>
        <p id="empty-state" hidden={visible}>No writeups match these filters.</p>
        {Array.from({ length: 4 }, (_, index) => (
          <article key={index} hidden={!visible}>
            <h3>Lorem Ipsum</h3>
            <p>Dolor - sit amet - Medium - 22 Jul 2026 - solved</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <a href="#">Read more</a>
          </article>
        ))}
      </section>
    </>
  )
}
