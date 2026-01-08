import './App.css'

import singoLogo from './assets/Singo_logo.svg'
import fingerLangLogo from './assets/Logo_Finerlang.svg'
import watchOutLogo from './assets/Logo_WatchOut.svg'
import harmonyLogo from './assets/Logo_Ranmoni.svg'

const projects = [
  {
    id: 'singo',
    title: 'Singo',
    description:
      "Singo is an iOS-based mobile application that helps users sing more comfortably. This app detects the user's vocal range and then uses it to adjust all the songs in its database to be more suitable to the user. After the user finishes singing the song, they can see their pitch accuracy score and the mistakes they make with the timestamps. Additionally, users can go to the leaderboard to see the top weekly score along with other users. Singo supports its users to improve their singing skills, gain confidence, and enjoy singing as a fun activity. The result is a working mobile app ready for users to come improve their singing.",
    icon: singoLogo,
    href: 'https://www.figma.com/design/9myZTVOPlIYEV6OE9SbFLU/Singo_wireframe?node-id=0-1&t=0zn9ebS9Qz7dGioO-1',
  },
  {
    id: 'fingerlang',
    title: 'FingerLang',
    description:
      'Fingerlang Sign language learning application has a variety of categorized vocabulary, with gestures to make it easy to understand, Users collect trophies as they pass each lesson.',
    icon: fingerLangLogo,
    href: 'https://www.figma.com/design/lr6PFlMxO9AHUn4qSsvblI/FingerLang?node-id=0-1&t=zzWIxIWqQYBx1kCQ-1',
  },
  {
    id: 'watchout',
    title: 'WatchOut',
    description:
      'Watch Out! is a user-friendly mobile app that helps users stay informed and safe during emergencies and traffic incidents. It enables quick reporting of accidents, traffic jams, and emergencies with photos and severity details, fostering community collaboration through active incident reporting.', 
    icon: watchOutLogo,
    href: 'https://www.figma.com/design/8lhZuZgKUkO2t2SXWUg7zw/Wireframe?node-id=1-32&t=zNCSJYhdmrEnbetv-1',
  },
  {
    id: 'harmony',
    title: 'Harmony',
    description:
      ' A comprehensive reservation web application for booking tables at restaurants and entertainment venues, with features that allow users to order food through the reservation system. It also includes a transaction system for handling payments after the reservation is completed. ',
    icon: harmonyLogo,
    href: 'https://www.figma.com/design/J6on8UnKSMfaw9Clpn46sH/Design?node-id=718-13978&t=ucBR59AN7t1fDtZX-1',
  },
]

function ProjectCard({ title, description, icon, href }) {
  return (
    <a
      className="card"
      href={href}
      aria-label={title}
      target="_blank"
      rel="noreferrer"
    >
      <div className="card__iconWrap" aria-hidden="true">
        <img className="card__icon" src={icon} alt="" />
      </div>

      <div className="card__content">
        <div className="card__title">{title}</div>
        <div className="card__desc">{description}</div>
      </div>

      <div className="card__arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M7 17L17 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 7H17V14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </a>
  )
}

function App() {
  return (
    <div className="page">
      <div className="page__bg" aria-hidden="true" />

      <main className="wrap">
        <h1 className="title">Figma Design</h1>

        <section className="list" aria-label="Projects">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              title={p.title}
              description={p.description}
              icon={p.icon}
              href={p.href}
            />
          ))}
        </section>

        <footer className="contact" aria-label="Contact links">
          <a
            className="contact__link"
            href="https://www.instagram.com/tt.s_txwxn.a/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-5 4a6 6 0 1 1 0 12a6 6 0 0 1 0-12Zm0 2a4 4 0 1 0 0 8a4 4 0 0 0 0-8Zm6.25-.75a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0Z"
              />
            </svg>
          </a>

          <a
            className="contact__link"
            href="https://www.facebook.com/tawan.chamchoi"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            title="Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M13.5 22v-8h2.7l.5-3H13.5V9.2c0-.9.3-1.6 1.7-1.6h1.9V5c-.3 0-1.5-.1-2.9-.1c-2.9 0-4.8 1.7-4.8 5v1.1H7v3h2.4v8h4.1Z"
              />
            </svg>
          </a>

          <a
            className="contact__link"
            href="https://www.linkedin.com/in/pathompong-chamchoy-82a5a3223/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M6.5 6.8A2.3 2.3 0 1 1 6.5 2.2a2.3 2.3 0 0 1 0 4.6ZM4.6 21.8h3.8V8.5H4.6v13.3Zm6.1-13.3h3.6v1.8h.1c.5-1 1.8-2.1 3.6-2.1c3.9 0 4.6 2.5 4.6 5.8v7.8h-3.8v-6.9c0-1.6 0-3.7-2.3-3.7c-2.3 0-2.6 1.7-2.6 3.6v7h-3.8V8.5Z"
              />
            </svg>
          </a>

          <a
            className="contact__link"
            href="https://github.com/APOM-Tawan"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2c-.5-1.2-1.1-1.5-1.1-1.5c-.9-.6.1-.6.1-.6c1 .1 1.6 1 1.6 1c.9 1.6 2.4 1.1 3 .8c.1-.7.4-1.1.7-1.4c-2.3-.3-4.7-1.1-4.7-5.1c0-1.1.4-2 1-2.7c-.1-.3-.4-1.3.1-2.7c0 0 .9-.3 2.8 1a9.4 9.4 0 0 1 5.2 0c1.9-1.3 2.8-1 2.8-1c.5 1.4.2 2.4.1 2.7c.6.7 1 1.6 1 2.7c0 4-2.4 4.8-4.7 5.1c.4.3.7 1 .7 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"
              />
            </svg>
          </a>
        </footer>
      </main>
    </div>
  )
}

export default App
