import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface HeroSectionProps {
  title: string
  subtitle?: string
  ctaText?: string
  ctaLink?: string
  secondaryCtaText?: string
  secondaryCtaLink?: string
  children?: ReactNode
  className?: string
  minHeight?: string
}

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaLink = '/',
  secondaryCtaText,
  secondaryCtaLink = '/',
  children,
  className = '',
  minHeight = 'min-h-[85vh]',
}: HeroSectionProps) {
  return (
    <section className={`relative ${minHeight} flex items-center overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-navy" />
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-navy-light/90" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full py-24">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-[1.1] tracking-tight mb-6 animate-fade-in-up text-balance">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-cream/75 max-w-xl mb-10 animate-fade-in-up animate-delay-200 leading-relaxed" style={{ opacity: 0, animationFillMode: 'forwards' }}>
              {subtitle}
            </p>
          )}
          {(ctaText || secondaryCtaText) && (
            <div className="flex flex-wrap gap-4 animate-fade-in-up animate-delay-300" style={{ opacity: 0, animationFillMode: 'forwards' }}>
              {ctaText && (
                <Link
                  to={ctaLink}
                  className="inline-flex items-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all duration-300 text-sm tracking-wide uppercase"
                >
                  {ctaText}
                </Link>
              )}
              {secondaryCtaText && (
                <Link
                  to={secondaryCtaLink}
                  className="inline-flex items-center px-8 py-3.5 border border-gold/40 text-gold font-medium rounded-sm hover:bg-gold/10 transition-all duration-300 text-sm tracking-wide uppercase"
                >
                  {secondaryCtaText}
                </Link>
              )}
            </div>
          )}
        </div>
        {children}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  )
}
