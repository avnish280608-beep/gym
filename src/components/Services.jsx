import { Link } from 'react-router-dom'

export const servicesData = [
  {
    id: 'strength',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    title: 'Strength & Powerlifting',
    badge: 'Signature',
    desc: 'Our flagship program. Olympic barbells, power racks, and periodized programming for maximum strength gains.',
    fullDesc: 'Our strength zone is equipped with Olympic barbells, power racks, dumbbells up to 60kg, and a full complement of cable machines. Coaches design periodized programs tailored to your current level.',
    color: 'from-brand/15 to-brand/5',
    border: 'border-brand/40',
    tag: 'bg-brand text-white',
  },
  {
    id: 'bodybuilding',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Bodybuilding & Hypertrophy',
    badge: 'Popular',
    desc: 'Isolation machines, cable stacks, and expert programming for muscle sculpting and aesthetic development.',
    fullDesc: 'Whether you\'re bulking or cutting, our bodybuilding zone has everything you need for complete muscle development.',
    color: 'from-orange-electric/15 to-orange-electric/5',
    border: 'border-orange-electric/40',
    tag: 'bg-orange-electric text-white',
  },
  {
    id: 'cardio',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Cardio & Fat Loss',
    badge: null,
    desc: 'Commercial-grade treadmills, bikes, and rowers. Structured HIIT programs that torch calories efficiently.',
    fullDesc: 'Our cardio suite features commercial-grade treadmills, ellipticals, stationary bikes, and rowing machines.',
    color: 'from-white/5 to-transparent',
    border: 'border-white/10',
    tag: null,
  },
  {
    id: 'personal-training',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: 'Personal Training',
    badge: '1-on-1',
    desc: 'Fully customized 1-on-1 programs with our certified coaches. Nutrition planning and lifestyle coaching included.',
    fullDesc: 'Personal training at Ironforge means a dedicated coach, a fully customized program, and accountability every step of the way.',
    color: 'from-brand/10 to-transparent',
    border: 'border-brand/20',
    tag: 'bg-brand/20 text-brand border border-brand/30',
  },
  {
    id: 'functional',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
    title: 'Functional Fitness',
    badge: null,
    desc: 'Movement-based training that builds real-world strength. Kettlebells, battle ropes, and sled work.',
    fullDesc: 'Functional fitness develops strength that transfers to life and sport. Our functional zone is purpose-built for movement mastery.',
    color: 'from-white/5 to-transparent',
    border: 'border-white/10',
    tag: null,
  },
  {
    id: 'group',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Group Classes',
    badge: 'Community',
    desc: 'High-energy group sessions led by certified instructors. HIIT, CrossFit-style, and aerobics classes daily.',
    fullDesc: 'Our group classes are the heartbeat of the Ironforge community. Challenging all fitness levels, coached by certified instructors.',
    color: 'from-orange-electric/10 to-transparent',
    border: 'border-orange-electric/20',
    tag: 'bg-orange-electric/20 text-orange-electric border border-orange-electric/30',
  },
]

export default function Services({ preview = false }) {
  const displayed = preview ? servicesData.slice(0, 3) : servicesData

  return (
    <section id="services" className="py-28 bg-charcoal-mid relative overflow-hidden">
      <div className="absolute inset-0 bg-grid" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-subtitle">What We Offer</p>
          <h2 className="section-title mb-4">
            Elite <span className="text-brand">Programs</span> Built
            <br />
            For Results.
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {preview
              ? 'Six world-class programs engineered to maximize your potential.'
              : 'Six world-class programs engineered to push your limits, refine your form, and deliver measurable results.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((s, i) => (
            <div
              key={s.id}
              className={`relative bg-gradient-to-br ${s.color} border ${s.border} p-7 hover:-translate-y-1 transition-all duration-300 group`}
              style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
            >
              <span className="absolute top-4 left-4 font-display font-black text-5xl text-white/5 group-hover:text-brand/10 transition-colors duration-300">
                0{i + 1}
              </span>
              {s.badge && (
                <span className={`absolute top-5 right-5 font-mono-brand text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 ${s.tag}`}
                  style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}>
                  {s.badge}
                </span>
              )}
              <div className="text-brand mb-5 mt-6 group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-3 leading-tight">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-14 flex flex-col sm:flex-row gap-4 justify-center">
          {preview ? (
            <Link to="/services" className="btn-outline text-base">
              View All Programs
            </Link>
          ) : null}
          <a href="tel:08005554782" className="btn-primary text-base">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            Book a Free Trial
          </a>
        </div>
      </div>
    </section>
  )
}
