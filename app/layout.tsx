import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'FLOWZEN SOLUTIONS – Operational Systems for Real Estate Businesses',
  description: 'FLOWZEN SOLUTIONS designs intelligent business systems that help real estate businesses improve customer communication, streamline operations, reduce manual work, and build scalable workflows.',
  keywords: [
    'business systems',
    'real estate operations',
    'workflow automation',
    'CRM integration',
    'business consulting',
    'operational efficiency',
    'real estate technology',
    'FLOWZEN SOLUTIONS',
  ],
  authors: [{ name: 'Tharun N', url: 'https://www.linkedin.com/in/tharunnakkala06' }],
  openGraph: {
    title: 'FLOWZEN SOLUTIONS – Operational Systems for Real Estate Businesses',
    description: 'Intelligent business systems for high-performing real estate businesses. Improve operations, streamline workflows, and build scalable systems.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FLOWZEN SOLUTIONS – Business Systems for Real Estate',
    description: 'Intelligent business systems for high-performing real estate businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:ital,opsz,wght@0,14..32,300;0,14..32,400;0,14..32,500;0,14..32,600;0,14..32,700;1,14..32,400&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050A13" />
      </head>
      <body className="antialiased" style={{ background: '#050A13', color: '#F8FAFC' }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
