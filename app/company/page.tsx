import type { Metadata } from 'next'
import FAQ from '@/components/company/FAQ'
import ContactSection from '@/components/company/ContactSection'
import CompanyHero from '@/components/company/CompanyHero'

export const metadata: Metadata = {
  title: 'Company – FLOWZEN SOLUTIONS',
  description: 'FLOWZEN SOLUTIONS helps businesses improve operational efficiency through intelligent business systems. We design practical systems that improve how businesses operate.',
}

export default function CompanyPage() {
  return (
    <>
      <CompanyHero />
      <FAQ />
      <ContactSection />
    </>
  )
}
