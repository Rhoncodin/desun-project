export default function SectionTitle({ eyebrow, title, subtitle, center = false, onDark = false }) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span
          className="inline-block text-[#E8A000] text-sm font-semibold tracking-[0.2em] uppercase mb-4"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-5xl md:text-6xl font-bold leading-tight uppercase ${onDark ? 'text-white' : 'text-[#0F1F3D]'}`}
        style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: '-0.01em' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-6 text-xl max-w-2xl leading-relaxed ${center ? 'mx-auto' : ''} ${onDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
