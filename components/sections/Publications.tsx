import { ArrowUpRight } from 'lucide-react'
import { PERSONAL_INFO, PUBLICATIONS } from '@/lib/data'
import { Reveal, SectionHeading } from '@/components/layout/Reveal'

const STATUS: Record<string, string> = {
  Published: 'bg-sage-soft text-sage',
  Accepted: 'bg-sage-soft text-sage',
  Presented: 'bg-sage-soft text-sage',
  'Under review': 'bg-[#FBF0D9] text-[#8A5A12]',
}

function Authors({ text }: { text: string }) {
  const parts = text.split(PERSONAL_INFO.name)
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <strong className="font-semibold text-ink">{PERSONAL_INFO.name}</strong>}
        </span>
      ))}
    </>
  )
}

export function Publications() {
  return (
    <section id="publications" className="section bg-paper-2/60 border-y border-line">
      <div className="wrap">
        <SectionHeading eyebrow="04 · Publications" title="Papers & talks" />

        <ul className="divide-y divide-line border-y border-line">
          {PUBLICATIONS.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.05} className="grid gap-3 py-8 md:grid-cols-[110px_1fr] md:gap-10">
                <p className="font-display text-3xl text-ink-faint">{p.year}</p>
                <div>
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS[p.status] ?? 'chip'}`}>{p.status}</span>
                    <span className="chip !py-0.5">{p.role}</span>
                  </div>
                  <h3 className="font-display text-xl leading-snug text-ink md:text-2xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft">
                    <Authors text={p.authors} />
                  </p>
                  <p className="mt-1 text-sm italic text-ink-faint">
                    {p.venue} · {p.detail}
                  </p>
                  {'link' in p && p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-berry"
                    >
                      View in IEEE proceedings <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
