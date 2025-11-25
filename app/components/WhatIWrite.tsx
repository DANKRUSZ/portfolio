export default function WhatIWrite() {
  const services = [
    {
      icon: '📄',
      title: 'Landing Pages',
      description: 'High-converting pages that turn visitors into customers',
    },
    {
      icon: '📧',
      title: 'Email Campaigns',
      description: 'Sequences that nurture leads and drive sales',
    },
    {
      icon: '📱',
      title: 'Social & Ads',
      description: 'Copy that stops the scroll and drives action',
    },
    {
      icon: '📦',
      title: 'Product Copy',
      description: 'Descriptions that sell benefits, not just features',
    },
    {
      icon: '📝',
      title: 'Long-Form Content',
      description: 'Sales pages and articles that educate and convert',
    },
    {
      icon: '✨',
      title: 'Everything Else',
      description: 'Whatever you need to launch, convert, or sell',
    },
  ]

  return (
    <section className="section-padding bg-zinc-50">
      <div className="container-custom">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-serif font-light text-center mb-4 text-zinc-900">
            What I Write
          </h2>
          <div className="accent-line mb-16" />
          <p className="text-xl text-center text-zinc-600 mb-20 max-w-2xl mx-auto leading-relaxed">
            Direct-response copy for any channel
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="card text-center"
              >
                <div className="text-4xl mb-4 transition-transform group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="text-xl font-medium mb-3 text-zinc-900">
                  {service.title}
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}