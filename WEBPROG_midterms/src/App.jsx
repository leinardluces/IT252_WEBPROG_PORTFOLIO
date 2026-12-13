import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { Hero, About, Contact } from './components/Profile'
import Projects from './components/Projects'

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark' }
    catch { return false }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') }
    catch { /* Private browsing can disable storage. */ }
  }, [dark])

  return (
    <>
      <Navbar dark={dark} toggleTheme={() => setDark(value => !value)} />
      <main className="wrap">
        <Hero />
        <About />
        <Projects />
      </main>
      <Contact />
    </>
  )
}
