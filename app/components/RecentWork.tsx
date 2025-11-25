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
      excerpt: "Subject: Your DevHub account is ready 🚀\n\nWelcome to DevHub. You're now using the same tool that 2,400+ developers trust to stay organized...",
    },
    {
      type: 'Facebook Ad',
      client: 'Productivity App (Spec Work)',
      brief: 'Target freelancers 25-40 interested in productivity',
      excerpt: 'Still using 6 tools to manage 1 project? 😅\n\nDevHub combines your task manager, git tracker, and calendar into one workspace. No more tab chaos.',
    },
  ]

  return (
    <section className="section-padding bg-zinc-50">
      <div className="container-custom">
        <h2 className="text-5xl md:text-6xl font-serif font-light text-center mb-4 text-zinc-900">
          Recent Work
        </h2>
        <div className="accent-line mb-16" />
        <p className="text-xl text-center text-zinc-600 mb-20 max-w-2xl mx-auto leading-relaxed">
          Here are a few examples of my copywriting
        </p>

        <div className="max-w-4xl mx-auto space-y-8 mb-16">
          {samples.map((sample, index) => (
            <div key={index} className="card">
              <div className="mb-6">
                <h3 className="text-xl font-medium text-zinc-900 mb-2">{sample.type}</h3>
                <p className="text-sm text-zinc-500 mb-1">
                  <span className="font-medium">Client:</span> {sample.client}
                </p>
                <p className="text-sm text-zinc-500">
                  <span className="font-medium">Brief:</span> {sample.brief}
                </p>
              </div>
              <div className="bg-zinc-50 p-6 border-l border-accent">
                <pre className="whitespace-pre-wrap font-sans text-zinc-700 text-sm leading-relaxed">
                  {sample.excerpt}
                </pre>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link 
            href="/portfolio" 
            className="inline-block px-10 py-4 border border-zinc-900 text-zinc-900 font-medium hover:bg-zinc-900 hover:text-white transition-all"
          >
            View Full Portfolio →
          </Link>
        </div>
      </div>
    </section>
  )
}