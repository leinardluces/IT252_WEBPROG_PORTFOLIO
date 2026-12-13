import { useEffect, useState } from 'react'

const links = ['profile', 'projects', 'contact']

export default function Navbar({ dark, toggleTheme }) {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  const active = links.includes(hash.slice(1)) ? hash.slice(1) : 'profile'

  return (
    <header className="site-header">
      <a href="#profile" className="logo" aria-label="Leinard Luces home">光源</a>
      <nav className="nav display uppercase" aria-label="Main">
        {links.map(id => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'page' : undefined}>{id}</a>
        ))}
        <button type="button" className="theme-toggle" aria-label="Toggle dark mode" aria-pressed={dark} onClick={toggleTheme}>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </svg>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M8.5 1.5a4.8 4.8 0 1 0 2 8 4 4 0 0 1-2-8z" fill="none" stroke="currentColor" strokeWidth="1.3"/></svg>
        </button>
      </nav>
    </header>
  )
}
