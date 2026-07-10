import { useState, useEffect } from 'react'
import './App.css'
import foto from './assets/thay-foto.jpg'


const skills = [
  'React','Next.js','TypeScript','JavaScript','HTML5','CSS3 / SASS',
  'Tailwind CSS','Git & GitHub','Figma','Vite'
]

const projects = [
  {
    num: '01', title: 'Finance Dashboard',
    desc: 'Finance dashboard built with Next.js and Tailwind CSS — expense tracking, revenue overview and key metrics.',
    tags: ['React','TypeScript','Recharts','Tailwind CSS'],
    preview: 'https://finance-dashboard-three-gray.vercel.app/dashboard',
    code: 'https://github.com/scthayr/finance-dashboard'
  },
  {
    num: '02', title: 'Boutique E-commerce',
    desc: 'Online store with shopping cart, category filters and fully customizable theme. Responsive design focused on UX.',
    tags: ['React','TS','Context'],
    demo: '#', code: '#'
  },
]

function App() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <>
      <nav>
        <div className="logo-avatar">
          <img src={foto} alt="Thaina" className="logo-img" />
          <span className="logo-pulse" />
        </div>
        <ul className="nav-links">
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-actions">
          <a className="nav-social" href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
            </svg>
          </a>
          <button className="theme-toggle" onClick={() => setDark(d => !d)} aria-label="Toggle theme">
            <svg className="toggle-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4"/>
                  <line x1="12" y1="2" x2="12" y2="4"/>
                  <line x1="12" y1="20" x2="12" y2="22"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="2" y1="12" x2="4" y2="12"/>
                  <line x1="20" y1="12" x2="22" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </>
              ) : (
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              )}
            </svg>
          </button>
        </div>
      </nav>

      <section className="hero">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            Available for work
          </div>
         <h1 data-text="Hi, I'm Thaina Front-End Dev">Hi, I'm<br /><em>Thaina</em><br />Front-End Dev</h1>
          <p className="hero-sub">
           I’m a Front-End Developer focused on creating modern, responsive and functional interfaces. I work with HTML, CSS, JavaScript, React, Next.js and Git/GitHub, and I’m always trying to learn more and improve my skills.
           I completed courses in Git & GitHub and Programming Logic Essentials in 2022, and JavaScript Introduction and .NET Introduction in 2023. I enjoy building clean and organized projects and turning ideas into simple and intuitive experiences.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn btn-outline" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="photo-col">
          <div className="photo-frame">
             <img className="photo-img" src={foto} alt="Profile photo" />
            <div className="photo-tag">
              <div className="pulse"></div> Open to work
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="skills">
        <div className="section-eyebrow">Technologies</div>
        <h2>My <em>stack</em></h2>
        <div className="skills-wrap">
          {skills.map(s => (
            <div className="skill" key={s}>
              <span className="skill-dot"></span>{s}
            </div>
          ))}
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="projects">
        <div className="section-eyebrow">Portfolio</div>
        <h2>Recent <em>projects</em></h2>
        <div className="proj-grid">
          {projects.map(p => (
            <div className="proj-card" key={p.num}>
              {p.preview && (
                <div className="proj-preview">
                  <iframe src={p.preview} title={p.title} scrolling="no" tabIndex="-1" />
                </div>
              )}
              {!p.preview && <div className="proj-preview proj-preview--empty"><span>{p.title[0]}</span></div>}
              <div className="proj-num">{p.num}</div>
              <div className="proj-title">{p.title}</div>
              <p className="proj-desc">{p.desc}</p>
              <div className="proj-foot">
                <div className="tags">
                  {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>
                <div className="proj-links">
                  {p.demo && <a className="proj-link" href={p.demo} target="_blank" rel="noreferrer">demo</a>}
                  {p.code && <a className="proj-link" href={p.code} target="_blank" rel="noreferrer">code</a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="contact">
        <div className="contact-wrap">
          <div className="section-eyebrow" style={{justifyContent:'center'}}>Contact</div>
          <h2>Let's <em>talk?</em></h2>
          <p>
            I'm looking for my first opportunity as a front-end developer.
            Feel free to reach out — I'd love to connect!
          </p>
          <div className="contact-grid">
            <a className="contact-btn" href="mailto:scthayprogrammer@outlook.com">✉️ scthayprogrammer@outlook.com</a>
            <a className="contact-btn" href="https://www.linkedin.com/in/thainacavalcantii/?skipRedirect=true">💼 LinkedIn</a>
            <a className="contact-btn" href="https://github.com/scthayr">🐙 GitHub</a>
          </div>
        </div>
      </section>
    

      <footer>made with <em>♥</em> by Thaina Cavalcanti · 2026</footer>
    </>
  
  )
}

export default App
