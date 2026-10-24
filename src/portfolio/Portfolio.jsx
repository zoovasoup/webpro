export default function Portfolio() {
  return (
    <>
      <header>
        <h1>Portfolio</h1>
        <p>Selected projects and experiments.</p>
      </header>

      <section>
        <h2>Projects</h2>

        {Array.from({ length: 3 }, (_, index) => (
          <article key={index}>
            <img src="/project-placeholder.svg" alt="Project preview placeholder" />
            <div>
              <h3>Lorem Project</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <p>Tech: Lorem, Ipsum, Dolor</p>
              <a href="#">Repo</a>
            </div>
          </article>
        ))}
      </section>

      <section>
        <h2>CTF Writeups Archive</h2>

        {Array.from({ length: 4 }, (_, index) => (
          <article key={index}>
            <h3>Lorem Ipsum</h3>
            <p>Dolor - sit amet - Medium - 22 Jul 2026</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <a href="writeups.html">Read</a>
          </article>
        ))}
      </section>
    </>
  )
}
