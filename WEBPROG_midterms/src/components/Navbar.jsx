import { useState } from 'react'

const links = ['Profile', 'About', 'Projects', 'Contact']

export default function Navbar({ dark, toggleTheme }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-10 border-b bg-(--paper)"
      onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
      <div className="wrap flex h-18 items-center gap-4">
        <a className="accent mr-auto text-3xl font-black" href="#profile"
          aria-label="Leinard Luces home" onClick={() => setOpen(false)}>光源</a>
        <button className="label md:hidden" aria-controls="links"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="links" className={`label absolute inset-x-0 top-full border-b bg-(--paper) p-6 md:static md:mr-6 md:flex md:border-0 md:p-0 gap-8 ${open ? 'grid' : 'hidden'}`}>
          {links.map(label => <a key={label} href={'#' + label.toLowerCase()}
            onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <button onClick={toggleTheme} aria-label={dark ? 'Use light mode' : 'Use dark mode'}
          className="grid size-11 place-items-center rounded-full border">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {dark ? <><circle cx="12" cy="12" r="5"/><path d="M12 0v4m0 16v4M0 12h4m16 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></>
              : <path d="M21 14A10 10 0 0 1 10 3a9 9 0 0 0 11 11Z"/>}
          </svg>
        </button>
      </div>
    </header>
  )
}
