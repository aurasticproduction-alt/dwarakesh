import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://dwarakesh.aurasticproductions.com'),
  title: {
    default: 'Dwarakesh | Multi-Disciplinary Artist & Founder of Aurastic Productions',
    template: '%s | Dwarakesh'
  },
  description: 'Dwarakesh is a Multi-Disciplinary Artist, Artistic Director, Event Organiser, DJ Dwara, Dancer, AI & ML enthusiast, Editor, Designer, and Photographer based in Chennai. Founder of Aurastic Productions.',
  keywords: ['Dwarakesh', 'Aurastic Productions', 'Multi-Disciplinary Artist', 'Artistic Director', 'DJ Dwara', 'Event Organiser', 'Chennai Artist', 'Photographer', 'AI', 'Designer'],
  authors: [{ name: 'Dwarakesh' }],
  creator: 'Dwarakesh',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://dwarakesh.aurasticproductions.com',
    title: 'Dwarakesh | Multi-Disciplinary Artist',
    description: 'Explore the portfolio of Dwarakesh: Artistic Director, DJ, Designer, and Founder of Aurastic Productions.',
    siteName: 'Dwarakesh Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dwarakesh | Multi-Disciplinary Artist',
    description: 'Explore the portfolio of Dwarakesh: Artistic Director, DJ, Designer, and Founder of Aurastic Productions.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://dwarakesh.aurasticproductions.com',
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Outfit:wght@300;400;500;600&family=Rubik:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
