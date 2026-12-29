import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../../data/profile'
import ThemeToggle from '../ui/ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Highlight the section being read
  useEffect(() => {
    const update = () => {
      if (window.location.hash === '#games') {
        setActive('games')
        return
      }
      let current = 'home'
      for (const link of navLinks) {
        const section = document.getElementById(link.id)
        if (section && section.getBoundingClientRect().top <= 120) current = link.id
      }
      setActive(current)
    }
    const afterRender = () => requestAnimationFrame(update)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', afterRender)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', afterRender)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  const links = navLinks.map((link) => (
    <li key={link.id}>
      <a
        href={`#${link.id}`}
        onClick={() => setOpen(false)}
        aria-current={active === link.id ? 'true' : undefined}
        className={`block py-3 hover:text-accent lg:py-2 ${
          active === link.id ? 'text-accent' : 'text-muted'
        }`}
      >
        {link.label}
      </a>
    </li>
  ))

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-display text-2xl font-bold">
          {profile.monogram}
        </a>

        <div className="flex items-center gap-4">
          <ul className="hidden gap-6 lg:flex">{links}</ul>
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="cursor-pointer p-3 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line px-6 py-3 lg:hidden">
          {links}
        </ul>
      )}
    </header>
  )
}
