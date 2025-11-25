export default function About() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-serif font-light mb-4 text-zinc-900">
              About Me
            </h1>
            <div className="accent-line mb-12" style={{ marginLeft: 0 }} />
            
            <div className="prose prose-lg prose-zinc">
              <p className="text-xl text-zinc-600 mb-8 leading-relaxed">
                I'm a copywriter who codes—which means I write copy that converts 
                and deliver it faster than you're used to.
              </p>

              <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                {/* Add your own copy here - this is just placeholder */}
                Most copywriters take a week or longer to deliver your project. 
                When you're launching a product or running a time-sensitive campaign, 
                that timeline becomes a bottleneck.
              </p>

              <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                I work differently. I've built DK Copy—a custom tool that generates 
                structured first drafts using proven conversion frameworks. The tool 
                creates the foundation, then I step in to refine, optimize, and make 
                it convert.
              </p>

              <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
                This process combines the efficiency of automation with the precision 
                only an experienced copywriter can provide. I review every line, adjust 
                the messaging to match your brand voice, and ensure technical accuracy.
              </p>

              <p className="text-lg text-zinc-600 mb-12 leading-relaxed">
                The result isn't AI-generated fluff. It's strategic copy that understands 
                your audience, speaks to their problems, and moves them toward a decision. 
                You simply get it faster.
              </p>

              <div className="border-t border-zinc-200 pt-12">
                <h2 className="text-3xl font-serif font-light mb-6 text-zinc-900">
                  Let's Work Together
                </h2>
                <p className="text-lg text-zinc-600 mb-8">
                  Ready to get started? Reach out and let's discuss your project.
                </p>
                <a
                  href="mailto:your@email.com"
                  className="inline-block px-10 py-4 border border-zinc-900 text-zinc-900 font-medium hover:bg-zinc-900 hover:text-white transition-all"
                >
                  Email Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}