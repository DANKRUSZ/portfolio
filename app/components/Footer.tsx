import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="container-custom py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-serif font-light mb-4 text-zinc-900">DK</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Copywriter who codes. Direct-response copy delivered fast.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-zinc-900 text-sm">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/portfolio" className="text-zinc-600 hover:text-accent transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-zinc-600 hover:text-accent transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-zinc-600 hover:text-accent transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-zinc-600 hover:text-accent transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-zinc-900 text-sm">Services</h4>
              <ul className="space-y-3 text-sm text-zinc-600">
                <li>Landing Pages</li>
                <li>Email Campaigns</li>
                <li>Social & Ads</li>
                <li>Product Copy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-zinc-900 text-sm">Connect</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="mailto:your@email.com" className="text-zinc-600 hover:text-accent transition-colors">
                    Email
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" className="text-zinc-600 hover:text-accent transition-colors">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-zinc-200">
            <p className="text-center text-sm text-zinc-500">
              © {new Date().getFullYear()} DK. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}