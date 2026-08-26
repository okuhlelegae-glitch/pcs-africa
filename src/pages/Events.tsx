import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const events = [
  {
    id: 1,
    date: '15–17 Mar 2026',
    time: '09:00 – 17:00',
    location: 'Sandton Convention Centre, Johannesburg',
    category: 'Summit',
    title: 'Annual Leadership Summit 2026',
    description: 'Three days of keynote addresses, panel discussions, workshops, and networking with over 500 leaders from across Southern Africa.',
    status: 'upcoming',
  },
  {
    id: 2,
    date: '22 Apr 2026',
    time: '10:00 – 16:00',
    location: 'University of Pretoria, Hatfield Campus',
    category: 'Workshop',
    title: 'Youth Governance Workshop',
    description: 'Interactive sessions on public policy, community leadership, and civic engagement for young professionals aged 18–30.',
    status: 'upcoming',
  },
  {
    id: 3,
    date: '10 May 2026',
    time: '18:00 – 22:00',
    location: 'SunBet Arena, Pretoria',
    category: 'Gala',
    title: 'Alumni Reunion & Awards Gala',
    description: 'Celebrating two decades of impact, recognising outstanding alumni achievements, and reconnecting with fellow graduates.',
    status: 'upcoming',
  },
  {
    id: 4,
    date: '14–16 Jun 2026',
    time: '09:00 – 17:00',
    location: 'Cape Town International Convention Centre',
    category: 'Conference',
    title: 'Governance & Development Conference',
    description: 'A cross-sector conference bringing together government officials, academics, and civil society leaders to discuss governance challenges.',
    status: 'upcoming',
  },
  {
    id: 5,
    date: '28 Aug 2026',
    time: '09:00 – 15:00',
    location: 'Harare International Conference Centre',
    category: 'Workshop',
    title: 'Regional Alumni Leadership Workshop',
    description: 'A one-day intensive workshop for alumni in the SADC region focused on advanced leadership skills and cross-border collaboration.',
    status: 'upcoming',
  },
  {
    id: 6,
    date: '12 Nov 2026',
    time: '10:00 – 16:00',
    location: 'Gaborone International Conference Centre',
    category: 'Youth',
    title: 'Youth Parliament Session 2026',
    description: 'The annual Youth Parliament brings together young delegates from across Southern Africa to debate policy and simulate parliamentary proceedings.',
    status: 'upcoming',
  },
]

const categoryColors: Record<string, string> = {
  Summit: 'bg-gold/15 text-gold-dark',
  Workshop: 'bg-navy/10 text-navy',
  Gala: 'bg-gold/20 text-gold-dark',
  Conference: 'bg-navy/8 text-navy-light',
  Youth: 'bg-gold/10 text-bronze',
}

export default function Events() {
  return (
    <>
      <HeroSection
        title="Events"
        subtitle="Convenings that bring together leaders, changemakers, and ideas across Southern Africa."
        minHeight="min-h-[55vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Upcoming Events"
              subtitle="Join us at our upcoming gatherings and be part of the conversation."
            />
          </FadeIn>

          <div className="space-y-6">
            {events.map((event, i) => (
              <FadeIn key={event.id} delay={i * 80}>
                <div className="group grid md:grid-cols-[1fr_2fr_auto] gap-6 p-6 lg:p-8 rounded-sm bg-ivory border border-gold/10 hover:border-gold/25 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5">
                  <div>
                    <span className={`inline-block text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 rounded-sm mb-3 ${categoryColors[event.category] || 'bg-navy/10 text-navy'}`}>
                      {event.category}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-navy/50 mb-1">
                      <Calendar className="h-3.5 w-3.5 text-gold/60" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-navy/50 mb-1">
                      <Clock className="h-3.5 w-3.5 text-gold/60" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-navy/50">
                      <MapPin className="h-3.5 w-3.5 text-gold/60" />
                      {event.location}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-semibold text-navy mb-2 group-hover:text-gold-dark transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm text-navy/55 leading-relaxed">{event.description}</p>
                  </div>

                  <div className="flex items-start">
                    <a href="/contact" className="inline-flex items-center text-gold-dark text-sm font-medium hover:text-gold transition-colors group/btn whitespace-nowrap">
                      Register
                      <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
