import Link from 'next/link'

export const metadata = {
  title: 'Portfolio | DK',
  description: 'Copywriting samples: landing pages, emails, ads, and more',
}

export default function PortfolioPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="text-primary hover:underline mb-6 inline-block">
            ← Back to Home
          </Link>

          <h1 className="text-5xl font-bold mb-6">Portfolio</h1>
          <p className="text-xl text-text-medium mb-12">
            Copy That Converts
          </p>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-3 mb-12">
            {['All', 'Landing Pages', 'Emails', 'Ads', 'Product Copy', 'Long-Form'].map((filter) => (
              <button
                key={filter}
                className="px-4 py-2 border-2 border-border rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Placeholder content */}
          <div className="card text-center py-16">
            <p className="text-6xl mb-4">📝</p>
            <h2 className="text-2xl font-bold mb-4">Portfolio Samples Coming Soon</h2>
            <p className="text-text-medium mb-6">
              I'm currently curating my best copywriting samples to showcase here.
            </p>
            <Link href="/#contact" className="btn-primary inline-block">
              Get in Touch to See My Work
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}