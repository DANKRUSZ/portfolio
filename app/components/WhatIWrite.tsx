import Link from 'next/link'

export default function WhatIWrite() {
  const services = [
    {
      icon: '📄',
      title: 'Landing Pages',
      items: ['Hero sections', 'Feature descriptions', 'Testimonials', 'CTAs that convert'],
    },
    {
      icon: '📧',
      title: 'Email Campaigns',
      items: ['Welcome sequences', 'Product launches', 'Re-engagement flows', 'Subject lines'],
    },
    {
      icon: '📱',
      title: 'Social Media',
      items: ['LinkedIn posts', 'Twitter threads', 'Facebook ads', 'Instagram captions'],
    },
    {
      icon: '📦',
      title: 'Product Copy',
      items: ['Descriptions', 'Feature lists', 'Comparison tables', 'Pricing pages'],
    },
    {
      icon: '🔍',
      title: 'Ad Copy',
      items: ['Google Ads', 'Facebook/Instagram', 'LinkedIn Ads', 'Display ads'],
    },
    {
      icon: '📝',
      title: 'Long-Form',
      items: ['Blog posts', 'Case studies', 'White papers', 'Technical docs'],
    },
  ]

  return (
    <section id="work" className="section-padding bg-white">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          ✍️ What I Write
        </h2>
        <p className="text-xl text-center text-text-medium mb-12">
          Fast turnarounds. Technical understanding. Copy that converts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <div key={service.title} className="card-hover">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <ul className="space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="text-text-medium flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/portfolio"
                className="inline-block mt-6 text-primary font-semibold hover:underline"
              >
                View Samples →
              </Link>
            </div>
          ))}
        </div>

        {/* Who I Work With */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8">
            💼 Who I Work With
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card bg-primary-light border-primary/20">
              <h4 className="text-2xl font-bold mb-3">🚀 SaaS & Tech Companies</h4>
              <ul className="space-y-2 mb-4 text-text-medium">
                <li>• B2B software platforms</li>
                <li>• Developer tools</li>
                <li>• Productivity apps</li>
                <li>• Mobile apps</li>
              </ul>
              <div className="pt-4 border-t border-primary/20">
                <p className="font-semibold text-primary">💡 Why Me?</p>
                <p className="text-text-medium mt-2">
                  I speak developer. I know what "API latency" means. I won't write nonsense about your product.
                </p>
              </div>
            </div>

            <div className="card bg-primary-light border-primary/20">
              <h4 className="text-2xl font-bold mb-3">📈 Startups & Scale-ups</h4>
              <ul className="space-y-2 mb-4 text-text-medium">
                <li>• Early-stage MVPs</li>
                <li>• Series A+ growth</li>
                <li>• Product launches</li>
                <li>• Rebranding</li>
              </ul>
              <div className="pt-4 border-t border-primary/20">
                <p className="font-semibold text-primary">💡 Why Me?</p>
                <p className="text-text-medium mt-2">
                  Fast turnarounds mean you ship faster. I understand startup speed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}