export default function DKCopyShowcase() {
    return (
      <section className="section-padding bg-bg-main">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              🛠️ The Tool I Built
            </h2>
            <p className="text-xl text-center text-text-medium mb-12">
              DK Copy: My Secret Weapon for Fast Turnarounds
            </p>
  
            {/* Screenshot 1 - Template Selection */}
            <div className="mb-12">
              <div className="card bg-white aspect-video flex items-center justify-center border-dashed">
                <div className="text-center p-8">
                  <p className="text-2xl mb-2">📸</p>
                  <p className="text-text-medium">Screenshot: Template selection screen</p>
                  <p className="text-sm text-text-light mt-2">
                    Showing 13 pre-built templates
                  </p>
                </div>
              </div>
              <p className="text-center mt-4 text-text-medium">
                <span className="font-semibold">13 pre-built templates</span> for common copywriting tasks
              </p>
            </div>
  
            {/* Screenshot 2 - Form Interface */}
            <div className="mb-12">
              <div className="card bg-white aspect-video flex items-center justify-center border-dashed">
                <div className="text-center p-8">
                  <p className="text-2xl mb-2">📸</p>
                  <p className="text-text-medium">Screenshot: Form interface</p>
                  <p className="text-sm text-text-light mt-2">
                    Target audience, product info, tone controls
                  </p>
                </div>
              </div>
              <p className="text-center mt-4 text-text-medium">
                <span className="font-semibold">Smart prompts</span> ensure consistency and quality
              </p>
            </div>
  
            {/* Screenshot 3 - Output with Edits */}
            <div className="mb-12">
              <div className="card bg-white aspect-video flex items-center justify-center border-dashed">
                <div className="text-center p-8">
                  <p className="text-2xl mb-2">📸</p>
                  <p className="text-text-medium">Screenshot: Generated output + editing</p>
                  <p className="text-sm text-text-light mt-2">
                    Professional copy with visible refinements
                  </p>
                </div>
              </div>
              <p className="text-center mt-4 text-text-medium">
                AI generates <span className="font-semibold">90% of the first draft</span>. I refine the crucial 10% that makes it convert.
              </p>
            </div>
  
            {/* Benefits */}
            <div className="card bg-primary text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">
                What This Means for You:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">→</span>
                  <p>Projects delivered in <strong>2-3 days</strong>, not 5-7</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">→</span>
                  <p>More revision rounds in the same timeline</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">→</span>
                  <p>Lower costs (I don't charge for "thinking time")</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">→</span>
                  <p>Technical products? I actually understand them.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }