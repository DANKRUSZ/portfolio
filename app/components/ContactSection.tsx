export default function ContactSection() {
    return (
      <section id="contact" className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              📬 Let's Work Together
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Need copy that converts—fast?
            </p>
  
            <div className="card bg-white/10 backdrop-blur-sm border-white/20 mb-8">
              <h3 className="text-2xl font-bold mb-6">Currently accepting:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-semibold">Landing pages</p>
                    <p className="text-white/80 text-sm">2-3 day turnaround</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-semibold">Email sequences</p>
                    <p className="text-white/80 text-sm">3-5 day turnaround</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-semibold">Product descriptions</p>
                    <p className="text-white/80 text-sm">1-2 day turnaround</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="font-semibold">Ad copy</p>
                    <p className="text-white/80 text-sm">Same-day for urgent</p>
                  </div>
                </div>
              </div>
            </div>
  
            <div className="space-y-4 mb-8">
              <p className="text-lg">
                <strong>Rates:</strong> Contact for project-based pricing
              </p>
              <p className="text-lg">
                <strong>Availability:</strong> Currently accepting new projects
              </p>
            </div>
  
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:your.email@example.com"
                className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:-translate-y-0.5"
              >
                📧 Get a Quote
              </a>
              <a
                href="https://calendly.com/yourlink"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-300"
              >
                📅 Book a Call
              </a>
            </div>
  
            <div className="mt-8 flex justify-center gap-6">
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                💼 LinkedIn
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                💻 GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    )
  }