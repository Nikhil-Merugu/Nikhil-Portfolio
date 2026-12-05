import Link from 'next/link'

const strengths = [
  { title: 'Backend AI Architecture', desc: 'Designing scalable AI systems' },
  { title: 'Agentic System Design', desc: 'LLM-powered automation' },
  { title: 'Production ML Integration', desc: 'Real-world model deployment' },
  { title: 'Cloud Solutions', desc: 'Azure & distributed systems' },
]

const techSnapshot = [
  'Python',
  'FastAPI',
  'LLM Integration',
  'Azure',
  'Pandas',
  'MILP',
]

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
        <div className="absolute top-0 right-0 w-1/2 h-full" style={{ background: 'linear-gradient(to left, rgba(200, 169, 81, 0.05), transparent)' }} />
        <div className="absolute bottom-0 left-0 w-full h-1/3" style={{ background: 'linear-gradient(to top, rgba(200, 169, 81, 0.03), transparent)' }} />
        
        <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
          <div className="max-w-4xl">
            <p className="text-gold font-medium tracking-[0.2em] uppercase text-sm mb-8">
              Backend AI Engineer
            </p>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-8 leading-[1.1] font-display">
              <span className="text-white">Building</span>{' '}
              <span className="text-gold italic">Intelligent</span>
              <br />
              <span className="text-white">Systems</span>
            </h1>
            
            <div className="flex items-start gap-6 mb-10">
              <div className="w-px h-24 flex-shrink-0 mt-1" style={{ background: 'linear-gradient(to bottom, #C8A951, transparent)' }} />
              <p className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
                I&apos;m <span className="text-white font-semibold">Nikhil Merugu</span>, crafting production-grade 
                agentic AI systems that automate complex workflows through intelligent backend 
                orchestration and scalable cloud architecture.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 mb-16">
              <Link href="/projects" className="btn-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                View Projects
              </Link>
              <Link href="/contact" className="btn-secondary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Get in Touch
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-12 pt-8 border-t border-zinc-800/50">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-gold font-display">AI</p>
                <p className="text-text-secondary text-sm mt-1">Agentic Systems</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-gold font-display">ML</p>
                <p className="text-text-secondary text-sm mt-1">Integration</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-gold font-display">Cloud</p>
                <p className="text-text-secondary text-sm mt-1">Architecture</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Strengths */}
      <section className="py-24" style={{ backgroundColor: 'rgba(22, 22, 26, 0.5)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="section-title text-center mb-4">Key Strengths</h2>
          <p className="text-text-secondary text-center mb-12">What I bring to the table</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((strength, index) => (
              <div key={index} className="card card-hover text-center group">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: 'rgba(200, 169, 81, 0.1)' }}>
                  <span className="text-gold font-semibold">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-white font-semibold mb-2">{strength.title}</h3>
                <p className="text-text-secondary text-sm">{strength.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Snapshot */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="section-title text-center mb-4">Tech Stack</h2>
          <p className="text-text-secondary text-center mb-12">Technologies I work with daily</p>
          <div className="flex flex-wrap justify-center gap-4">
            {techSnapshot.map((tech) => (
              <span key={tech} className="tech-tag text-base px-6 py-2.5">
                {tech}
              </span>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/skills" className="text-gold hover:text-gold-light transition-colors font-medium inline-flex items-center gap-2">
              View Full Stack
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card/50 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(200, 169, 81, 0.05), transparent, rgba(200, 169, 81, 0.05))' }} />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-display">
            Interested in working together?
          </h2>
          <p className="text-text-secondary mb-8">
            I&apos;m always open to discussing new opportunities and challenging projects.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/experience" className="btn-secondary">
              View Experience
            </Link>
            <Link href="/contact" className="btn-primary">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
