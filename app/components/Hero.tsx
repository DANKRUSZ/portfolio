import Link from 'next/link'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-zinc-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-6xl md:text-7xl font-serif font-light mb-8 text-zinc-900 tracking-tight leading-[1.1]">
            Copywriter<br />Who Codes
          </h1>
          <div className="w-16 h-px bg-accent mx-auto mb-8" />
          <p className="text-xl md:text-2xl text-zinc-600 mb-6 max-w-2xl mx-auto leading-relaxed">
            I write direct-response copy that converts visitors into customers—and deliver it faster than you're used to.
          </p>
          <p className="text-base md:text-lg text-zinc-500 mb-12 max-w-xl mx-auto leading-relaxed">
            I coded an AI tool that handles first drafts. I focus on strategy and conversion.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="#what-i-write"
              className="px-10 py-4 border border-zinc-900 text-zinc-900 font-medium hover:bg-zinc-900 hover:text-white transition-all text-center"
            >
              View Work
            </Link>
            <Link
              href="#contact"
              className="px-10 py-4 text-accent font-medium hover:text-accent-dark transition-colors text-center inline-flex items-center justify-center gap-2"
            >
              Get in Touch
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}