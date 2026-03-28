import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Membership', to: '/membership' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal-dark border-t border-brand/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />

      {/* Top section */}
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 bg-brand flex items-center justify-center font-display text-white text-2xl font-black"
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}>
                IF
              </div>
              <div>
                <div className="font-display font-black text-2xl tracking-[0.15em] text-white">IRONFORGE</div>
                <div className="font-mono-brand text-[9px] text-brand uppercase tracking-[0.4em] -mt-0.5">GYM & FITNESS</div>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Mumbai's premier strength and conditioning facility. Led by Head Coach Vikram Rathore.
              Where serious athletes are built.
            </p>
            <div className="inline-flex items-center gap-2 border border-brand/20 bg-brand/5 px-4 py-2"
              style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}>
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="font-mono-brand text-white text-xs font-bold">4.9</span>
              <span className="text-gray-500 text-xs">/ 5.0 on Google</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono-brand text-white font-bold uppercase text-[10px] mb-6 flex items-center gap-3 tracking-[0.3em]">
              <div className="w-4 h-px bg-brand" />
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-gray-500 hover:text-brand text-sm transition-colors duration-200 flex items-center gap-2 group font-medium"
                  >
                    <span className="font-mono-brand text-brand/30 text-xs group-hover:text-brand transition-colors">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono-brand text-white font-bold uppercase text-[10px] mb-6 flex items-center gap-3 tracking-[0.3em]">
              <div className="w-4 h-px bg-brand" />
              Contact & Hours
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Unit 7, IronWorks Complex,<br />
                  Lower Parel, Mumbai, MH 400013
                </p>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-brand flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
                <a href="tel:08005554782" className="text-white text-sm font-bold hover:text-brand transition-colors font-mono-brand">
                  0800 555 4782
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-brand flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-500 text-sm">
                  <span className="text-white font-medium">Mon–Sun:</span> 5:00 AM – 11:00 PM
                </p>
              </div>
            </div>

            <a
              href="tel:08005554782"
              className="mt-6 w-full btn-primary justify-center text-xs py-3"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              Call Us Now
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono-brand text-gray-700 text-[10px] tracking-widest">
            © {currentYear} IRONFORGE GYM. ALL RIGHTS RESERVED. LOWER PAREL, MUMBAI.
          </p>
          <p className="font-mono-brand text-gray-700 text-[10px] italic tracking-wider">
            "WHERE IRON MEETS AMBITION."
          </p>
        </div>
      </div>
    </footer>
  )
}
