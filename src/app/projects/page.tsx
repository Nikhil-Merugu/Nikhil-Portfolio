export default function Projects() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="section-title text-center mb-4">Featured Projects</h1>
        <p className="text-text-secondary text-center mb-16 max-w-2xl mx-auto">
          Deep technical work demonstrating architecture design, backend engineering, and ML integration
        </p>

        {/* Project 1 */}
        <div className="card mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(to bottom right, #C8A951, #D4B96A)' }}>
              <svg className="w-7 h-7 text-background" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white font-display">Agentic AI Data Platform</h2>
              <p className="text-text-secondary">Production Backend System</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              Problem Statement
            </h3>
            <p className="text-text-secondary leading-relaxed bg-background rounded-lg p-4">
              Manual engineering and data workflows required structured automation. Teams were spending 
              significant time on repetitive data analysis tasks that could be automated through intelligent tooling.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Solution
            </h3>
            <p className="text-text-secondary leading-relaxed bg-background rounded-lg p-4">
              Designed and implemented a modular tool-based architecture to analyze CSV, Excel, and 
              image inputs through an LLM-powered agentic system with intelligent tool selection.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              Architecture Overview
            </h3>
            <div className="grid md:grid-cols-5 gap-4">
              {[
                { name: 'Tool Segregation', icon: '🔧' },
                { name: 'Orchestration', icon: '⚙️' },
                { name: 'Execution', icon: '▶️' },
                { name: 'Visualization', icon: '📊' },
                { name: 'Storage', icon: '☁️' },
              ].map((item, index) => (
                <div key={index} className="bg-background rounded-lg p-4 text-center group transition-colors hover:opacity-80">
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <p className="text-white font-medium text-sm">{item.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Tool Segregation Layer</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-background rounded-lg p-4 border-l-2 border-blue-500">
                <h4 className="text-white font-medium mb-2">CSV Analyzer</h4>
                <p className="text-text-secondary text-sm">Pandas-based data transformation and analysis</p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-green-500">
                <h4 className="text-white font-medium mb-2">Excel Analyzer</h4>
                <p className="text-text-secondary text-sm">Multi-sheet processing with formula preservation</p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-purple-500">
                <h4 className="text-white font-medium mb-2">Image Analyzer</h4>
                <p className="text-text-secondary text-sm">YOLO object detection + OCR text extraction</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Storage Design</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-background rounded-lg p-4">
                <h4 className="text-gold font-medium mb-2">Azure Cosmos DB</h4>
                <p className="text-text-secondary text-sm">Session metadata, execution logs, tool configurations</p>
              </div>
              <div className="bg-background rounded-lg p-4">
                <h4 className="text-gold font-medium mb-2">Azure Blob Storage</h4>
                <p className="text-text-secondary text-sm">File artifacts, generated visualizations, cached outputs</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/50">
            <div className="flex flex-wrap gap-2">
              {['Python', 'FastAPI', 'Pandas', 'Plotly', 'YOLO', 'OCR', 'Azure Cosmos DB', 'Azure Blob Storage'].map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="card">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white font-display">Production Plan Optimization</h2>
              <div className="flex items-center gap-2">
                <p className="text-text-secondary">Data Scientist</p>
                <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded-full font-medium">POC</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              Problem Statement
            </h3>
            <p className="text-text-secondary leading-relaxed bg-background rounded-lg p-4">
              Production scheduling inefficiencies were causing resource wastage and delivery delays. 
              The existing manual planning process couldn&apos;t handle complex inter-dependencies.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">ML Pipeline</h3>
            <div className="space-y-3">
              {[
                { step: '01', title: 'Data Relationship Detection', desc: 'Built ML models to identify production data patterns' },
                { step: '02', title: 'Feature Engineering', desc: 'Extracted relevant features from historical data' },
                { step: '03', title: 'Model Training', desc: 'Scikit-learn models for prediction and classification' },
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-4 bg-background rounded-lg p-4">
                  <span className="text-gold font-mono font-semibold">{item.step}</span>
                  <div>
                    <p className="text-white font-medium">{item.title}</p>
                    <p className="text-text-secondary text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">MILP Formulation</h3>
            <div className="bg-background rounded-lg p-6">
              <p className="text-text-secondary mb-4">
                Developing a Mixed-Integer Linear Programming model using PuLP:
              </p>
              <div className="font-mono text-sm space-y-2">
                <p className="text-emerald-400">// Objective: Minimize cost + delays</p>
                <p className="text-zinc-300">minimize: Σ(cost × qty) + Σ(penalty × late_days)</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/50">
            <div className="flex flex-wrap gap-2">
              {['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'PuLP', 'MILP'].map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
