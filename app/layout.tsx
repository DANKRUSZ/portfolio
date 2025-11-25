import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DK | Copywriter Who Codes',
  description: 'Freelance copywriter with full-stack development skills. I write copy that converts—faster than most copywriters because I automate the grunt work.',
  keywords: ['copywriter', 'freelance copywriter', 'SaaS copywriting', 'technical copywriter', 'landing page copywriter', 'email copywriter'],
  authors: [{ name: 'DK' }],
  openGraph: {
    title: 'DK | Copywriter Who Codes',
    description: 'Fast turnarounds. Technical understanding. Copy that converts.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}