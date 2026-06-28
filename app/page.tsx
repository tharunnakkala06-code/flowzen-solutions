import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import BusinessChallenges from '@/components/sections/BusinessChallenges'
import BusinessSystem from '@/components/sections/BusinessSystem'
import BusinessImpact from '@/components/sections/BusinessImpact'
import Process from '@/components/sections/Process'
import Industries from '@/components/sections/Industries'
import FinalCTA from '@/components/sections/FinalCTA'

export const metadata: Metadata = {
  title: 'FLOWZEN SOLUTIONS – Operational Systems for High-Performing Real Estate Businesses',
  description: 'FLOWZEN SOLUTIONS designs intelligent business systems that help real estate businesses improve customer communication, streamline operations, reduce manual work, and build scalable workflows.',
}

export default function Home() {
  return (
    <>
      <Hero />
      <BusinessChallenges />
      <BusinessSystem />
      <BusinessImpact />
      <Process />
      <Industries />
      <FinalCTA />
    </>
  )
}
