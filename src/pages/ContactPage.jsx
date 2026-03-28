import PageHero from '../components/PageHero'
import Location from '../components/Location'

const contactCards = [
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
      </svg>
    ),
    label: 'Phone',
    value: '0800 555 4782',
    sub: 'Mon–Sun, 5AM–11PM',
    href: 'tel:08005554782',
    color: 'brand',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    label: 'WhatsApp',
    value: 'Message Us',
    sub: 'Fastest response',
    href: 'https://wa.me/918005554782',
    color: 'green-500',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@ironforge.gym',
    sub: 'We reply within 24hrs',
    href: 'mailto:hello@ironforge.gym',
    color: 'orange-electric',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Address',
    value: 'Unit 7, IronWorks Complex',
    sub: 'Lower Parel, Mumbai, MH 400013',
    href: 'https://maps.google.com',
    color: 'brand',
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        subtitle="Get in Touch"
        title="Contact"
        titleAccent="Ironforge"
        description="Ready to start your transformation? Reach out — our team is ready to answer your questions and get you started."
        bgImage="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1920&q=80"
      />

      {/* Contact Info Section */}
      <section className="py-24 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="section-subtitle">How to Reach Us</p>
            <h2 className="section-title mb-4">
              We're Here<br />
              <span className="text-brand">Every Day.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Walk in, call, or message — however you prefer to connect, we're ready to help you begin your fitness journey.
            </p>
          </div>

          {/* Contact cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contactCards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="bg-surface border border-white/8 hover:border-brand/40 p-6 transition-all duration-300 group hover:-translate-y-1 block"
                style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}
              >
                <div className="w-10 h-10 bg-brand/10 border border-brand/20 flex items-center justify-center mb-4 text-brand group-hover:bg-brand group-hover:text-white transition-all duration-300"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}>
                  {card.icon}
                </div>
                <div className="font-mono-brand text-[9px] text-gray-600 uppercase tracking-[0.3em] mb-1">{card.label}</div>
                <div className="text-white font-bold text-base mb-1 group-hover:text-brand transition-colors">{card.value}</div>
                <div className="text-gray-500 text-xs">{card.sub}</div>
              </a>
            ))}
          </div>

          {/* Hours + CTA split */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Hours table */}
            <div className="bg-surface border border-white/8 p-8"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}>
              <div className="font-mono-brand text-[10px] text-brand uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                <div className="w-4 h-px bg-brand" />
                Opening Hours
              </div>
              <div className="space-y-3">
                {[
                  { day: 'Monday – Friday', time: '5:00 AM – 11:00 PM' },
                  { day: 'Saturday', time: '5:00 AM – 10:00 PM' },
                  { day: 'Sunday', time: '7:00 AM – 9:00 PM' },
                  { day: 'Public Holidays', time: '8:00 AM – 8:00 PM' },
                ].map((row) => (
                  <div key={row.day} className="flex justify-between items-center border-b border-white/5 pb-3">
                    <span className="text-gray-400 text-sm font-medium">{row.day}</span>
                    <span className="font-mono-brand text-brand text-xs font-bold">{row.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="font-mono-brand text-green-400 text-[10px] uppercase tracking-widest">Open Now</span>
              </div>
            </div>

            {/* CTA card */}
            <div className="relative bg-brand overflow-hidden p-8 flex flex-col justify-between"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}>
              <div className="absolute inset-0 bg-grid-sm opacity-20" />
              <div className="relative">
                <div className="font-display font-black text-5xl text-white/20 mb-4">FORGE</div>
                <h3 className="font-display font-black text-4xl text-white uppercase tracking-wider leading-tight mb-4">
                  Ready to Start<br />Your Journey?
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-8">
                  Drop in for a free tour and trial session. No commitment required — just show up and experience Ironforge for yourself.
                </p>
              </div>
              <div className="relative flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:08005554782"
                  className="flex-1 flex items-center justify-center gap-2 bg-charcoal-dark text-white font-mono-brand font-bold px-6 py-3.5 uppercase tracking-widest text-xs hover:bg-black transition-colors duration-200"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                  </svg>
                  Call Now
                </a>
                <a
                  href="https://wa.me/918005554782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-white text-brand font-mono-brand font-bold px-6 py-3.5 uppercase tracking-widest text-xs hover:bg-gray-100 transition-colors duration-200"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Location />
    </>
  )
}
