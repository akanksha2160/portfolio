import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '@/lib/data'
import { Reveal, SectionHeading } from '@/components/layout/Reveal'

export function Projects() {
  return (
    <section id="projects" className="section bg-paper-2/60 border-y border-line">
      <div className="wrap">
        <SectionHeading
          eyebrow="02 · Selected work"
          title="Things I've built"
          intro="Each project starts with a plain-English version of the question. Click through for methods, data and results."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={i === 0 ? 0 : (i - 1) * 0.08}
              className={i === 0 ? 'md:col-span-2 lg:col-span-3' : i === PROJECTS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <Link
                href={`/projects/${p.slug}`}
                className={`card card-hover group flex h-full flex-col !p-7 ${i === 0 ? 'md:!p-10 md:grid md:grid-cols-[1.3fr_1fr] md:gap-10' : ''}`}
              >
                <div className="flex flex-col">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
                    <span className="rounded-full bg-berry-soft px-3 py-1 text-xs font-medium text-berry">{p.status}</span>
                  </div>
                  <h3 className={`font-display font-medium leading-tight text-ink ${i === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
                    {p.title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-ink-soft">{p.plain}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.technologies.slice(0, i === 0 ? 5 : 4).map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                  {i !== 0 && <div className="flex-1" />}
                </div>

                <div className="mt-7 flex flex-col justify-between md:mt-0">
                  <dl className="divide-y divide-line rounded-xl border border-line bg-paper/70">
                    {Object.entries(p.keyMetrics).map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-4 px-4 py-3">
                        <dt className="text-xs text-ink-faint">{k}</dt>
                        <dd className="text-right font-display text-lg text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-berry">
                    Read the story
                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
