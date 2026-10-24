export default function Profile() {
  return (
    <>
      <header>
        <img src="/avatar.webp" alt="Avatar" />
        <div>
          <h1>zoovasoup</h1>
          <p className="hero-statement">Security researcher. <code>CTF writeups</code>, <code>projects</code>, and notes.</p>
          <div className="hero-actions"><a className="btn-primary" href="writeups.html">View writeups</a><a className="btn-quiet" href="portfolio.html">Projects</a></div>
        </div>
        <div className="terminal" aria-hidden="true">
          <div className="terminal-bar"><i></i><i></i><i></i><span>whoami</span></div>
          <pre><code><span className="tok-prompt">$</span> whoami{'\n'}<span className="tok-out">zoovasoup</span>{'\n'}<span className="tok-prompt">$</span> cat focus.txt{'\n'}<span className="tok-out">security research</span>{'\n'}<span className="tok-prompt">$</span> ls links/{'\n'}<span className="tok-str">github</span>  <span className="tok-str">instagram</span>{'\n'}<span className="tok-prompt">$</span> <span className="cursor"></span></code></pre>
        </div>
      </header>

      <section>
        <h2>About</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      </section>

      <section>
        <h2>Skills</h2>

        <h3>Languages</h3>
        <p>Lorem - Ipsum - Dolor - Sit - Amet - Consectetur - Adipiscing - Elit</p>

        <h3>Tools & Platforms</h3>
        <p>Sed - Eiusmod - Tempor - Incididunt - Ut - Labore - Et - Dolore</p>

        <h3>Systems</h3>
        <p>Magna - Aliqua - Enim</p>

        <h3>Specializations</h3>
        <p>Veniam - Nostrud - Exercitation - Ullamco - Laboris - Nisi - Aliquip</p>
      </section>

      <section>
        <h2>Education</h2>

        {Array.from({ length: 2 }, (_, index) => (
          <article key={index}>
            <h3>Lorem Ipsum University</h3>
            <p>Bachelor's Degree in Lorem Ipsum</p>
            <p>In progress - 2023 - 2027</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
          </article>
        ))}
      </section>

      <section>
        <h2>CTF Achievements</h2>

        {Array.from({ length: 4 }, (_, index) => (
          <article key={index}>
            <h3>Lorem Ipsum 2025</h3>
            <p>Conference attendee - Dolor sit amet - Dec 1-3, 2025</p>
            <ul>
              <li>Lorem ipsum dolor sit amet</li>
              <li>Consectetur adipiscing elit</li>
            </ul>
          </article>
        ))}
      </section>

      <section>
        <h2>Let's Connect</h2>
        <p>Feel free to reach out through any of these platforms.</p>
        <ul>
          <li><a href="https://x.com/placeholder">X / Twitter</a></li>
          <li><a href="https://github.com/zoovasoup">GitHub</a></li>
          <li><a href="https://instagram.com/zoovasoup">Instagram</a></li>
        </ul>
      </section>
    </>
  )
}
