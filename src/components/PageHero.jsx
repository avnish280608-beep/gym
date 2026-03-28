export default function PageHero({ subtitle, title, titleAccent, description, bgImage }) {
  return (
    <section className="relative pt-40 pb-24 bg-charcoal-dark overflow-hidden">
      {/* Background */}
      {bgImage && (
        <>
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${bgImage}')` }} />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/90 via-charcoal-dark/85 to-charcoal-dark" />
        </>
      )}
      <div className="absolute inset-0 bg-grid" />

      {/* Decorative elements */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-brand to-transparent opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="inline-flex items-center gap-3 border border-brand/30 bg-brand/8 px-4 py-1.5 mb-6"
          style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))' }}>
          <div className="w-1.5 h-1.5 bg-brand rounded-full" />
          <span className="font-mono-brand text-brand text-[10px] font-bold uppercase tracking-[0.35em]">{subtitle}</span>
        </div>
        <h1 className="font-display font-black text-6xl md:text-7xl lg:text-8xl uppercase tracking-wide text-white leading-tight mb-6">
          {title}{' '}
          {titleAccent && <span className="text-brand">{titleAccent}</span>}
        </h1>
        {description && (
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">{description}</p>
        )}
      </div>

      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
    </section>
  )
}
