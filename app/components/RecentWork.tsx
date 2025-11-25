import Link from 'next/link'

export default function RecentWork() {
  const samples = [
    {
      type: 'Landing Page Hero',
      client: 'SaaS Startup (Spec Work)',
      brief: 'Project management tool for freelance developers',
      excerpt: 'Your Projects, One Dashboard\n\nStop juggling Trello, Slack, GitHub, and email. Unify brings your entire workflow into one place—so you can focus on shipping, not switching tabs.',
    },
    {
      type: 'Email Sequence',
      client: 'DevTools Company (Spec Work)',
      brief: '5-email onboarding sequence for trial users',
      excerpt: 'Subject: Your DevHub account is ready 🚀\n\nWelcome to DevHub. You're now using the same tool that 2,400+ developers trust to stay organized...',
    },
    {
      type: 'Facebook Ad',
      client: 'Productivity App (Spec Work)',
      brief: 'Target freelancers 25-40 interested in productivity',
      excerpt: 'Still using 6 tools to manage 1 project? 😅\n\nDevHub combines your task manager, git tracker, and calendar into one workspace. No more tab chaos.',
    },
  ]

  return (
    <section className="section-padding bg-bg-main">
      <div className="container-custom">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          📊 Recent Work
        </h2>
        <p className="text-xl text-center text-text-medium mb-12">
          Here are a few examples of my copywriting
        </p>

        <div className="max-w-4xl mx-auto space-y-8 mb-12">
          {samples.map((sample, index) => (
            <div key={index} className="card bg-white">
              <div className="flex flex-col md:flex-row md:items-start gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary mb-1">{sample.type}</h3>
                  <p className="text-sm text-text-medium mb-2">
                    <strong>Client:</strong> {sample.client}
                  </p>
                  <p className="text-sm text-text-medium">
                    <strong>Brief:</strong> {sample.brief}
                  </p>
                </div>
              </div>

              <div className="bg-bg-main p-6 rounded-lg border-l-4 border-primary">
                <pre className="whitespace-pre-wrap font-sans text-text-dark">
                  {sample.excerpt}
                </pre>
              </div>

              <div className="mt-4 flex gap-4">
                <button className="text-primary font-semibold hover:underline">
                  📋 Copy Full Text
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/portfolio" className="btn-primary inline-block">
            View Full Portfolio →
          </Link>
        </div>
      </div>
    </section>
  )
}