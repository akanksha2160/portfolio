'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, GraduationCap, Linkedin, FileText } from 'lucide-react'
import { CV_URL, PERSONAL_INFO } from '@/lib/data'
import { Reveal } from '@/components/layout/Reveal'

const LINKS = [
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: Linkedin },
  { label: 'GitHub', href: PERSONAL_INFO.github, Icon: Github },
  { label: 'Google Scholar', href: PERSONAL_INFO.googleScholar, Icon: GraduationCap },
  { label: 'Résumé (PDF)', href: CV_URL, Icon: FileText },
]

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-paper sm:px-12 md:px-16 md:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-berry/40 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-sage/30 blur-3xl" />

          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">06 · Contact</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[1.05] md:text-6xl">
              Let&apos;s talk about cells, code, or <em className="text-[#E8B4B8]">your next project</em>.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">
              Whether you&apos;re a PI with an open position, a fellow researcher, or just curious about the work, my inbox is
              open. I usually reply within a couple of days.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                {PERSONAL_INFO.email}
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                onClick={copy}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/25 px-5 py-3.5 text-sm font-medium text-paper transition-colors hover:border-paper/60"
                aria-live="polite"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy email'}
              </button>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-paper/15 pt-8">
              {LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-paper/75 transition-colors hover:text-paper"
                >
                  <Icon size={16} /> {label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
