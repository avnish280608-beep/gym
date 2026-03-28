const highlights = [
  { icon: '🏋️', label: 'Premium Equipment', desc: 'Commercial-grade machines & free weights' },
  { icon: '❄️', label: 'Industrial A/C', desc: 'High-performance training environment' },
  { icon: '👤', label: 'Head Coach', desc: 'Vikram Rathore, 12+ yrs elite coaching' },
  { icon: '🎯', label: 'Results-Driven', desc: 'Personalized programs, measurable gains' },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-electric/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden h-72 relative"
                style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
                <img
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80"
                  alt="Ironforge Gym equipment"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="font-mono-brand text-[9px] text-brand uppercase tracking-[0.3em] bg-charcoal-dark/80 px-3 py-1">Est. 2018 · Mumbai</span>
                </div>
              </div>
              <div className="overflow-hidden h-48 relative"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}>
                <img
                  src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80"
                  alt="Personal training at Ironforge"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="overflow-hidden h-48 relative"
                style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
                <img
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80"
                  alt="Cardio zone at Ironforge"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Rating badge */}
            <div className="absolute -bottom-4 -right-4 bg-surface border border-brand/30 px-6 py-4 glow-brand"
              style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}>
              <div className="font-display font-black text-5xl text-brand leading-none">4.9</div>
              <div className="flex gap-0.5 my-1">
                {[1,2,3,4,5].map((i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <div className="font-mono-brand text-gray-500 text-[9px] uppercase tracking-[0.3em]">Google Rating</div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <p className="section-subtitle">About Ironforge</p>
            <h2 className="section-title mb-6">
              Built for
              <span className="text-brand"> Results.</span>
              <br />
              Driven by
              <span className="text-orange-electric"> Iron.</span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Founded and led by Head Coach <strong className="text-white">Vikram Rathore</strong>,
              Ironforge Gym is Mumbai's most elite strength and conditioning facility, located in the heart of Lower Parel.
              Rated <strong className="text-brand">4.9 stars</strong> for our relentless commitment to excellence.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              We built Ironforge for athletes who refuse to settle. Our{' '}
              <strong className="text-white">industrial-grade facility</strong> features purpose-built training floors,
              premium equipment, and coaches who treat your goals as their own. Whether you're a beginner or a competitor —
              this is where champions are made.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item.label} className="bg-surface border border-white/8 p-4 hover:border-brand/30 transition-all duration-300"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}>
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-white font-semibold text-sm">{item.label}</div>
                  <div className="text-gray-500 text-xs mt-1">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
