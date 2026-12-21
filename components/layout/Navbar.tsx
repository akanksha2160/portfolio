'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowDownToLine } from 'lucide-react'
import { BASE_PATH, CV_URL } from '@/lib/data'

const NAV = [
  { label: 'About', href: `${BASE_PATH}/#about` },
  { label: 'Work', href: `${BASE_PATH}/#projects` },
  { label: 'Experience', href: `${BASE_PATH}/#experience` },
  { label: 'Publications', href: `${BASE_PATH}/#publications` },
  { label: 'Contact', href: `${BASE_PATH}/#contact` },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav
        className={`mx-auto max-w-6xl rounded-full border transition-all duration-300 ${
          scrolled || open ? 'border-line bg-paper/85 shadow-soft backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
        aria-label="Main"
      >
        <div className="flex h-14 items-center justify-between pl-5 pr-2">
          <Link href="/" className="font-display text-lg font-medium text-ink">
            Kumari Akanksha<span className="text-berry">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="link-underline text-sm text-ink-soft hover:text-ink">
                {l.label}
              </a>
            ))}
          </div>

          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex btn-primary !py-2 !px-4">
            <ArrowDownToLine size={15} /> Resume
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2.5 text-ink"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden px-5 pb-5 space-y-1">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 font-display text-xl text-ink">
                {l.label}
              </a>
            ))}
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full justify-center">
              <ArrowDownToLine size={15} /> Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
