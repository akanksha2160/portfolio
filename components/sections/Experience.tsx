import { EXPERIENCE } from '@/lib/data'
import { Reveal, SectionHeading } from '@/components/layout/Reveal'

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHeading eyebrow="03 · Experience" title="Where I've done research" />

        <ol className="space-y-14">
          {EXPERIENCE.map((job, i) => (
            <li key={job.title} className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-12">
              <Reveal className="md:sticky md:top-28 md:self-start">
                <p className="font-mono text-xs text-ink-faint">
                  {job.startDate} — {job.endDate}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-ink">{job.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{job.organization}</p>
                <p className="mt-1 text-sm text-ink-faint">Advisor: {job.advisor}</p>
                {job.endDate === 'Present' && (
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-2.5 py-1 text-xs font-medium text-sage">
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" /> Current
                  </span>
                )}
              </Reveal>

              <div className={`space-y-4 ${i < EXPERIENCE.length - 1 ? 'border-b border-line pb-14' : ''}`}>
                {job.bullets.map((b, j) => (
                  <Reveal key={b.title} delay={j * 0.05} className="card">
                    <h4 className="font-semibold text-ink">{b.title}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{b.description}</p>
                    {b.metrics.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {b.metrics.map((m) => (
                          <span key={m} className="rounded-full bg-berry-soft px-3 py-1 font-mono text-[11px] text-berry-deep">
                            {m}
                          </span>
                        ))}
                      </div>
                    )}
                  </Reveal>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
