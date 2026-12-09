import { Trophy, Users } from 'lucide-react'
import { AWARDS, LEADERSHIP, SKILLS } from '@/lib/data'
import { Reveal, SectionHeading } from '@/components/layout/Reveal'

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading eyebrow="05 · Toolkit & recognition" title="What I work with" />

        <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {SKILLS.map((s, i) => (
            <Reveal key={s.category} delay={(i % 2) * 0.06} className="border-t border-line pt-5">
              <h3 className="mb-4 font-sans text-sm font-semibold text-ink">{s.category}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span key={item} className="chip !bg-white/70 transition-colors hover:!border-berry/40 hover:text-berry">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <Reveal className="card !p-8">
            <h3 className="mb-6 flex items-center gap-3 font-display text-2xl text-ink">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-berry-soft text-berry"><Trophy size={18} /></span>
              Awards &amp; fellowships
            </h3>
            <ul className="space-y-5">
              {AWARDS.map((a) => (
                <li key={a.title} className="flex justify-between gap-4">
                  <div>
                    <p className="font-semibold text-ink">{a.title}</p>
                    <p className="text-sm text-ink-soft">{a.organization} · {a.description}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-ink-faint">{a.year}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="card !p-8">
            <h3 className="mb-6 flex items-center gap-3 font-display text-2xl text-ink">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sage-soft text-sage"><Users size={18} /></span>
              Teaching &amp; community
            </h3>
            <ul className="space-y-6">
              {LEADERSHIP.map((l) => (
                <li key={l.role}>
                  <div className="flex justify-between gap-4">
                    <p className="font-semibold text-ink">{l.role}</p>
                    <span className="shrink-0 font-mono text-xs text-ink-faint">{l.period}</span>
                  </div>
                  <p className="text-sm text-ink-soft">{l.organization}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-faint">{l.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
