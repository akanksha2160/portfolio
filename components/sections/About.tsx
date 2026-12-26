import { CURRENTLY, EDUCATION, INTERESTS, LANGUAGES } from '@/lib/data'
import { Reveal, SectionHeading } from '@/components/layout/Reveal'

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeading eyebrow="01 · About" title={<>A data scientist who fell for <em className="text-berry">biology</em>.</>} />

        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              I started out in data analytics in Delhi, curious about what patterns hide in numbers. A research fellowship in
              Taiwan had me predicting semiconductor measurements from fabrication data, and a second internship introduced me to{' '}
              <span className="text-ink">deep learning on microscope images</span>. I later joined the same lab for my Master&apos;s.
            </p>
            <p>
              My current projects cover tracking cancer cells as they invade, checking whether stem-cell cultures are developing
              well, and predicting how they will turn out from early images. A lot of the work is in the data: labelling frames,
              splitting batches so nothing leaks into the test set, and using Grad-CAM to{' '}
              <span className="text-ink">check what a model is actually looking at</span>. In one project that check showed the
              model was relying on the background, so I redid the preprocessing.
            </p>
            <p>
              I also like getting models to run outside a notebook. For a side project I built a badminton stroke classifier that
              runs on-device with TensorFlow Lite and streams sensor data to a phone app. I enjoy problems where I have to understand the data before choosing a model.
            </p>

            <div className="pt-4">
              <p className="eyebrow mb-3 !text-ink-faint">Outside the lab</p>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((i) => (
                  <span key={i} className="chip">{i}</span>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-faint">Speaks {LANGUAGES.join(' · ')}</p>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1} className="card bg-ink !border-ink text-paper">
              <p className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9BC59D] animate-pulse-dot" /> Right now
              </p>
              <ul className="space-y-4">
                {CURRENTLY.map((c) => (
                  <li key={c.label} className="flex gap-3">
                    <span className="w-24 shrink-0 font-display italic text-[#E8B4B8]">{c.label}</span>
                    <span className="text-sm leading-relaxed text-paper/85">{c.text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="eyebrow mb-4 !text-ink-faint">Education</p>
              <ol className="relative space-y-6 border-l border-line pl-6">
                {EDUCATION.map((e) => (
                  <li key={e.school} className="relative">
                    <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-berry" />
                    <p className="font-semibold text-ink">{e.degree}</p>
                    <p className="text-sm text-ink-soft">{e.school}</p>
                    <p className="mt-1 text-xs text-ink-faint">
                      {e.startDate} – {e.endDate} · <span className="font-medium text-sage">GPA {e.gpa}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
