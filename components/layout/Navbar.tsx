'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { content } from '@/lib/content'

const c = content.it.nav

const links = [
  { label: c.products, href: '/prodotti' },
  { label: c.story, href: '/storia' },
  { label: c.ingredients, href: '/ingredienti' },
  { label: c.trade, href: '/trade' },
  { label: c.contact, href: '/contatto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Stagger animation for mobile menu items
  useEffect(() => {
    if (!menuOpen) return
    const items = menuRef.current?.querySelectorAll<HTMLElement>('.menu-item')
    items?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })
    return () => {
      items?.forEach((el) => {
        el.style.transitionDelay = '0ms'
        el.style.opacity = '0'
        el.style.transform = 'translateY(20px)'
      })
    }
  }, [menuOpen])

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[200] transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(11, 37, 69, 0.97)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,169,110,0.15)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 40px rgba(7,24,48,0.4)' : 'none',
        }}
      >
        <nav className="max-w-[1440px] mx-auto flex items-center justify-between px-6 md:px-12 h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none cursor-pointer"
            aria-label="Maison8Puro — home"
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '1.1rem',
                fontWeight: 400,
                letterSpacing: '0.18em',
                color: '#FAF6F0',
              }}
            >
              MAISON
            </span>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.65rem',
                fontWeight: 300,
                letterSpacing: '0.4em',
                color: '#C9A96E',
                marginTop: '-2px',
              }}
            >
              8 · PURO
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8 list-none">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="relative group cursor-pointer"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.68rem',
                    fontWeight: 400,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(250,246,240,0.65)',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FAF6F0' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(250,246,240,0.65)' }}
                >
                  {l.label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 group-hover:w-full transition-all duration-300"
                    style={{ height: '1px', background: '#C9A96E' }}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.65rem',
                fontWeight: 400,
                letterSpacing: '0.15em',
                color: 'rgba(201,169,110,0.7)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.3s',
              }}
            >
              IT / EN
            </button>
            <Link href="/trade" className="btn-primary" style={{ padding: '0.65rem 1.5rem', fontSize: '0.65rem' }}>
              Area Trade
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden cursor-pointer p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={menuOpen}
            style={{ color: '#FAF6F0', background: 'none', border: 'none' }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-[190] flex flex-col justify-center px-8 lg:hidden"
        style={{
          background: 'linear-gradient(135deg, #071830 0%, #0B2545 100%)',
          pointerEvents: menuOpen ? 'all' : 'none',
          opacity: menuOpen ? 1 : 0,
          transition: 'opacity 0.4s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
        aria-hidden={!menuOpen}
      >
        <ul className="space-y-2 list-none">
          {links.map((l, i) => (
            <li key={l.href} className="overflow-hidden">
              <Link
                href={l.href}
                className="menu-item block cursor-pointer"
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(2rem, 8vw, 3rem)',
                  fontWeight: 300,
                  color: '#FAF6F0',
                  textDecoration: 'none',
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: 'opacity 0.5s ease, transform 0.5s ease, color 0.3s ease',
                  display: 'block',
                  paddingTop: '0.4rem',
                  paddingBottom: '0.4rem',
                  borderBottom: '1px solid rgba(201,169,110,0.08)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#C9A96E' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#FAF6F0' }}
              >
                <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: '#C9A96E', display: 'block', marginBottom: '0.15rem' }}>0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link href="/trade" className="btn-primary" onClick={() => setMenuOpen(false)}>
            Area Trade
          </Link>
        </div>
      </div>
    </>
  )
}
