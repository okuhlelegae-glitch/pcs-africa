import { ArrowRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import GoldDivider from '../components/ui/GoldDivider'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const programs = [
  {
    id: 'leadership',
    title: 'Leadership Academy',
    tagline: 'Building Tomorrow\'s Leaders',
    description: 'Our flagship program draws on the Presidential Classroom model to provide an immersive leadership development experience. Participants engage with senior leaders from government, business, and civil society, gaining practical skills in governance, public speaking, negotiation, and strategic thinking.',
    features: ['12-week intensive program', 'Mentorship from senior leaders', 'Capstone project & presentation', 'Certificate of completion'],
  },
  {
    id: 'youth-parliament',
    title: 'Youth Parliament',
    tagline: 'Voices of the Future',
    description: 'The Youth Parliament brings together young people from across Southern Africa to simulate parliamentary proceedings, debate pressing policy issues, and develop a deeper understanding of democratic governance and civic responsibility.',
    features: ['Annual national assembly', 'Cross-border participation', 'Policy debate & resolution', 'Media & public speaking training'],
  },
  {
    id: 'governance',
    title: 'Governance Forum',
    tagline: 'Insights for Change',
    description: 'Our Governance Forum convenes practitioners, academics, and emerging leaders for deep-dive discussions on governance challenges and opportunities across the region. The forum produces actionable insights and policy recommendations.',
    features: ['Quarterly convenings', 'Policy research papers', 'Cross-sector dialogue', 'Annual governance report'],
  },
  {
    id: 'alumni',
    title: 'Alumni Network',
    tagline: 'Lifelong Connections',
    description: 'Our alumni network spans over 2,500 graduates across 15+ countries. The network provides ongoing professional development, networking events, mentorship opportunities, and a platform for collaborative impact across Southern Africa.',
    features: ['Annual reunion events', 'Mentorship matching', 'Professional development', 'Regional chapters'],
  },
]

export default function Programs() {
  return (
    <>
      <HeroSection
        title="What We Do"
        subtitle="Transformative leadership programs designed to develop the next generation of Southern African leaders."
        minHeight="min-h-[60vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Our Programs"
              subtitle="Four interconnected programs designed to develop leaders at every stage of their journey."
            />
          </FadeIn>

          <div className="space-y-16">
            {programs.map((program, i) => (
              <FadeIn key={program.id} delay={100}>
                <div id={program.id} className="scroll-mt-24 grid lg:grid-cols-5 gap-10 items-start">
                  <div className="lg:col-span-2">
                    <div className="aspect-[4/3] rounded-sm bg-navy/5 border border-gold/15 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-navy/8 to-gold/12 flex items-center justify-center">
                        <span className="font-serif text-5xl text-navy/10">{i + 1}</span>
                      </div>
                    </div>
                  </div>
                  <div className="lg:col-span-3">
                    <span className="text-[10px] uppercase tracking-widest text-gold-dark font-medium">{program.tagline}</span>
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-navy mt-1 mb-4">{program.title}</h3>
                    <p className="text-navy/65 leading-relaxed mb-6">{program.description}</p>
                    <div className="grid sm:grid-cols-2 gap-3 mb-6">
                      {program.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-navy/60">
                          <div className="h-1.5 w-1.5 rounded-full gold-gradient shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <a href="/contact" className="inline-flex items-center text-gold-dark font-medium text-sm hover:text-gold transition-colors group">
                      Enquire about this program
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
                {i < programs.length - 1 && <GoldDivider className="mt-16" />}
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl text-cream font-semibold mb-4">Ready to Begin Your Journey?</h2>
            <p className="text-cream/60 text-lg mb-8">Applications for the next cohort open soon. Register your interest today.</p>
            <a href="/contact" className="inline-flex items-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all text-sm tracking-wide uppercase">
              Register Interest
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
