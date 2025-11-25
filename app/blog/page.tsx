import Link from 'next/link'

export const metadata = {
  title: 'Blog | DK',
  description: 'Writing about copywriting, development, and the intersection of code and content',
}

export default function BlogPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="text-primary hover:underline mb-6 inline-block">
            ← Back to Home
          </Link>

          <h1 className="text-5xl font-bold mb-6">Blog</h1>
          <p className="text-xl text-text-medium mb-12">
            Thoughts on copywriting, development, and building better tools
          </p>

          {/* Placeholder */}
          <div className="card text-center py-16">
            <p className="text-6xl mb-4">✍️</p>
            <h2 className="text-2xl font-bold mb-4">Blog Posts Coming Soon</h2>
            <p className="text-text-medium mb-6">
              I'm working on posts about:
            </p>
            <ul className="text-left max-w-md mx-auto space-y-2 text-text-medium mb-6">
              <li>• How I cut my copywriting time in half</li>
              <li>• Why SaaS companies need copywriters who code</li>
              <li>• Landing page teardowns</li>
              <li>• The tool I built to write better copy</li>
            </ul>
            <Link href="/#contact" className="btn-primary inline-block">
              Get Notified When I Publish
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}