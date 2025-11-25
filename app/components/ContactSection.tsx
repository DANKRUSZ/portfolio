export default function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-serif font-light mb-4 text-zinc-900">
            Let's Work Together
          </h2>
          <div className="accent-line mb-16" />
          <p className="text-xl text-zinc-600 mb-12 leading-relaxed">
            Ready to get started? Get in touch and let's discuss your project.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a
              href="mailto:your.email@example.com"
              className="px-10 py-4 border border-zinc-900 text-zinc-900 font-medium hover:bg-zinc-900 hover:text-white transition-all text-center"
            >
              Email Me
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 text-accent font-medium hover:text-accent-dark transition-colors text-center"
            >
              LinkedIn →
            </a>
          </div>

          <p className="text-sm text-zinc-500">
            I typically respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  )
}