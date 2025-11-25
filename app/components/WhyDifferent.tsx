export default function WhyDifferent() {
    return (
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              ⚡ Why I'm Different
            </h2>
            <p className="text-xl text-center text-text-medium mb-12">
              Most copywriters take 5 days to deliver a landing page.<br />
              <span className="text-primary font-semibold">I take 2 days and deliver better results.</span>
            </p>
  
            <div className="card bg-primary-light border-primary/20">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-4">💡 My Process</h3>
                <p className="text-lg text-text-medium mb-6">
                  Instead of starting from a blank page, I use <span className="font-semibold text-primary">DK Copy</span>—a custom tool I built that generates first drafts based on proven copy frameworks.
                </p>
                <p className="text-lg text-text-medium mb-6">
                  Then I refine, test, and optimize. You get:
                </p>
              </div>
  
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-semibold mb-1">Faster turnarounds</h4>
                    <p className="text-text-medium">2-3 days vs 5-7 days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-semibold mb-1">Lower costs</h4>
                    <p className="text-text-medium">I work efficiently</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-semibold mb-1">Data-driven iterations</h4>
                    <p className="text-text-medium">I A/B test like a product manager</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h4 className="font-semibold mb-1">Technical accuracy</h4>
                    <p className="text-text-medium">I understand your product</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }