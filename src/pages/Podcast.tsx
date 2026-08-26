import { Play, Headphones, Video, Radio, ExternalLink } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const episodes = [
  {
    type: 'podcast',
    title: 'Voices of Leadership: Season 3, Episode 1',
    description: 'Dr Nomsa Khumalo discusses the evolving landscape of leadership development in Southern Africa.',
    duration: '42 min',
  },
  {
    type: 'video',
    title: 'Annual Summit 2025 — Keynote Highlights',
    description: 'A compilation of the most inspiring moments from our 2025 Annual Leadership Summit.',
    duration: '18 min',
  },
  {
    type: 'podcast',
    title: 'Voices of Leadership: Season 2, Episode 5',
    description: 'Alumni spotlight: From PCS Africa to the corridors of power — how the program shaped a career in public service.',
    duration: '35 min',
  },
  {
    type: 'radio',
    title: 'SABC Radio Interview — Youth Leadership',
    description: 'PCS Africa Executive Director speaks on national radio about the importance of investing in youth leadership.',
    duration: '25 min',
  },
  {
    type: 'video',
    title: 'Youth Parliament 2025 — Full Session',
    description: 'Watch the full recording of the 2025 Youth Parliament session, featuring young delegates from across the region.',
    duration: '2h 15min',
  },
  {
    type: 'podcast',
    title: 'Voices of Leadership: Season 2, Episode 3',
    description: 'The role of alumni networks in sustaining leadership development and cross-border collaboration.',
    duration: '38 min',
  },
]

const typeIcons: Record<string, typeof Play> = {
  podcast: Headphones,
  video: Video,
  radio: Radio,
}

const typeColors: Record<string, string> = {
  podcast: 'bg-gold/15 text-gold-dark',
  video: 'bg-navy/10 text-navy',
  radio: 'bg-gold/10 text-bronze',
}

export default function Podcast() {
  return (
    <>
      <HeroSection
        title="Podcast & Media"
        subtitle="Listen, watch, and learn from our library of interviews, discussions, and recorded events."
        minHeight="min-h-[55vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Featured Content"
              subtitle="Our latest episodes, videos, and recordings from across the PCS Africa media landscape."
            />
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {episodes.map((episode, i) => {
              const Icon = typeIcons[episode.type]
              return (
                <FadeIn key={episode.title} delay={i * 80}>
                  <div className="group h-full flex flex-col p-6 rounded-sm bg-ivory border border-gold/10 hover:border-gold/25 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 rounded-sm ${typeColors[episode.type]}`}>
                        <Icon className="h-3 w-3" />
                        {episode.type}
                      </span>
                      <span className="text-xs text-navy/40">{episode.duration}</span>
                    </div>

                    <div className="w-full aspect-[16/9] rounded-sm bg-navy/5 mb-4 flex items-center justify-center group-hover:bg-navy/8 transition-colors">
                      <div className="h-12 w-12 rounded-full gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="h-5 w-5 text-navy ml-0.5" />
                      </div>
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-navy mb-2 group-hover:text-gold-dark transition-colors">
                      {episode.title}
                    </h3>
                    <p className="text-sm text-navy/55 leading-relaxed flex-1">{episode.description}</p>

                    <button className="mt-4 inline-flex items-center text-gold-dark text-sm font-medium hover:text-gold transition-colors group/btn">
                      Listen / Watch
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl text-cream font-semibold mb-4">Subscribe & Stay Connected</h2>
            <p className="text-cream/60 text-lg mb-8">
              Follow us on our social channels for the latest episodes, live shows, and exclusive content.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#" className="inline-flex items-center px-6 py-3 border border-gold/30 text-gold rounded-sm hover:bg-gold/10 transition-all text-sm">
                <Headphones className="h-4 w-4 mr-2" /> Podcast
              </a>
              <a href="#" className="inline-flex items-center px-6 py-3 border border-gold/30 text-gold rounded-sm hover:bg-gold/10 transition-all text-sm">
                <Video className="h-4 w-4 mr-2" /> YouTube
              </a>
              <a href="#" className="inline-flex items-center px-6 py-3 border border-gold/30 text-gold rounded-sm hover:bg-gold/10 transition-all text-sm">
                <Radio className="h-4 w-4 mr-2" /> Radio
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
