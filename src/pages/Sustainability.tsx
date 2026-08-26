import { Heart, ExternalLink } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const sponsors = [
  { name: 'Sponsor 1', tier: 'platinum' },
  { name: 'Sponsor 2', tier: 'platinum' },
  { name: 'Sponsor 3', tier: 'gold' },
  { name: 'Sponsor 4', tier: 'gold' },
  { name: 'Sponsor 5', tier: 'gold' },
  { name: 'Sponsor 6', tier: 'silver' },
  { name: 'Sponsor 7', tier: 'silver' },
  { name: 'Sponsor 8', tier: 'silver' },
  { name: 'Sponsor 9', tier: 'silver' },
  { name: 'Sponsor 10', tier: 'silver' },
]

const partners = [
  { name: 'Partner 1' },
  { name: 'Partner 2' },
  { name: 'Partner 3' },
  { name: 'Partner 4' },
  { name: 'Partner 5' },
  { name: 'Partner 6' },
]

const tierSizes: Record<string, string> = {
  platinum: 'w-36 h-20',
  gold: 'w-32 h-18',
  silver: 'w-28 h-16',
}

export default function Sustainability() {
  return (
    <>
      <HeroSection
        title="Sustainability & Partners"
        subtitle="Our work is made possible by the generous support of our sponsors and strategic partners."
        minHeight="min-h-[55vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Our Sponsors"
              subtitle="Platinum, Gold, and Silver sponsors who champion leadership development across Southern Africa."
            />
          </FadeIn>

          {(['platinum', 'gold', 'silver'] as const).map((tier) => (
            <FadeIn key={tier} delay={200}>
              <div className="mb-12">
                <h3 className="font-serif text-lg font-semibold text-navy text-center mb-6 capitalize">{tier} Sponsors</h3>
                <div className="flex flex-wrap justify-center gap-6">
                  {sponsors.filter(s => s.tier === tier).map((sponsor) => (
                    <div
                      key={sponsor.name}
                      className={`${tierSizes[tier]} rounded-sm border border-gold/15 bg-ivory flex items-center justify-center hover:border-gold/30 transition-all duration-300`}
                    >
                      <span className="text-sm text-navy/30 font-serif">{sponsor.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Strategic Partners"
              subtitle="Organisations that collaborate with us to amplify our impact."
            />
          </FadeIn>
          <div className="flex flex-wrap justify-center gap-8">
            {partners.map((partner, i) => (
              <FadeIn key={partner.name} delay={i * 80}>
                <div className="w-40 h-24 rounded-sm border border-gold/15 bg-ivory flex items-center justify-center hover:border-gold/30 transition-all duration-300">
                  <span className="text-sm text-navy/30 font-serif">{partner.name}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <FadeIn>
            <Heart className="h-10 w-10 text-gold mx-auto mb-4" />
            <h2 className="font-serif text-3xl text-cream font-semibold mb-4">Become a Sponsor or Partner</h2>
            <p className="text-cream/60 text-lg mb-8 max-w-2xl mx-auto">
              Partnering with PCS Africa means investing in the next generation of Southern African leaders. We offer meaningful visibility and alignment with a proven, impactful programme.
            </p>
            <a href="/contact" className="inline-flex items-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all text-sm tracking-wide uppercase">
              Get in Touch
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
