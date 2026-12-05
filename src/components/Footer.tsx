export default function Footer() {
  return (
    <footer className="bg-card border-t border-zinc-800/50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm">
            © 2025 Nikhil Merugu. Built with purpose.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Nikhil-Merugu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-gold transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nikhil-merugu-6714aa1b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-gold transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:nikhil.merugu02@gmail.com"
              className="text-text-secondary hover:text-gold transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
