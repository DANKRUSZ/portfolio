import Link from 'next/link'

export const metadata = {
  title: 'About | DK',
  description: 'Copywriter who codes. Learn about my process and background.',
}

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="text-primary hover:underline mb-6 inline-block">
            ← Back to Home
          </Link>

          <h1 className="text-5xl font-bold mb-6">👋 I'm DK</h1>
          <h2 className="text-3xl font-bold text-primary mb-12">Copywriter Who Codes</h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-text-medium mb-8">
              Most copywriters take 5-7 days to deliver a landing page.<br />
              <strong className="text-primary">I take 2-3 days.</strong>
            </p>

            <p className="text-xl text-text-medium mb-12">
              Why? I automate the parts that don't require creativity.
            </p>

            <div className="card bg-primary-light border-primary/20 mb-12">
              <h3 className="text-2xl font-bold mb-4">🎯 My Approach</h3>
              <p className="mb-4">
                I don't believe in "blank page" copywriting. That's slow and expensive.
              </p>
              <p className="mb-4">Instead:</p>
              <ol className="space-y-2 ml-6">
                <li>1. I use proven frameworks and templates</li>
                <li>2. I built a tool (DK Copy) that generates 90% drafts</li>
                <li>3. I spend my time on the 10% that matters: strategy, refinement, testing</li>
              </ol>
              <p className="mt-4 font-semibold text-primary">
                Result: You get better copy, faster, for less money.
              </p>
            </div>

            <h3 className="text-3xl font-bold mb-6">💼 What I Do</h3>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="card">
                <h4 className="font-bold text-xl mb-4">Copywriting Services:</h4>
                <ul className="space-y-2 text-text-medium">
                  <li>• Landing pages (2-3 day turnaround)</li>
                  <li>• Email campaigns (3-5 day turnaround)</li>
                  <li>• Product descriptions (1-2 days)</li>
                  <li>• Ad copy (same-day available)</li>
                  <li>• Blog posts & long-form content</li>
                </ul>
              </div>
              <div className="card">
                <h4 className="font-bold text-xl mb-4">Specialties:</h4>
                <ul className="space-y-2 text-text-medium">
                  <li>• SaaS & tech products</li>
                  <li>• B2B software platforms</li>
                  <li>• Startups & scale-ups</li>
                  <li>• Technical products needing clear explanations</li>
                </ul>
              </div>
            </div>

            <div className="card bg-primary text-white mb-12">
              <h3 className="text-2xl font-bold mb-4">🛠️ Why the Dev Skills Matter</h3>
              <p className="mb-4">
                I'm not just a copywriter. I'm also a full-stack developer.
              </p>
              <p className="mb-4">What this means for you:</p>
              <ul className="space-y-2">
                <li>✓ I understand technical products (API, latency, webhooks, etc.)</li>
                <li>✓ I won't write nonsense about features I don't understand</li>
                <li>✓ I can A/B test copy like a product manager</li>
                <li>✓ I deliver faster because I automate repetitive tasks</li>
                <li>✓ I speak both marketing AND engineering</li>
              </ul>
            </div>

            <div className="card mb-12">
              <h3 className="text-2xl font-bold mb-4">📚 Background</h3>
              <p className="mb-4">
                Started coding young. Learned Python, then JavaScript, then fell down the web development rabbit hole.
              </p>
              <p className="mb-4">
                After building a few projects, I realized I was terrible at writing copy for my own stuff. So I learned copywriting.
              </p>
              <p className="font-semibold text-primary">
                Turns out, I'm better at writing copy than I am at building products. So now I do both.
              </p>
            </div>

            <div className="text-center card bg-gradient-to-br from-primary to-primary-dark text-white">
              <h3 className="text-3xl font-bold mb-4">📬 Let's Work Together</h3>
              <p className="text-lg mb-6">
                Currently accepting copywriting projects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:your.email@example.com"
                  className="bg-white text-primary hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  📧 Email Me
                </a>
                <a
                  href="https://calendly.com/yourlink"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-white hover:bg-white hover:text-primary px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  📅 Book a Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}