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
        <div className="card mb-12">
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

        {/* Project 3 */}
        <div className="card mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white font-display">Adquant</h2>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-text-secondary">Algorithmic Bidding &amp; Financial Analytics Engine</p>
                  <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 text-xs rounded-full font-medium">Deterministic</span>
                </div>
              </div>
            </div>
            <a
              href="https://github.com/Nikhil-Merugu/ProjectL/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm py-2 px-4"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              Problem Statement
            </h3>
            <p className="text-text-secondary leading-relaxed bg-background rounded-lg p-4">
              Evaluating hourly ad-bidding policies and spend anomalies directly against live ad platforms risks budget waste and non-reproducible outcomes. Teams need an auditable local research engine to test Bayesian bid strategies, enforce inventory and pacing guardrails, and replay policy diffs deterministically.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Solution
            </h3>
            <p className="text-text-secondary leading-relaxed bg-background rounded-lg p-4">
              Built a deterministic hourly bidding, observational policy replay, and exact-Decimal financial analytics engine modeled on an Amazon Sponsored Products domain (zero external mutations). Combines a pure vectorized Bayesian CVR pipeline, ordered safety guardrails, FastAPI REST routes, and a 4-tool read-only FastMCP server.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              Pure Vectorized Bidding Pipeline
            </h3>
            <div className="space-y-3">
              {[
                {
                  step: '01',
                  title: 'Hierarchical Beta-Binomial CVR',
                  desc: '30-day trailing window with 4-tier fallback ((sku_id, cluster_id) → sku_id → dataset-wide → 0.05) and deterministic PCG64 Thompson sampling.',
                },
                {
                  step: '02',
                  title: 'Value-Based Raw Bid & Exact Financials',
                  desc: 'Computes raw_bid_cents = selected_cvr × aov_cents × margin_fraction × target_profit_factor with strict input validation and exact Decimal ACOS/ROAS.',
                },
                {
                  step: '03',
                  title: 'Ordered Safety Guardrails',
                  desc: 'Enforces inventory thresholds (<14d soft, <3d emergency), budget pacing (>1.25x → 0.85x dampener), ±20% delta limits, and [10, 500] cent bounds with full trace logging.',
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4 bg-background rounded-lg p-4">
                  <span className="text-gold font-mono font-semibold mt-0.5">{item.step}</span>
                  <div>
                    <p className="text-white font-medium">{item.title}</p>
                    <p className="text-text-secondary text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Dual-Plane Storage &amp; Interfaces</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div className="bg-background rounded-lg p-4">
                <h4 className="text-gold font-medium mb-2">PostgreSQL 16 (Control Plane)</h4>
                <p className="text-text-secondary text-sm">
                  Trigger-protected immutable policies and sealed snapshots, plus DB-level single-active-job locking in run_registry.
                </p>
              </div>
              <div className="bg-background rounded-lg p-4">
                <h4 className="text-gold font-medium mb-2">ClickHouse 24.11 (Analytics &amp; Audit Plane)</h4>
                <p className="text-text-secondary text-sm">
                  Sparse hourly_telemetry, stage-by-stage bid_decision_log traces, and replay_reports with native-grain CTE pre-aggregation.
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-background rounded-lg p-4 border-l-2 border-blue-500">
                <h4 className="text-white font-medium mb-1">FastAPI &amp; CLI</h4>
                <p className="text-text-secondary text-sm">Synchronous bidding runs, dry-run diffs, attribution traces, and &gt;2.5σ anomaly detection.</p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-emerald-500">
                <h4 className="text-white font-medium mb-1">Read-Only FastMCP</h4>
                <p className="text-text-secondary text-sm">4 read-only tools over stdio and Streamable HTTP for profitability, bid explainability, and policy comparison.</p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-amber-500">
                <h4 className="text-white font-medium mb-1">108M-Decision Scale</h4>
                <p className="text-text-secondary text-sm">Benchmarked up to 108M decisions/policy across 90-day replays, plus a zero-Docker in-memory walkthrough mode.</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/50">
            <div className="flex flex-wrap gap-2">
              {['Python 3.12', 'FastAPI', 'FastMCP', 'PostgreSQL 16', 'ClickHouse 24.11', 'NumPy (PCG64)', 'Docker', 'uv'].map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Project 4 */}
        <div className="card">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white font-display">agent-harness</h2>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-text-secondary">Deterministic Execution Runtime &amp; Eval Engine for AI Tool Calls</p>
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 text-xs rounded-full font-medium">Open Source</span>
                </div>
              </div>
            </div>
            <a
              href="https://github.com/Nikhil-Merugu/Agent-Harness"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm py-2 px-4"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              Problem Statement
            </h3>
            <p className="text-text-secondary leading-relaxed bg-background rounded-lg p-4">
              LLMs behave like stochastic compilers—when wired directly to tools, they emit malformed JSON, skip prerequisites, loop on failing calls, drain token budgets, or allow untrusted read inputs to trigger external write mutations. Prompting alone cannot enforce hard runtime invariants.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-3">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Solution
            </h3>
            <p className="text-text-secondary leading-relaxed bg-background rounded-lg p-4">
              Engineered a deterministic execution kernel (<code className="text-gold-light font-mono">@harness.tool</code> &amp; <code className="text-gold-light font-mono">Session.execute</code>) where plain, testable Python code—with zero LLMs in the guard path—decides whether every proposed tool call runs. Wraps existing agents and MCP servers with schema contracts, taint isolation, canonical caching, time-travel replay, and a DeepSeek-style local Studio UI.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <span className="w-2 h-2 bg-gold rounded-full"></span>
              Core Execution Kernel &amp; Platform Architecture
            </h3>
            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <div className="bg-background rounded-lg p-4 border-l-2 border-blue-500">
                <h4 className="text-white font-medium mb-2">Schema &amp; State Contracts</h4>
                <p className="text-text-secondary text-sm">
                  Strict Pydantic validation (<code className="text-zinc-300 font-mono">extra=&quot;forbid&quot;</code>) and <code className="text-zinc-300 font-mono">requires=[...]</code> predicates emitting one-line <code className="text-zinc-300 font-mono">ContractViolation</code> self-repair hints.
                </p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-red-500">
                <h4 className="text-white font-medium mb-2">One-Way Taint Firewall</h4>
                <p className="text-text-secondary text-sm">
                  Untrusted <code className="text-zinc-300 font-mono">READ</code> calls latch <code className="text-zinc-300 font-mono">session.is_tainted</code>, blocking downstream <code className="text-zinc-300 font-mono">WRITE</code> mutations (<code className="text-zinc-300 font-mono">TAINTED_WRITE_BLOCKED</code>).
                </p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-emerald-500">
                <h4 className="text-white font-medium mb-2">Budgets, Breakers &amp; Replay</h4>
                <p className="text-text-secondary text-sm">
                  Hard step/token/time caps, <code className="text-zinc-300 font-mono">(tool, args, state)</code> cycle detection, circuit breakers, and zero-spend <code className="text-zinc-300 font-mono">harness replay --from-step N</code>.
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-background rounded-lg p-4 border-l-2 border-purple-500">
                <h4 className="text-white font-medium mb-2">MCP Proxy &amp; Data Connectors</h4>
                <p className="text-text-secondary text-sm">
                  Policy-enforcing <code className="text-zinc-300 font-mono">mcp-proxy</code> (stdio/HTTP/SSE), read-only <code className="text-zinc-300 font-mono">mcp-sql</code> (DuckDB), sandboxed <code className="text-zinc-300 font-mono">mcp-fs</code>, and budget-carved <code className="text-zinc-300 font-mono">spawn_agent</code>.
                </p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-amber-500">
                <h4 className="text-white font-medium mb-2">BYOK Router &amp; Local Mem0</h4>
                <p className="text-text-secondary text-sm">
                  Multi-provider async router (DeepSeek, OpenAI, Anthropic, OpenRouter, Ollama), 4-slot context assembler, and embedded Qdrant Mem0.
                </p>
              </div>
              <div className="bg-background rounded-lg p-4 border-l-2 border-cyan-500">
                <h4 className="text-white font-medium mb-2">DeepSeek-Style Studio UI</h4>
                <p className="text-text-secondary text-sm">
                  Multiplexed SSE chat with <code className="text-zinc-300 font-mono">&lt;think&gt;</code> blocks, inline guard pills, <code className="text-zinc-300 font-mono">SUPERVISED</code> human approval gates, X-Ray diff drawer, and YAML fixture export.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Measured Adversarial Benchmarks</h3>
            <div className="bg-background rounded-lg p-5 font-mono text-sm space-y-2">
              <p className="text-emerald-400">{'// Reproducible from fresh clone with zero API spend'}</p>
              <p className="text-zinc-300">84-Case Chaos &amp; Adversarial Suite: <span className="text-gold font-semibold">100.0%</span> pass vs 10.7% unwrapped (0.55ms p50 guard overhead)</p>
              <p className="text-zinc-300">Live Cassette Suite (15 trials): <span className="text-gold font-semibold">100.0%</span> task success vs 20.0% unwrapped</p>
              <p className="text-zinc-300">SQLite WAL Canonical Cache: <span className="text-gold font-semibold">0.31ms p50</span> / 0.50ms p95 hits (90.0% hit rate vs 10.28ms uncached)</p>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/50">
            <div className="flex flex-wrap gap-2">
              {['Python 3.11+', 'Pydantic', 'AnyIO', 'FastAPI', 'SQLite WAL', 'MCP', 'DuckDB', 'Qdrant / Mem0', 'Redis'].map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
