import { PERSONAL_INFO } from '@/lib/data'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-ink-faint md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {PERSONAL_INFO.name} · {PERSONAL_INFO.location}</p>
        <p className="font-mono text-xs">Built with Next.js · thanks for stopping by</p>
      </div>
    </footer>
  )
}
