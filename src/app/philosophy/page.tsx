export default function Philosophy() {
  const principles = [
    {
      number: '01',
      title: 'Decompose',
      subtitle: 'Break Down Complexity',
      description: 'Decompose workflows into modular components. Every complex system can be broken into smaller, manageable pieces.',
      details: ['Identify functional boundaries', 'Create clear interfaces', 'Enable independent testing'],
    },
    {
      number: '02',
      title: 'Build',
      subtitle: 'Specialized Analyzers',
      description: 'Build specialized analyzers for structured execution. Each component should excel at one thing.',
      details: ['Single-responsibility principle', 'Domain-specific optimizations', 'Reusable across workflows'],
    },
    {
      number: '03',
      title: 'Design',
      subtitle: 'Orchestration Pipelines',
      description: 'Design orchestration pipelines for controlled execution. The flow should be explicit and predictable.',
      details: ['Explicit execution flow', 'Error handling at each stage', 'Built-in monitoring'],
    },
    {
      number: '04',
      title: 'Integrate',
      subtitle: 'ML & Optimization',
      description: 'Integrate ML and optimization models into backend systems. AI should be production-ready.',
      details: ['Production-grade serving', 'Graceful degradation', 'Continuous monitoring'],
    },
    {
      number: '05',
      title: 'Optimize',
      subtitle: 'Performance & Scale',
      description: 'Optimize performance using caching and scalable storage. Performance is a feature.',
      details: ['Input-hash caching', 'Efficient storage design', 'Resource-aware execution'],
    },
  ]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="section-title text-center mb-4">How I Design Intelligent Systems</h1>
        <p className="text-text-secondary text-center mb-16 max-w-2xl mx-auto">
          My architecture and engineering approach to building production-grade backend AI systems
        </p>

        <div className="space-y-6">
          {principles.map((principle, index) => (
            <div key={index} className="card group">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <span className="text-5xl font-bold text-gold font-display">
                    {principle.number}
                  </span>
                </div>
                <div className="flex-grow">
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold text-white mb-1 font-display">{principle.title}</h2>
                    <p className="text-gold font-medium">{principle.subtitle}</p>
                  </div>
                  <p className="text-text-secondary leading-relaxed mb-4">
                    {principle.description}
                  </p>
                  <ul className="space-y-2">
                    {principle.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center gap-3 text-text-secondary">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold text-white text-center mb-8 font-display">Core Engineering Mindset</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Modular Architecture', desc: 'Components that can be developed and deployed independently', icon: '🧩' },
              { title: 'Performance First', desc: 'Caching and optimization from day one', icon: '⚡' },
              { title: 'Production Ready', desc: 'Error handling and monitoring built-in', icon: '🛡️' },
            ].map((item) => (
              <div key={item.title} className="card card-hover text-center">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <blockquote className="text-xl text-text-secondary italic font-display">
            &quot;Good architecture makes complex systems feel simple.&quot;
          </blockquote>
        </div>
      </div>
    </div>
  )
}
