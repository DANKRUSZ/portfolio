'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-zinc-200 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-serif font-light text-zinc-900 hover:text-accent transition-colors">
            DK
          </Link>
          <div className="flex items-center gap-8">
            <Link
              href="/portfolio"
              className={`text-sm font-medium transition-colors ${
                pathname === '/portfolio'
                  ? 'text-accent'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Portfolio
            </Link>
            <Link
              href="/blog"
              className={`text-sm font-medium transition-colors ${
                pathname === '/blog'
                  ? 'text-accent'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Blog
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors ${
                pathname === '/about'
                  ? 'text-accent'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="px-6 py-2 border border-zinc-900 text-zinc-900 text-sm font-medium hover:bg-zinc-900 hover:text-white transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}