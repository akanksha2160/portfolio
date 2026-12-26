import type { Metadata } from 'next'
import { Fraunces, Figtree, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  axes: ['SOFT', 'WONK', 'opsz'],
  style: ['normal', 'italic'],
})
const body = Figtree({ subsets: ['latin'], variable: '--font-body' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '500'] })

const SITE = 'https://akanksha2160.github.io/portfolio'
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Kumari Akanksha · Machine Learning & Deep Learning',
  description:
    "M.S. student in Biomedical Engineering at NCKU, Taiwan, with a data analytics background. I work on machine learning and deep learning for images and sensor data: segmentation, tracking, classification and on-device inference.",
  keywords: ['Kumari Akanksha', 'Machine learning', 'Deep learning', 'Computer vision', 'PyTorch', 'Biomedical image analysis', 'Cell tracking', 'NCKU'],
  authors: [{ name: 'Kumari Akanksha' }],
  icons: { icon: `${BASE}/photo.jpg` },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE,
    siteName: 'Kumari Akanksha',
    title: 'Kumari Akanksha · Machine Learning & Deep Learning',
    description: 'Machine learning and deep learning projects in computer vision, biomedical imaging and time-series data.',
    images: [{ url: `${SITE}/photo.jpg`, width: 1086, height: 1086, alt: 'Kumari Akanksha' }],
  },
  twitter: { card: 'summary' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="canonical" href={SITE} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Kumari Akanksha',
              url: SITE,
              image: `${SITE}/photo.jpg`,
              jobTitle: 'Graduate Research Assistant',
              affiliation: { '@type': 'Organization', name: 'National Cheng Kung University' },
              sameAs: ['https://github.com/akanksha2160', 'https://www.linkedin.com/in/kumari-akanksha2160'],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
