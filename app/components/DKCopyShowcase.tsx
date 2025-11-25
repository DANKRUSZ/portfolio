export default function DKCopyShowcase() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-serif font-light text-center mb-4 text-zinc-900">
            The Tool I Built
          </h2>
          <div className="accent-line mb-16" />
          <p className="text-xl text-center text-zinc-600 mb-20 max-w-2xl mx-auto leading-relaxed">
            DK Copy: Custom automation that handles first drafts
          </p>

          {/* Screenshot 1 - Template Selection */}
          <div className="mb-16">
            <div className="card aspect-video flex items-center justify-center border-dashed">
              <div className="text-center p-8">
                <p className="text-2xl mb-2">📸</p>
                <p className="text-zinc-600">Screenshot: Template selection screen</p>
                <p className="text-sm text-zinc-500 mt-2">
                  Showing 13 pre-built templates
                </p>
              </div>
            </div>
            <p className="text-center mt-6 text-zinc-600 leading-relaxed">
              <span className="font-medium text-zinc-900">13 pre-built templates</span> for common copywriting tasks
            </p>
          </div>

          {/* Screenshot 2 - Form Interface */}
          <div className="mb-16">
            <div className="card aspect-video flex items-center justify-center border-dashed">
              <div className="text-center p-8">
                <p className="text-2xl mb-2">📸</p>
                <p className="text-zinc-600">Screenshot: Form interface</p>
                <p className="text-sm text-zinc-500 mt-2">
                  Target audience, product info, tone controls
                </p>
              </div>
            </div>
            <p className="text-center mt-6 text-zinc-600 leading-relaxed">
              <span className="font-medium text-zinc-900">Smart prompts</span> ensure consistency and quality
            </p>
          </div>

          {/* Screenshot 3 - Output with Edits */}
          <div className="mb-16">
            <div className="card aspect-video flex items-center justify-center border-dashed">
              <div className="text-center p-8">
                <p className="text-2xl mb-2">📸</p>
                <p className="text-zinc-600">Screenshot: Generated output + editing</p>
                <p className="text-sm text-zinc-500 mt-2">
                  Professional copy with visible refinements
                </p>
              </div>
            </div>
            <p className="text-center mt-6 text-zinc-600 leading-relaxed">
              AI generates <span className="font-medium text-zinc-900">90% of the first draft</span>. I refine the crucial 10% that makes it convert.
            </p>
          </div>

          {/* Benefits */}
          <div className="border border-zinc-900 bg-zinc-900 text-white p-12">
            <h3 className="text-2xl font-serif font-light mb-8 text-center">
              What This Means for You
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <span className="text-accent font-medium">—</span>
                <p className="leading-relaxed">Projects delivered in <strong>2-3 days</strong>, not 5-7</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-accent font-medium">—</span>
                <p className="leading-relaxed">More revision rounds in the same timeline</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-accent font-medium">—</span>
                <p className="leading-relaxed">Lower costs (I don't charge for "thinking time")</p>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-accent font-medium">—</span>
                <p className="leading-relaxed">Technical products? I actually understand them</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}