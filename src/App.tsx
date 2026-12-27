import { SunIcon, MoonIcon, ArrowUpRightIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import MagneticButton from './MagneticButton'
import { useState } from 'react'
import Studio from './Studio'
import './app.css'

const sections = ['CV', 'Projekty', 'Kontakt']

export default function App() {
  const [page, setPage] = useState('')
  const [night, setNight] = useState(() =>
    (localStorage.getItem('theme') ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark'
  )
  return (
    <main className={night ? "night" : "day"}>
      <nav aria-label="Nawigacja główna">
        {sections.map(item => (
          <button key={item} aria-pressed={page === item}
            onClick={() => setPage(page === item ? '' : item)}>{item}</button>
        ))}
        <MagneticButton className="theme" aria-label="Tryb nocny" aria-pressed={night}
          onClick={() => {
            localStorage.setItem('theme', night ? 'light' : 'dark')
            setNight(!night)
          }}>{night ? <MoonIcon /> : <SunIcon />}</MagneticButton>
      </nav>
      <article>
        {page ? <>
          <h1>{page}</h1>
          <p>Ta sekcja jest w przygotowaniu.</p>
          <MagneticButton onClick={() => setPage('')}><ArrowLeftIcon /> Wróć do strony głównej</MagneticButton>
        </> : <>
          <h1>Cześć, jestem<br /><em>Krzysiek.</em></h1>
          <p>Tworzę strony internetowe. Tutaj opowiadam o sobie, swoich projektach i tym, czego uczę się po drodze.</p>
          <MagneticButton className="more" onClick={() => setPage('Projekty')}>Zobacz projekty <ArrowUpRightIcon /></MagneticButton>
        </>}
      </article>
      <aside>
        <Studio />
        <footer>
          <div className="avatar" aria-hidden="true">K.</div>
          <div><h2>O mnie</h2><p>Jestem Krzysiek. Tworzę strony w React i TypeScript, a po godzinach interesuję się piłką nożną.</p></div>

        </footer>
      </aside>
    </main>
  )
}




