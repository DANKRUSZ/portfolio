import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white border-t border-border">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-primary">
              DK
            </Link>
            <p className="mt-4 text-text-medium">
              Copywriter who codes. Fast turnarounds. Technical understanding. Copy that converts.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/portfolio" className="text-text-medium hover:text-primary transition-colors">
                Portfolio
              </Link>
              <Link href="/blog" className="text-text-medium hover:text-primary transition-colors">
                Blog
              </Link>
              <Link href="/about" className="text-text-medium hover:text-primary transition-colors">
                About
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:your.email@example.com"
                className="text-text-medium hover:text-primary transition-colors"
              >
                Email
              </a>
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-medium hover:text-primary transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-medium hover:text-primary transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border text-center text-text-medium text-sm">
          <p>© {currentYear} DK | Copywriter + Developer | Built with Next.js</p>
        </div>
      </div>
    </footer>
  )
}