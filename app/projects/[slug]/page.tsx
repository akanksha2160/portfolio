import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { BASE_PATH, PROJECTS } from '@/lib/data'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = PROJECTS.find((p) => p.slug === params.slug)
  if (!project) return {}
  return { title: `${project.title} · Kumari Akanksha`, description: project.shortDescription }
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

const TRACKING_SLUG = 'cancer-spheroid-invasion-tracking'

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const idx = PROJECTS.findIndex((p) => p.slug === params.slug)
  if (idx === -1) notFound()
  const project = PROJECTS[idx]
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  const sections = [
    { label: 'The question', body: project.overview },
    { label: 'How I approached it', body: project.methodology },
    { label: 'Data', body: project.dataset },
    { label: 'What came out of it', body: project.results },
  ]

  return (
    <>
      <Navbar />
      <main>
        <header className="wrap pt-10 pb-14">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-berry">
            <ArrowLeft size={16} /> All projects
          </Link>

          <div className="mt-10 max-w-4xl">
            <span className="rounded-full bg-berry-soft px-3 py-1 text-xs font-medium text-berry">{project.status}</span>
            <h1 className="mt-6 font-display text-4xl font-normal leading-[1.05] tracking-tight text-ink md:text-6xl">{project.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-ink-soft">
              <span className="font-display italic text-berry">In short: </span>
              {project.plain}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {Object.entries(project.keyMetrics).map(([k, v]) => (
              <div key={k} className="bg-paper px-6 py-6">
                <dt className="text-xs text-ink-faint">{k}</dt>
                <dd className="mt-2 font-display text-3xl text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          {project.slug === TRACKING_SLUG && (
            <figure className="mt-10 overflow-hidden rounded-2xl border border-line bg-[#07111f] shadow-soft">
              <img
                src={`${BASE_PATH}/images/live-cell-segmentation-tracking.png`}
                alt="Illustrative visualisation of microscopy, cell segmentation contours, and cell identity tracks"
                className="block h-auto w-full"
                width={1920}
                height={1024}
                loading="lazy"
              />
              <figcaption className="px-4 py-3 text-xs text-slate-300">
                Illustrative visualisation made for this portfolio. It is not experimental data or model output.
              </figcaption>
            </figure>
          )}
        </header>

        <section className="border-t border-line bg-paper-2/60 py-16 md:py-20">
          <div className="wrap max-w-4xl space-y-12">
            {sections.map((s, i) => (
              <div key={s.label} className="grid gap-3 md:grid-cols-[200px_1fr] md:gap-10">
                <h2 className="font-display text-xl text-ink">
                  <span className="mr-2 font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, '0')}</span>
                  {s.label}
                </h2>
                <p className="text-lg leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}

            {project.slug === TRACKING_SLUG && (
              <div className="card !p-7">
                <p className="eyebrow mb-2">Open-source starter</p>
                <h2 className="font-display text-2xl text-ink">Train and run a 2D baseline</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  A compact PyTorch U-Net learns cell foreground and identity embeddings; watershed and gated assignment then
                  produce instance masks and tracks. It is a separate baseline package and does not reproduce the 3D results
                  above. Bring your own properly split, annotated sequences.
                </p>
                <pre className="mt-5 overflow-x-auto rounded-xl bg-ink p-4 font-mono text-sm leading-6 text-paper/90">
                  <code>{'pip install -r requirements.txt\npython train.py --train data/train --val data/val --output runs/baseline\npython predict.py --input data/sequence.npz --checkpoint runs/baseline/best.pt --output runs/prediction.npz'}</code>
                </pre>
                <a
                  href="https://github.com/akanksha2160/portfolio/tree/main/research/live-cell-tracking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  View the code <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </div>
        </section>

        <section className="wrap py-16">
          <div className="flex flex-col gap-6 rounded-2xl border border-line p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow mb-2">Next project</p>
              <Link href={`/projects/${next.slug}`} className="group inline-flex items-center gap-2 font-display text-2xl text-ink hover:text-berry">
                {next.title}
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <Link href="/#contact" className="btn-ghost shrink-0">
              Want to chat about this?
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
