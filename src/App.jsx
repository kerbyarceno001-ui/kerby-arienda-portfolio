import { useEffect, useState } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()
const sectionIds = ['home', 'about', 'services', 'skills', 'work', 'content', 'contact']

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    let animationFrame = 0

    const updateScrollState = () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame)
      }

      animationFrame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight
        const progress =
          scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0
        const activeLine = window.innerHeight * 0.35
        const visibleSections = sectionIds.filter((id) => {
          const section = document.getElementById(id)
          return section && section.getBoundingClientRect().top <= activeLine
        })
        const currentSection = visibleSections[visibleSections.length - 1]

        setScrollProgress(Math.min(100, Math.max(0, progress)))
        setActiveSection(currentSection || 'home')
        const scrolled = window.scrollY > 20
        setIsScrolled((current) => current === scrolled ? current : scrolled)

        animationFrame = 0
      })
    }

    const handleResize = () => {
      updateScrollState()
      if (window.innerWidth > 640) {
        setMenuOpen(false)
      }
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', handleResize)
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame)
      }
    }
  }, [])

  useEffect(() => {
    const revealTargets = document.querySelectorAll('[data-reveal], [data-reveal-card]')

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((target) => target.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    revealTargets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])
  return (
    <>
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page reading progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(scrollProgress)}
      >
        <span style={{ width: `${scrollProgress}%` }} />
      </div>
      <header className={`header${isScrolled ? ' is-scrolled' : ''}`}>
        <nav className="nav wrap" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Kerby Arienda home">
            KA<span>.</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
          <div
            className={`nav-links${menuOpen ? ' is-open' : ''}`}
            id="site-navigation"
          >
            {[
              ['about', 'About'],
              ['services', 'Services'],
              ['skills', 'Skills'],
              ['work', 'Projects'],
              ['content', 'Content'],
              ['contact', 'Contact'],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="status-dot" /> Full-Stack Web Developer</div>
            <h1 className="hero-name">
              <span className="hero-title-line hero-title-line-one">Kerby</span>
              <span className="hero-title-line hero-title-line-two hero-title-accent">Arienda.</span>
            </h1>
            <p className="intro hero-intro">
              I build responsive web experiences, bringing together thoughtful
              frontend design, backend functionality, and data.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View my work <span aria-hidden="true">↗</span></a>
              <button
                className="button button-secondary"
                type="button"
                disabled
                aria-describedby="resume-placeholder"
              >
                Download resume
              </button>
            </div>
            <p className="placeholder-note" id="resume-placeholder">Resume download coming soon.</p>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-card-float">
              <div className="art-card">
                <span className="art-monogram">K<span>A</span><i>.</i></span>
                <div className="art-photo-frame">
                  <img
                    className="art-photo"
                    src="/portrait-cutout.png"
                    alt="Kerby Arienda wearing his graduation cap"
                  />
                </div>
              </div>
            </div>
            <span className="art-sparkle sparkle-two">✦</span>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="wrap about-grid" data-reveal>
            <div className="about-intro">
              <div className="eyebrow">A little about me</div>
              <h2>Full-stack development with people in mind.</h2>
            </div>
            <div className="about-content">
              <p>
                I’m Kerby Arienda, a Full-Stack Web Developer focused on
                creating clear, responsive websites that are easy to use.
              </p>
              <p>
                My toolkit spans React and Vite for interfaces, Node.js/Express
                and PHP/Laravel for server-side development, and MySQL,
                PostgreSQL, and MongoDB for data. I value accessibility,
                maintainable code, and thoughtful user experiences.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <div className="heading-copy">
                <div className="eyebrow">What I do</div>
                <h2>Services</h2>
                <p className="section-note heading-note">From responsive interfaces to server-side features and data.</p>
              </div>
            </div>
            <div className="services-grid">
              <article className="service-card" data-reveal-card>
                <h3>Frontend development</h3>
                <p>Build clear, interactive interfaces with HTML, CSS, JavaScript, and React. Use semantic HTML to organize page content, CSS to style responsive layouts, and JavaScript to handle user interactions. Create reusable React components to keep interface features consistent and make the code easier to update across desktop, tablet, and mobile screens.</p>
              </article>
              <article className="service-card" data-reveal-card>
                <h3>Backend development</h3>
                <p>Develop server-side features and APIs with Node.js/Express or PHP/Laravel for web applications. Validate incoming requests, run application logic, and send appropriate responses. Connect server routes to frontend interfaces and databases so data can move clearly between each part. Organize code with clear error handling to make maintenance and testing easier.</p>
              </article>
              <article className="service-card" data-reveal-card>
                <h3>Database integration</h3>
                <p>Connect applications to MySQL, PostgreSQL, or MongoDB to store, organize, and retrieve data. Design tables or documents around the information an app needs, then query records for features such as accounts, content, or settings. Use appropriate relationships and indexes to keep data accurate and make common lookups efficient over time.</p>
              </article>
              <article className="service-card" data-reveal-card>
                <h3>Responsive, accessible UI</h3>
                <p>Design readable, keyboard-friendly interfaces that work smoothly across phones, tablets, and computers. Use flexible layouts, clear text, and visible focus states to support different screen sizes and keyboard navigation. Organize content with accessible elements so visitors can understand and use the site with a range of devices and interaction methods.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <div className="heading-copy">
                <div className="eyebrow">My toolkit</div>
                <h2>Skills</h2>
              </div>
              <p className="section-note">A toolkit spanning frontend, backend, data, and development tools.</p>
            </div>
            <div className="skills-grid">
              <div className="skill-card" data-reveal-card>
                <h3>Frontend</h3>
                <ul className="skill-details" aria-label="Frontend skills">
                  <li><strong>HTML</strong><p>Structures web pages with headings, links, forms, and semantic elements.</p></li>
                  <li><strong>CSS</strong><p>Styles pages and controls their layout, appearance, and responsiveness.</p></li>
                  <li><strong>JavaScript</strong><p>Adds interactivity and dynamic behavior to websites.</p></li>
                  <li><strong>React</strong><p>Builds user interfaces from reusable components.</p></li>
                  <li><strong>Vite</strong><p>Runs the local development server and bundles frontend apps for release.</p></li>
                </ul>
              </div>
              <div className="skill-card" data-reveal-card>
                <h3>Backend</h3>
                <ul className="skill-details" aria-label="Backend skills">
                  <li><strong>Node.js</strong><p>Runs JavaScript on servers for APIs and application logic.</p></li>
                  <li><strong>Express</strong><p>Handles routes and middleware for Node.js web apps and APIs.</p></li>
                  <li><strong>PHP</strong><p>Creates server-side features, dynamic pages, and APIs.</p></li>
                  <li><strong>Laravel</strong><p>Provides PHP tools for routing, database access, and web application features.</p></li>
                </ul>
              </div>
              <div className="skill-card" data-reveal-card>
                <h3>Databases</h3>
                <ul className="skill-details" aria-label="Database skills">
                  <li><strong>MySQL</strong><p>Stores and queries structured relational data using SQL.</p></li>
                  <li><strong>PostgreSQL</strong><p>Stores relational data and supports advanced SQL queries.</p></li>
                  <li><strong>MongoDB</strong><p>Stores application data as flexible, document-based records.</p></li>
                </ul>
              </div>
              <div className="skill-card" data-reveal-card>
                <h3>Tools</h3>
                <ul className="skill-details" aria-label="Development tools">
                  <li><strong>Git</strong><p>Tracks code changes and helps manage branches and project history.</p></li>
                  <li><strong>GitHub</strong><p>Hosts Git repositories and supports collaboration and code review.</p></li>
                  <li><strong>VS Code</strong><p>Provides an editor for writing, running, and debugging code.</p></li>
                </ul>
              </div>
              <div className="skill-card" data-reveal-card>
                <h3>Other languages</h3>
                <ul className="skill-details" aria-label="Other programming languages">
                  <li><strong>Python</strong><p>Used for scripting, automation, data work, and backend development.</p></li>
                  <li><strong>Java</strong><p>Used to build cross-platform applications and backend services.</p></li>
                  <li><strong>C#</strong><p>Used for .NET applications, APIs, desktop software, and games.</p></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <div className="heading-copy">
                <div className="eyebrow">Selected work</div>
                <h2>Projects</h2>
                <p className="section-note heading-note">A personal project showcasing my web development toolkit and approach.</p>
              </div>
            </div>

            <article className="project-card" data-reveal>
              <div className="project-preview">
                <div className="screenshot-placeholder" role="img" aria-label="Screenshot placeholder for Kerby Arienda Portfolio">
                  <span className="screenshot-placeholder-mark" aria-hidden="true">KA.</span>
                  <strong>Portfolio preview</strong>
                  <span>Screenshot coming soon</span>
                </div>
              </div>
              <div className="project-details">
                <p className="project-type">Personal Project</p>
                <h3>Kerby Arienda Portfolio</h3>
                <p>
                  A responsive portfolio created to introduce me, highlight my
                  skills, and provide a clear starting point for getting in touch.
                </p>
                <div className="project-meta">
                  <div>
                    <strong>Built with</strong>
                    <p>React, JavaScript, CSS, Vite</p>
                  </div>
                  <div>
                    <strong>My role</strong>
                    <p>UI design and frontend development</p>
                  </div>
                </div>
                <div className="project-actions">
                  <button
                    className="button button-secondary"
                    type="button"
                    disabled
                    aria-describedby="code-placeholder"
                  >
                    View Code
                  </button>
                </div>
                <p className="placeholder-note" id="code-placeholder">Project code link coming soon.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="content">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <div className="heading-copy">
                <div className="eyebrow">Writing and updates</div>
                <h2>Content</h2>
                <p className="section-note heading-note">Notes and lessons from my web development journey.</p>
              </div>
            </div>
            <div className="content-grid">
              <article className="content-card" data-reveal-card>
                <span className="content-card-label">Frontend</span>
                <h3>Responsive design</h3>
                <p>Flexible layouts and media queries help websites adapt to phones, tablets, and desktops.</p>
              </article>
              <article className="content-card" data-reveal-card>
                <span className="content-card-label">React</span>
                <h3>Reusable components</h3>
                <p>Components organize an interface into reusable pieces, helping keep the design consistent.</p>
              </article>
              <article className="content-card" data-reveal-card>
                <span className="content-card-label">Full-stack</span>
                <h3>How web apps work</h3>
                <p>The frontend displays the interface, the backend handles requests, and the database stores app data.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="wrap contact-box" data-reveal>
            <div className="eyebrow">Get in touch</div>
            <h2>Contact</h2>
            <p>
              Have a project, collaboration, or opportunity in mind? I’d be
              glad to hear from you. Reach me by email or on GitHub below.
            </p>
            <div className="contact-links" aria-label="Contact details">
              <a className="contact-item" data-reveal-card href="mailto:Kerbyarceno001@gmail.com">
                <span>Email</span>
                <strong>Kerbyarceno001@gmail.com</strong>
              </a>
              <a
                className="contact-item"
                data-reveal-card
                href="https://github.com/Kerbyarceno001-ui"
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                <strong>Kerbyarceno001-ui</strong>
              </a>
              <div className="contact-item" data-reveal-card>
                <span>LinkedIn</span>
                <strong>LinkedIn profile coming soon</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <a className="brand footer-brand" href="#home">KA<span>.</span></a>
        <p>Designed and built with care.</p>
        <span>© {currentYear} Kerby Arienda</span>
      </footer>
    </>
  )
}

export default App
