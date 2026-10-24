import { createRoot } from 'react-dom/client'
import Home from './Home'
import Profile from './Profile'
import Portfolio from './Portfolio'
import Archive from './Archive'
import './site.css'

const pages = [
  ['home.html', 'Home', Home],
  ['writeups.html', 'Writeups', Archive],
  ['portfolio.html', 'Portfolio', Portfolio],
  ['profile.html', 'Profile', Profile],
]
const current = location.pathname.split('/').pop().replace(/\.html$/, '') + '.html'
const [, , Page] = pages.find(([href]) => href === current)

createRoot(document.getElementById('root')).render(
  <>
    <nav aria-label="Main navigation">
      <a className="brand" href="home.html">zoovasoup</a>
      <div className="nav-links">
        {pages.map(([href, label]) => (
          <a key={href} href={href} aria-current={href === current ? 'page' : undefined}>{label}</a>
        ))}
      </div>
      <a className="nav-cta" href="https://github.com/zoovasoup">GitHub</a>
    </nav>
    <main><Page /></main>
    <footer><p>&copy; 2026 zoovasoup · <a href="/">Writeup tracker</a></p></footer>
  </>,
)
