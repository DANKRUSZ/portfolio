import Link from 'next/link'
import Hero from './components/Hero'
import WhyDifferent from './components/WhyDifferent'
import DKCopyShowcase from './components/DKcopyShowcase'
import WhatIWrite from './components/WhatIWrite'
import RecentWork from './components/RecentWork'
import ContactSection from './components/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <WhyDifferent />
      <DKCopyShowcase />
      <WhatIWrite />
      <RecentWork />
      <ContactSection />
    </>
  )
}