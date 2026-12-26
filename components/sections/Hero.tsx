import type { CSSProperties } from 'react'
import { Github, Linkedin, Mail, GraduationCap, ArrowRight, MapPin, Award, Microscope } from 'lucide-react'
import { PERSONAL_INFO, BASE_PATH, HIGHLIGHTS } from '@/lib/data'

const SOCIALS = [
  { href: PERSONAL_INFO.github, Icon: Github, label: 'GitHub' },
  { href: PERSONAL_INFO.linkedin, Icon: Linkedin, label: 'LinkedIn' },
  { href: PERSONAL_INFO.googleScholar, Icon: GraduationCap, label: 'Google Scholar' },
  { href: `mailto:${PERSONAL_INFO.email}`, Icon: Mail, label: 'Email' },
]

// CSS-only entrance: content is visible even before (or without) JavaScript.
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` })

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-berry-soft opacity-70 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-[-15%] h-[420px] w-[420px] rounded-full bg-sage-soft opacity-70 blur-3xl" />

      <div className="wrap relative grid items-center gap-14 pb-16 pt-10 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:pb-24 md:pt-20">
        <div className="order-2 md:order-1">
          <div style={d(0)} className="mb-7 inline-flex animate-rise items-center gap-2.5 rounded-full border border-sage/30 bg-sage-soft/70 px-3.5 py-1.5 text-xs font-medium text-sage">
            <span className="h-2 w-2 rounded-full bg-sage" />
            Machine learning · Deep learning · Computer vision
          </div>

          <h1 style={d(0.08)} className="animate-rise font-display text-[3.1rem] font-normal leading-[1.02] tracking-tight text-ink sm:text-7xl lg:text-[5.25rem]">
            Hi, I&apos;m{' '}
            <span className="whitespace-nowrap">
              <span className="relative inline-block italic text-berry">
                Akanksha
                <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" preserveAspectRatio="none">
                  <path
                    d="M4 14 C 70 4, 150 4, 296 11"
                    pathLength={1}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="1"
                    className="animate-draw"
                  />
                </svg>
              </span>
              <span className="ml-2 inline-block origin-[70%_80%] animate-wave align-[0.12em] text-[0.62em]" role="img" aria-label="waving hand">
                👋
              </span>
            </span>
          </h1>

          <p style={d(0.16)} className="mt-8 max-w-xl animate-rise text-xl leading-relaxed text-ink">
            I build deep learning models for <em className="font-display text-berry">images and sensor data</em>. Most of my
            work so far has been with microscope images of living cells.
          </p>

          <p style={d(0.22)} className="mt-4 max-w-xl animate-rise leading-relaxed text-ink-soft">
            I&apos;m a Master&apos;s student in Biomedical Engineering at National Cheng Kung University, Taiwan, with a
            bachelor&apos;s in Data Analytics. In Prof. Ting-Yuan Tu&apos;s lab I work on segmentation, tracking and image
            classification in PyTorch, from annotating data to evaluating models.
          </p>

          <div style={d(0.3)} className="mt-9 flex animate-rise flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              See my work <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Say hello
            </a>
          </div>

          <div style={d(0.38)} className="mt-9 flex animate-rise flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-1.5 text-sm text-ink-faint">
              <MapPin size={14} /> {PERSONAL_INFO.location}
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <div className="-ml-2.5 flex gap-1 sm:ml-0">
              {SOCIALS.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  title={label}
                  aria-label={label}
                  className="rounded-full p-2.5 text-ink-soft transition-all hover:-translate-y-0.5 hover:bg-white hover:text-berry"
                >
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Portrait */}
        <div style={d(0.1)} className="relative order-1 mx-auto w-full max-w-[300px] animate-pop sm:max-w-[340px] md:order-2 md:max-w-[400px]">
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-[2rem] rounded-t-full border-2 border-berry/25" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-full bg-paper-2 shadow-lift">
            <img
              src={`${BASE_PATH}/photo.jpg`}
              alt="Portrait of Kumari Akanksha"
              width={1086}
              height={1086}
              className="h-full w-full object-cover object-[50%_30%]"
              fetchPriority="high"
            />
          </div>

          <div style={d(0.9)} className="absolute -left-6 bottom-14 animate-rise sm:-left-12">
            <div className="flex animate-drift items-center gap-3 rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-soft backdrop-blur">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-berry-soft text-berry"><Award size={17} /></span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-ink">IEEE CBMS 2026</p>
                <p className="text-xs text-ink-faint">First-author paper</p>
              </div>
            </div>
          </div>

          <div style={d(1.05)} className="absolute -right-5 top-[36%] animate-rise sm:-right-10">
            <div className="flex animate-drift items-center gap-3 rounded-2xl border border-line bg-white/90 px-4 py-3 shadow-soft backdrop-blur [animation-delay:-3.5s]">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-sage-soft text-sage"><Microscope size={17} /></span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-ink">M.S. Biomed. Eng.</p>
                <p className="text-xs text-ink-faint">NCKU · GPA 4.25</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* At a glance */}
      <div className="wrap relative pb-6">
        <dl style={d(0.5)} className="grid animate-rise grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {HIGHLIGHTS.map((h) => (
            <div key={h.label} className="bg-paper px-5 py-6 md:px-7">
              <dt className="sr-only">{h.label}</dt>
              <dd>
                <span className="font-display text-4xl text-ink">{h.value}</span>
                <span className="mt-1 block text-sm font-medium text-ink">{h.label}</span>
                <span className="block text-xs text-ink-faint">{h.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
