import { Link } from 'react-router-dom'
import { ChevronRight, Clock } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const posts = [
  {
    id: 1,
    category: 'Leadership',
    title: 'The Future of Youth Leadership in Southern Africa',
    excerpt: 'How emerging leaders are reshaping governance and community development across the region.',
    date: '12 Feb 2026',
    readTime: '6 min read',
  },
  {
    id: 2,
    category: 'Governance',
    title: 'Lessons from the Presidential Classroom Model',
    excerpt: 'Two decades of adapting the US-based leadership framework for African contexts.',
    date: '28 Jan 2026',
    readTime: '8 min read',
  },
  {
    id: 3,
    category: 'Alumni Spotlight',
    title: 'From Classroom to Cabinet: Alumni Making an Impact',
    excerpt: 'Meet the graduates who have gone on to shape policy and lead institutions across Southern Africa.',
    date: '15 Jan 2026',
    readTime: '5 min read',
  },
  {
    id: 4,
    category: 'Events',
    title: 'Recap: Annual Leadership Summit 2025',
    excerpt: 'Highlights, key takeaways, and memorable moments from our flagship annual gathering.',
    date: '20 Dec 2025',
    readTime: '7 min read',
  },
  {
    id: 5,
    category: 'Policy',
    title: 'Youth Participation in Democratic Governance: A Southern African Perspective',
    excerpt: 'An analysis of how young people are engaging with democratic processes in the region.',
    date: '5 Dec 2025',
    readTime: '10 min read',
  },
  {
    id: 6,
    category: 'Leadership',
    title: 'Building Resilient Communities Through Leadership Education',
    excerpt: 'How targeted leadership programs can strengthen communities and drive sustainable development.',
    date: '18 Nov 2025',
    readTime: '6 min read',
  },
  {
    id: 7,
    category: 'Alumni Spotlight',
    title: 'Alumni Spotlight: Leading Change in Rural Development',
    excerpt: 'One alumnus story of returning home and transforming agricultural practices through leadership.',
    date: '2 Nov 2025',
    readTime: '4 min read',
  },
  {
    id: 8,
    category: 'Governance',
    title: 'Cross-Border Governance Challenges in the SADC Region',
    excerpt: 'Examining the governance complexities that transcend national boundaries in Southern Africa.',
    date: '20 Oct 2025',
    readTime: '9 min read',
  },
  {
    id: 9,
    category: 'Policy',
    title: 'Investing in Leadership: The ROI of Youth Development Programs',
    excerpt: 'Why investing in leadership development yields long-term economic and social returns.',
    date: '5 Oct 2025',
    readTime: '7 min read',
  },
]

const categoryColors: Record<string, string> = {
  Leadership: 'bg-gold/15 text-gold-dark',
  Governance: 'bg-navy/10 text-navy',
  'Alumni Spotlight': 'bg-gold/20 text-gold-dark',
  Events: 'bg-navy/8 text-navy-light',
  Policy: 'bg-gold/10 text-bronze',
}

export default function Blog() {
  return (
    <>
      <HeroSection
        title="Blog & Insights"
        subtitle="Perspectives on leadership, governance, and youth development from PCS Africa and our community."
        minHeight="min-h-[55vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Latest Articles"
              subtitle="Thought leadership, event recaps, alumni stories, and policy analysis."
            />
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post, i) => (
              <FadeIn key={post.id} delay={i * 80}>
                <Link to="/blog" className="group block h-full">
                  <div className="h-full flex flex-col p-6 rounded-sm bg-ivory border border-gold/10 hover:border-gold/25 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5">
                    <div className="aspect-[16/10] rounded-sm bg-navy/5 mb-4 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-navy/5 to-gold/10 group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 rounded-sm ${categoryColors[post.category] || 'bg-navy/10 text-navy'}`}>
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-navy/35">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-navy mb-2 group-hover:text-gold-dark transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-navy/55 leading-relaxed flex-1">{post.excerpt}</p>
                    <div className="mt-4 text-xs text-navy/30">{post.date}</div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={400}>
            <div className="text-center mt-12">
              <button className="inline-flex items-center text-gold-dark text-sm font-medium hover:text-gold transition-colors group">
                Load More Articles
                <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
