export default function Skills() {
  const skillCategories = [
    {
      title: 'Backend',
      icon: '⚙️',
      skills: ['Python', 'FastAPI', 'Microservices Architecture'],
    },
    {
      title: 'AI & Machine Learning',
      icon: '🤖',
      skills: ['Scikit-learn', 'LLM Integration', 'Contextual Bandits', 'YOLO', 'OCR'],
    },
    {
      title: 'Optimization',
      icon: '📈',
      skills: ['Mixed-Integer Linear Programming (MILP)', 'PuLP'],
    },
    {
      title: 'Data',
      icon: '📊',
      skills: ['Pandas', 'NumPy', 'Excel', 'EDA'],
    },
    {
      title: 'Visualization',
      icon: '📉',
      skills: ['Plotly', 'Automated Dashboards'],
    },
    {
      title: 'Cloud',
      icon: '☁️',
      skills: ['Azure Cosmos DB', 'Azure Blob Storage'],
    },
    {
      title: 'Tools',
      icon: '🛠️',
      skills: ['Git', 'Jupyter Notebook'],
    },
  ]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="section-title text-center mb-4">Technical Stack</h1>
        <p className="text-text-secondary text-center mb-16">
          Technologies and tools I work with
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="card card-hover">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h2 className="text-xl font-semibold text-white">{category.title}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="tech-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education Section */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-white text-center mb-8 font-display">Education & Certifications</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="card card-hover text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(200, 169, 81, 0.1)' }}>
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Bachelor of Technology</h3>
              <p className="text-gold font-medium mb-1">Computer Science</p>
              <p className="text-text-secondary text-sm mb-2">CMR Institute of Technology</p>
              <p className="text-text-secondary font-mono text-sm">CGPA: 8.29</p>
            </div>

            <div className="card card-hover text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
                <span className="text-3xl">✓</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-1">Google Data Analytics</h3>
              <p className="text-emerald-400 font-medium mb-1">Professional Certification</p>
              <p className="text-text-secondary text-sm">Google</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
