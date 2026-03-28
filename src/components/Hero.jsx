import { Link } from 'react-router-dom'

const stats = [
  { value: '4.9★', label: 'Google Rating' },
  { value: '5AM', label: 'Opens Daily' },
  { value: '11PM', label: 'Closes Daily' },
  { value: '8+', label: 'Programs' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal-dark">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')` }}
      />
      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-dark via-charcoal-dark/85 to-charcoal-dark/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-transparent to-transparent" />
      <div className="absolute inset-0 bg-grid" />

      {/* Accent lines */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-brand to-transparent opacity-60" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

      {/* Orange glow blob */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 flex flex-col items-start">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 border border-brand/30 bg-brand/8 px-4 py-2 mb-10 animate-fade-in-up"
          style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}>
          <div className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
          <span className="font-mono-brand text-brand text-[10px] font-bold uppercase tracking-[0.35em]">
            Mumbai's Premier Iron Temple
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-black text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] uppercase leading-none mb-6 text-shadow animate-slide-in"
          style={{ animationDelay: '0.1s' }}>
          <span className="text-white">FORGE</span>
          <br />
          <span className="text-brand">YOUR</span>
          <br />
          <span className="text-white">LEGEND.</span>
        </h1>

        <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light"
          style={{ animationDelay: '0.2s' }}>
          World-class equipment, elite coaching, and a community that pushes you beyond your limits.
          Mumbai's most results-driven gym since 2018.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <Link to="/membership" className="btn-primary text-base">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Start Your Transformation
          </Link>
          <a href="tel:08005554782" className="btn-outline text-base">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            0800 555 4782
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col relative">
              {i > 0 && <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-px h-8 bg-white/10" />}
              <span className="font-display font-black text-4xl text-brand tracking-wide">{stat.value}</span>
              <span className="font-mono-brand text-gray-500 text-[9px] uppercase tracking-[0.25em] mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-gray-600">
        <span className="font-mono-brand text-[9px] uppercase tracking-[0.3em] rotate-90 mb-4">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-brand/50 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
