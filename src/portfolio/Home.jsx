import Clock from './Clock'

export default function Home() {
  return (
    <>
      <header>
        <img src="/avatar.webp" alt="Avatar" />
        <div>
          <h1>zoovasoup</h1>
          <p className="hero-statement">Security researcher. <code>CTF writeups</code>, <code>projects</code>, and notes.</p>
          <p className="hero-meta"><a href="https://x.com/placeholder">@placeholder</a></p>
          <p className="hero-meta">Location &bull; <Clock /></p>
          <div className="hero-actions"><a className="btn-primary" href="writeups.html">View writeups</a><a className="btn-quiet" href="portfolio.html">Projects</a></div>
        </div>
        <div className="terminal" aria-hidden="true">
          <div className="terminal-bar"><i></i><i></i><i></i><span>whoami</span></div>
          <pre><code><span className="tok-prompt">$</span> whoami{'\n'}<span className="tok-out">zoovasoup</span>{'\n'}<span className="tok-prompt">$</span> cat focus.txt{'\n'}<span className="tok-out">security research</span>{'\n'}<span className="tok-prompt">$</span> ls links/{'\n'}<span className="tok-str">github</span>  <span className="tok-str">instagram</span>{'\n'}<span className="tok-prompt">$</span> <span className="cursor"></span></code></pre>
        </div>
      </header>

      <section>
        <h2>Bio</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
      </section>

      <section>
        <h2>Connect</h2>
        <div className="link-row">
          <a href="https://github.com/zoovasoup">GitHub</a>
          <a href="https://instagram.com/zoovasoup">Instagram</a>
        </div>
      </section>

      <section>
        <h2>Skills</h2>
        <div>
          <div>
            <span>Lorem</span> <span>Ipsum</span> <span>Dolor</span> <span>Sit</span> <span>Amet</span>
            <span>Consectetur</span> <span>Adipiscing</span> <span>Elit</span> <span>Sed</span>
            <span>Eiusmod</span> <span>Tempor</span> <span>Incididunt</span> <span>Labore</span>
            <span>Dolore</span> <span>Magna</span> <span>Aliqua</span>
          </div>
        </div>
      </section>

      <section>
        <h2>CTF</h2>
        {Array.from({ length: 4 }, (_, index) => (
          <article key={index}>
            <h3>Lorem Ipsum 2025</h3>
            <p>Lorem ipsum</p>
            <p>Dolor sit amet &bull; Dec 1-3, 2025</p>
            <ul>
              <li>Lorem ipsum dolor sit amet</li>
              <li>Consectetur adipiscing elit</li>
            </ul>
          </article>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        {Array.from({ length: 2 }, (_, index) => (
          <article key={index}>
            <h3>Lorem Ipsum University</h3>
            <p>Bachelor's Degree in Lorem Ipsum</p>
            <p>In progress &bull; 2023 - 2027</p>
          </article>
        ))}
      </section>

      <section>
        <h2>Projects</h2>
        {Array.from({ length: 3 }, (_, index) => (
          <article key={index}>
            <h3>Lorem Project</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <p>Tech: Lorem, Ipsum, Dolor</p>
            <a href="#">Repo</a>
          </article>
        ))}
        <p><a href="portfolio.html">More Projects &rarr;</a></p>
      </section>

      <section>
        <h2>Writeups</h2>
        {Array.from({ length: 4 }, (_, index) => (
          <article key={index}>
            <h3>Lorem Ipsum</h3>
            <p>Dolor &bull; sit amet &bull; Medium &bull; 22 Jul 2026</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </article>
        ))}
        <p><a href="writeups.html">View all writeups &rarr;</a></p>
      </section>
    </>
  )
}
