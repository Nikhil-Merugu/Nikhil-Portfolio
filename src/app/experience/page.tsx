export default function Experience() {
  const responsibilities = [
    'Architected core backend framework for an LLM-powered agentic AI platform',
    'Designed modular CSV, Excel, and image analysis engines',
    'Structured tool segregation into scalable orchestration pipelines',
    'Built FastAPI REST APIs with streaming and session handling',
    'Integrated Pandas-based transformations and Plotly visualization automation',
    'Implemented hybrid cloud storage (Cosmos DB + Blob Storage)',
    'Optimized execution with input-hash caching',
  ]

  const architectureOwnership = [
    'Tool segregation layer design',
    'Backend orchestration patterns',
    'Execution pipeline architecture',
    'Storage layer abstraction',
    'Caching strategy implementation',
  ]

  const technologies = [
    'Python', 'FastAPI', 'Pandas', 'Plotly', 'YOLO', 'OCR', 
    'Azure Cosmos DB', 'Azure Blob Storage', 'LLM Integration',
  ]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="section-title text-center mb-4">Professional Experience</h1>
        <p className="text-text-secondary text-center mb-16">
          Building production-grade AI systems at scale
        </p>

        <div className="card">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 pb-8 border-b border-zinc-800/50">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Associate – Backend AI Engineer
              </h2>
              <p className="text-gold text-lg font-medium">Hitachi Digital Services</p>
            </div>
            <span className="inline-flex items-center px-4 py-2 text-gold rounded-full text-sm font-medium whitespace-nowrap" style={{ backgroundColor: 'rgba(200, 169, 81, 0.1)' }}>
              Feb 21, 2025 – Present
            </span>
          </div>

          <div className="mb-10">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              Role Overview
            </h3>
            <p className="text-text-secondary leading-relaxed">
              Working as a Backend AI Engineer, I am responsible for architecting and building 
              production-grade agentic AI systems. My role focuses on designing modular tool 
              orchestration frameworks, implementing scalable backend pipelines, and integrating 
              ML models into production environments.
            </p>
          </div>

          <div className="mb-10">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              Key Responsibilities
            </h3>
            <ul className="space-y-3">
              {responsibilities.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-text-secondary">
                  <span className="text-gold mt-1">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-10">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              System Impact
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Modular', desc: 'Architecture Design' },
                { label: 'Scalable', desc: 'Pipeline Execution' },
                { label: 'Optimized', desc: 'Performance Caching' },
              ].map((item) => (
                <div key={item.label} className="bg-background rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-gold font-display mb-1">{item.label}</p>
                  <p className="text-text-secondary text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              Architecture Ownership
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {architectureOwnership.map((item, index) => (
                <div key={index} className="flex items-center gap-3 bg-background rounded-lg px-4 py-3">
                  <span className="text-gold font-mono text-sm">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-zinc-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
