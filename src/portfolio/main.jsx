import { createRoot } from 'react-dom/client'
import Home from './Home'
import Profile from './Profile'
import Portfolio from './Portfolio'
import Archive from './Archive'
import './site.css'

const pages = [
  ['/', 'Home', Home],
  ['writeups.html', 'Writeups', Archive],
  ['portfolio.html', 'Portfolio', Portfolio],
  ['profile.html', 'Profile', Profile],
]
const filename = location.pathname.split('/').pop().replace(/\.html$/, '')
const [current, , Page] = pages.find(([href]) => href === filename + '.html') ?? pages[0]

createRoot(document.getElementById('root')).render(
  <>
    <nav aria-label="Main navigation">
      <a className="brand" href="/">zoovasoup</a>
      <div className="nav-links">
        {pages.map(([href, label]) => (
          <a key={href} href={href} aria-current={href === current ? 'page' : undefined}>{label}</a>
        ))}
      </div>
      <a className="nav-cta" href="https://github.com/zoovasoup">GitHub</a>
    </nav>
    <main><Page /></main>
    <footer><p>&copy; 2026 zoovasoup · <a href="/tracker.html">Writeup tracker</a></p></footer>
  </>,
)
