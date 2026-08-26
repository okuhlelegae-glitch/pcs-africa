import { MapPin, Clock, ArrowRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const jobs = [
  {
    title: 'Programme Coordinator',
    location: 'Pretoria, South Africa',
    type: 'Full-time',
    description: 'Coordinate and manage PCS Africa leadership development programmes, including logistics, facilitator liaison, and participant engagement.',
  },
  {
    title: 'Communications Officer',
    location: 'Pretoria, South Africa',
    type: 'Full-time',
    description: 'Develop and execute communication strategies across digital platforms, manage social media, and produce content for PCS Africa channels.',
  },
  {
    title: 'Research Associate',
    location: 'Remote / Hybrid',
    type: 'Contract',
    description: 'Conduct research on governance, leadership development, and youth policy across Southern Africa. Produce reports and policy briefs.',
  },
  {
    title: 'Events & Logistics Assistant',
    location: 'Pretoria, South Africa',
    type: 'Full-time',
    description: 'Support the planning and execution of PCS Africa events, summits, and workshops including venue management and participant coordination.',
  },
]

export default function Careers() {
  return (
    <>
      <HeroSection
        title="Careers"
        subtitle="Join our team and contribute to developing the next generation of Southern African leaders."
        minHeight="min-h-[55vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Current Openings"
              subtitle="We are always looking for passionate individuals who share our commitment to leadership development."
            />
          </FadeIn>

          <div className="space-y-6 mb-16">
            {jobs.map((job, i) => (
              <FadeIn key={job.title} delay={i * 80}>
                <div className="group p-6 lg:p-8 rounded-sm bg-ivory border border-gold/10 hover:border-gold/25 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-navy group-hover:text-gold-dark transition-colors mb-2">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-navy/50">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-gold/60" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-gold/60" />
                          {job.type}
                        </span>
                      </div>
                      <p className="text-sm text-navy/55 leading-relaxed mt-3 max-w-2xl">{job.description}</p>
                    </div>
                    <a href="#apply" className="inline-flex items-center text-gold-dark text-sm font-medium hover:text-gold transition-colors group/btn whitespace-nowrap">
                      Apply Now
                      <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={300}>
            <div id="apply" className="max-w-2xl mx-auto scroll-mt-24">
              <SectionHeading title="Submit Your Application" subtitle="Upload your CV and tell us about yourself." />
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all" placeholder="Enter your first name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all" placeholder="Enter your last name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Position</label>
                  <select className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all">
                    <option value="">Select a position</option>
                    {jobs.map((job) => (
                      <option key={job.title} value={job.title}>{job.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">CV / Resume</label>
                  <div className="border-2 border-dashed border-gold/20 rounded-sm p-8 text-center hover:border-gold/40 transition-colors cursor-pointer">
                    <p className="text-sm text-navy/40">Drag and drop your CV here, or click to browse</p>
                    <p className="text-xs text-navy/25 mt-1">PDF, DOC, or DOCX (max 5MB)</p>
                    <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Cover Letter (optional)</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all resize-none" placeholder="Tell us why you're interested in this role..." />
                </div>
                <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all text-sm tracking-wide uppercase">
                  Submit Application
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
