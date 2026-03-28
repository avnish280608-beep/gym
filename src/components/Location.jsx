export default function Location() {
  const mapsQuery = 'Unit+7+IronWorks+Complex+Lower+Parel+Mumbai+Maharashtra+400013'

  return (
    <section id="location" className="py-28 bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div>
            <p className="section-subtitle">Find Us</p>
            <h2 className="section-title mb-8">
              Visit <span className="text-brand">Ironforge</span>
              <br />
              In Mumbai.
            </h2>

            <div className="space-y-4">
              {/* Address */}
              <div className="bg-surface border border-white/8 p-5 flex items-start gap-4 hover:border-brand/30 transition-all duration-300"
                style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}>
                <div className="w-10 h-10 bg-brand/10 border border-brand/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-brand"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-mono-brand text-[9px] text-gray-600 uppercase tracking-[0.3em] mb-1">Address</p>
                  <p className="text-white text-sm leading-relaxed">
                    Unit 7, IronWorks Complex,<br />
                    Lower Parel, Mumbai,<br />
                    Maharashtra 400013
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-surface border border-white/8 p-5 flex items-start gap-4 hover:border-brand/30 transition-all duration-300"
                style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}>
                <div className="w-10 h-10 bg-orange-electric/10 border border-orange-electric/20 flex items-center justify-center flex-shrink-0 text-orange-electric"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-mono-brand text-[9px] text-gray-600 uppercase tracking-[0.3em] mb-2">Opening Hours</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider">Opens</p>
                      <p className="text-white font-display font-black text-2xl tracking-wider">5:00 AM</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider">Closes</p>
                      <p className="text-white font-display font-black text-2xl tracking-wider">11:00 PM</p>
                    </div>
                  </div>
                  <p className="text-green-400 font-mono-brand text-[9px] mt-2 flex items-center gap-1.5 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block animate-pulse" />
                    Open 7 days a week
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="bg-surface border border-white/8 p-5 flex items-start gap-4 hover:border-brand/30 transition-all duration-300"
                style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}>
                <div className="w-10 h-10 bg-brand/10 border border-brand/20 flex items-center justify-center flex-shrink-0 text-brand"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                  </svg>
                </div>
                <div>
                  <p className="font-mono-brand text-[9px] text-gray-600 uppercase tracking-[0.3em] mb-1">Contact</p>
                  <a
                    href="tel:08005554782"
                    className="text-white font-display font-black text-3xl tracking-wider hover:text-brand transition-colors"
                  >
                    0800 555 4782
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a href="tel:08005554782" className="btn-primary flex-1 justify-center text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
                Call Now
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1 justify-center text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>

          {/* Right: Map */}
          <div className="overflow-hidden border border-brand/20 h-[500px] relative"
            style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}>
            <iframe
              title="Ironforge Gym Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.0879870!2d72.8296!3d18.9969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cef8fc7c5c5f%3A0x65b0c9d5e0d60a8e!2sLower+Parel%2C+Mumbai%2C+Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.7) brightness(0.8)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
              <div className="bg-brand text-white font-mono-brand text-[10px] font-bold uppercase tracking-widest px-4 py-2 shadow-lg shadow-brand/40"
                style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}>
                Ironforge Gym — Lower Parel, Mumbai
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
