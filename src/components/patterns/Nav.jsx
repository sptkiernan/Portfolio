import { useState, useEffect } from 'react'
import { cn } from '../../lib/utils'
import { Container } from '../layout/Container'

export function Nav({ name = 'Portfolio', links = [], className }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-smooth',
        scrolled
          ? 'bg-bg/90 backdrop-blur-md border-b border-border'
          : 'bg-transparent',
        className
      )}
    >
      <Container>
        <nav className="flex items-center justify-between h-16">
          <a
            href="/"
            className="font-display text-display-sm text-text hover:text-accent transition-colors duration-200"
          >
            {name}
          </a>
          <ul className="flex items-center gap-8">
            {links.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-sans text-label-lg text-text-muted hover:text-text transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  )
}
