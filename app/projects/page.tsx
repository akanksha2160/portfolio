import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Projects } from '@/components/sections/Projects'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Projects · Kumari Akanksha',
  description: 'Research and side projects in deep learning for microscopy, biomedical imaging and time-series ML.',
}

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className="wrap pt-10">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-berry">
            <ArrowLeft size={16} /> Back home
          </Link>
        </div>
        <Projects />
      </main>
      <Footer />
    </>
  )
}
