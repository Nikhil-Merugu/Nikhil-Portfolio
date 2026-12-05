export default function Contact() {
  const contactLinks = [
    {
      name: 'Email',
      value: 'nikhil.merugu02@gmail.com',
      href: 'mailto:nikhil.merugu02@gmail.com',
      icon: '✉️',
    },
    {
      name: 'LinkedIn',
      value: 'nikhil-merugu',
      href: 'https://www.linkedin.com/in/nikhil-merugu-6714aa1b3/',
      icon: '💼',
    },
    {
      name: 'GitHub',
      value: 'Nikhil-Merugu',
      href: 'https://github.com/Nikhil-Merugu',
      icon: '🐙',
    },
    {
      name: 'Vercel',
      value: 'Portfolio',
      href: 'https://vercel.com/nikhilmerugu02-6663s-projects',
      icon: '▲',
    },
  ]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="section-title text-center mb-4">Get In Touch</h1>
        <p className="text-text-secondary text-center mb-16 max-w-lg mx-auto">
          I&apos;m always open to discussing new opportunities, interesting projects, or just having a conversation about technology.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {contactLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
              className="card card-hover flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors" style={{ backgroundColor: 'rgba(200, 169, 81, 0.1)' }}>
                <span className="text-3xl">{link.icon}</span>
              </div>
              <h2 className="text-lg font-semibold text-white mb-1">{link.name}</h2>
              <p className="text-text-secondary text-sm">{link.value}</p>
            </a>
          ))}
        </div>

        {/* Resume Download */}
        <div className="mt-12 text-center">
          <a href="/resume.pdf" download className="btn-primary inline-flex">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Resume
          </a>
          <p className="text-text-secondary text-sm mt-3">PDF format</p>
        </div>

        {/* Direct Message */}
        <div className="mt-16 card text-center">
          <h3 className="text-xl font-semibold text-white mb-4 font-display">Prefer a direct message?</h3>
          <p className="text-text-secondary mb-6">
            Drop me an email and I&apos;ll get back to you as soon as possible.
          </p>
          <a href="mailto:nikhil.merugu02@gmail.com" className="btn-secondary inline-flex">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Email
          </a>
        </div>
      </div>
    </div>
  )
}
