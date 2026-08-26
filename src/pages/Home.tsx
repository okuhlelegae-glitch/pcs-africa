import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Users, Globe, Calendar, ChevronRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import GoldDivider from '../components/ui/GoldDivider'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const pillars = [
  {
    icon: BookOpen,
    title: 'Leadership Development',
    description: 'Equipping emerging leaders with the knowledge, skills, and networks to drive meaningful change across Southern Africa.',
  },
  {
    icon: Users,
    title: 'Civic Engagement',
    description: 'Fostering active citizenship and governance awareness through immersive programs and experiential learning.',
  },
  {
    icon: Globe,
    title: 'Pan-African Networks',
    description: 'Building enduring connections between alumni, institutions, and communities across the continent and beyond.',
  },
]

const upcomingEvents = [
  {
    date: '15 Mar 2026',
    category: 'Summit',
    title: 'Annual Leadership Summit 2026',
    description: 'Three days of keynote addresses, workshops, and networking with regional leaders.',
  },
  {
    date: '22 Apr 2026',
    category: 'Workshop',
    title: 'Youth Governance Workshop',
    description: 'Interactive sessions on public policy and community leadership for young professionals.',
  },
  {
    date: '10 May 2026',
    category: 'Alumni',
    title: 'Alumni Reunion & Awards Gala',
    description: 'Celebrating two decades of impact and recognising outstanding alumni achievements.',
  },
]

const latestInsights = [
  {
    category: 'Leadership',
    title: 'The Future of Youth Leadership in Southern Africa',
    excerpt: 'How emerging leaders are reshaping governance and community development across the region.',
  },
  {
    category: 'Governance',
    title: 'Lessons from the Presidential Classroom Model',
    excerpt: 'Two decades of adapting the US-based leadership framework for African contexts.',
  },
  {
    category: 'Alumni Spotlight',
    title: 'From Classroom to Cabinet: Alumni Making an Impact',
    excerpt: 'Meet the graduates who have gone on to shape policy and lead institutions.',
  },
]

export default function Home() {
  return (
    <>
      <HeroSection
        title="Shaping Tomorrow's Leaders Today"
        subtitle="Presidential Classroom Southern Africa empowers youth and alumni across the region through transformative leadership development programs — rooted in two decades of impact."
        ctaText="Explore Our Programs"
        ctaLink="/programs"
        secondaryCtaText="Learn About Us"
        secondaryCtaLink="/about"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Our Mission"
              subtitle="We develop leaders who shape the future of Southern Africa through governance, civic engagement, and purposeful action."
            />
          </FadeIn>
          <FadeIn delay={200}>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-navy/70 text-lg leading-relaxed mb-6">
                Founded by alumni of the Presidential Classroom program in Washington DC, PCS Africa has spent two decades nurturing the next generation of leaders across the Southern African region. As a non-profit company in the educational sector, we are committed to building capacity, fostering connections, and inspiring a legacy of impact.
              </p>
              <Link to="/about" className="inline-flex items-center text-gold-dark font-medium hover:text-gold transition-colors group">
                Read our full story
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <GoldDivider className="px-6 -mt-px" />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Our Pillars"
              subtitle="Three interconnected areas of focus drive everything we do."
            />
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {pillars.map((pillar, i) => (
              <FadeIn key={pillar.title} delay={i * 150}>
                <div className="group text-center p-8 rounded-sm bg-ivory border border-gold/10 hover:border-gold/25 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5">
                  <div className="h-14 w-14 mx-auto mb-6 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <pillar.icon className="h-6 w-6 text-navy" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-navy mb-3">{pillar.title}</h3>
                  <p className="text-navy/60 text-sm leading-relaxed">{pillar.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Upcoming Events"
              subtitle="Join us at our upcoming gatherings of leaders, changemakers, and ideas."
              light
            />
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {upcomingEvents.map((event, i) => (
              <FadeIn key={event.title} delay={i * 150}>
                <Link to="/events" className="group block p-6 rounded-sm border border-gold/10 bg-navy-light/50 hover:border-gold/30 transition-all duration-300">
                  <div className="flex items-center gap-2 text-gold text-xs font-medium uppercase tracking-wider mb-3">
                    <Calendar className="h-3.5 w-3.5" />
                    {event.date}
                  </div>
                  <span className="inline-block text-[10px] uppercase tracking-widest text-cream/40 border border-cream/15 px-2 py-0.5 rounded-sm mb-3">
                    {event.category}
                  </span>
                  <h3 className="font-serif text-cream text-lg font-semibold mb-2 group-hover:text-gold transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-cream/50 text-sm leading-relaxed">{event.description}</p>
                </Link>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={450}>
            <div className="text-center mt-12">
              <Link to="/events" className="inline-flex items-center text-gold text-sm font-medium hover:text-gold-light transition-colors group">
                View all events
                <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Latest Insights"
              subtitle="Perspectives on leadership, governance, and youth development."
            />
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {latestInsights.map((item, i) => (
              <FadeIn key={item.title} delay={i * 150}>
                <Link to="/blog" className="group block">
                  <div className="aspect-[16/10] rounded-sm bg-navy/5 mb-4 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-navy/10 to-gold/10 group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-gold-dark font-medium">{item.category}</span>
                  <h3 className="font-serif text-navy text-lg font-semibold mt-1 mb-2 group-hover:text-gold-dark transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-navy/55 text-sm leading-relaxed">{item.excerpt}</p>
                </Link>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={450}>
            <div className="text-center mt-12">
              <Link to="/blog" className="inline-flex items-center text-gold-dark text-sm font-medium hover:text-gold transition-colors group">
                Read all insights
                <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy-light/20 to-navy" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl text-cream font-semibold mb-4">
              Ready to Make an Impact?
            </h2>
            <p className="text-cream/60 text-lg mb-8 max-w-2xl mx-auto">
              Whether you are a prospective student, an alumni looking to reconnect, or a potential partner — we would love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all duration-300 text-sm tracking-wide uppercase">
                Get in Touch
              </Link>
              <Link to="/store" className="inline-flex items-center px-8 py-3.5 border border-gold/40 text-gold font-medium rounded-sm hover:bg-gold/10 transition-all duration-300 text-sm tracking-wide uppercase">
                Visit Our Store
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
