const WA_NUMBER = '918005554782'

function whatsappLink(planName) {
  const msg = encodeURIComponent(
    `Hi! I'm interested in the ${planName} at Ironforge Gym. Please share details.`
  )
  return `https://wa.me/${WA_NUMBER}?text=${msg}`
}

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

export const plansData = [
  {
    name: 'Day Pass',
    price: 'Walk-In',
    period: 'single visit',
    highlight: false,
    features: [
      'Full gym access',
      'Cardio & weights area',
      'Locker room access',
      'Floor trainer available',
    ],
    cta: 'Enquire via WhatsApp',
  },
  {
    name: 'Monthly',
    price: 'Most Popular',
    period: '30 days unlimited',
    highlight: true,
    features: [
      'Unlimited gym access',
      'All equipment included',
      'Nutrition consultation',
      'Progress tracking',
      'Group classes access',
    ],
    cta: 'Get Monthly Plan',
  },
  {
    name: 'Annual',
    price: 'Best Value',
    period: '365 days unlimited',
    highlight: false,
    features: [
      'Unlimited gym access',
      'Personal training sessions',
      'Custom diet & workout plan',
      'Physiotherapy support',
      'Priority booking',
      'All group classes',
    ],
    cta: 'Get Annual Plan',
  },
]

export default function Membership() {
  return (
    <section id="membership" className="py-28 bg-charcoal-mid relative overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-subtitle">Membership Options</p>
          <h2 className="section-title mb-4">
            Plans Built For <span className="text-brand">Every</span>
            <br />
            Athlete.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            No lock-ins. No hidden fees. Just a commitment to your transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-center">
          {plansData.map((plan) => (
            <div
              key={plan.name}
              className={`relative overflow-hidden transition-all duration-300 hover:-translate-y-2 p-8 ${
                plan.highlight
                  ? 'bg-brand scale-105 shadow-2xl shadow-brand/20'
                  : 'bg-surface border border-white/8 hover:border-brand/30'
              }`}
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
            >
              {plan.highlight && (
                <div className="absolute top-4 right-4 bg-charcoal-dark text-brand font-mono-brand text-[9px] font-bold uppercase tracking-widest px-2.5 py-1"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 4px) 0, 100% 4px, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}>
                  Popular
                </div>
              )}

              <div className={`font-mono-brand text-[10px] uppercase tracking-[0.3em] mb-2 ${plan.highlight ? 'text-white/60' : 'text-brand'}`}>
                {plan.period}
              </div>
              <h3 className="font-display font-black text-4xl tracking-wider mb-1 text-white">
                {plan.name}
              </h3>
              <div className={`font-mono-brand text-xs mb-7 font-bold ${plan.highlight ? 'text-white/80' : 'text-gray-500'}`}>
                {plan.price}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div className={`w-4 h-4 flex-shrink-0 flex items-center justify-center ${plan.highlight ? 'bg-white/20' : 'bg-brand/20'}`}
                      style={{ clipPath: 'polygon(0 0, calc(100% - 3px) 0, 100% 3px, 100% 100%, 3px 100%, 0 calc(100% - 3px))' }}>
                      <svg className={`w-2.5 h-2.5 ${plan.highlight ? 'text-white' : 'text-brand'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={`text-sm font-medium ${plan.highlight ? 'text-white/90' : 'text-gray-300'}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(plan.name)}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full flex items-center justify-center gap-2 font-mono-brand font-bold py-3.5 uppercase tracking-widest text-xs transition-all duration-200 ${
                  plan.highlight
                    ? 'bg-charcoal-dark text-white hover:bg-black'
                    : 'border-2 border-green-500/50 text-green-400 hover:bg-green-500 hover:text-white'
                }`}
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
              >
                <WhatsAppIcon />
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 font-mono-brand text-[10px] tracking-widest mt-10 uppercase">
          Prefer to call?{' '}
          <a href="tel:08005554782" className="text-brand hover:underline">
            0800 555 4782
          </a>{' '}
          — or message us on{' '}
          <a
            href={`https://wa.me/${WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 hover:underline"
          >
            WhatsApp
          </a>.
        </p>
      </div>
    </section>
  )
}
