export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
}: {
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  light?: boolean
}) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <h2
        className={`font-serif text-3xl md:text-4xl font-semibold tracking-tight mb-4 ${
          light ? 'text-cream' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${
          light ? 'text-cream/70' : 'text-navy/60'
        }`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-6 h-0.5 w-16 gold-gradient rounded-full ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  )
}
