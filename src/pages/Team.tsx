import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const team = [
  { name: 'Dr Nomsa Khumalo', role: 'Executive Director', bio: 'A seasoned education leader with over 15 years of experience in program design and institutional development across Southern Africa.' },
  { name: 'Mr Sipho Dlamini', role: 'Head of Programs', bio: 'Former public sector leader passionate about designing experiential learning programs that bridge theory and practice.' },
  { name: 'Adv Lebo Mokoena', role: 'Legal & Governance', bio: 'An accomplished legal professional ensuring PCS Africa maintains the highest standards of governance and compliance.' },
  { name: 'Ms Zanele Mthethwa', role: 'Alumni Relations', bio: 'The heart of our alumni network, Zanele connects and engages over 2,500 graduates across 15+ countries.' },
  { name: 'Mr Thabo van Wyk', role: 'Finance & Operations', bio: 'An experienced operations professional ensuring the smooth running of all PCS Africa initiatives and financial stewardship.' },
  { name: 'Dr Aisha Patel', role: 'Research & Policy', bio: 'A policy researcher focused on governance, youth development, and the impact of leadership education in Africa.' },
  { name: 'Mr Mokgatla Sebata', role: 'Communications', bio: 'A communications specialist with a passion for storytelling and amplifying the voices of young African leaders.' },
  { name: 'Ms Fatima Abrahams', role: 'Partnerships & Development', bio: 'Building strategic alliances with corporates, government, and civil society to expand PCS Africa reach and impact.' },
]

export default function Team() {
  return (
    <>
      <HeroSection
        title="Our Team"
        subtitle="Dedicated professionals committed to developing the next generation of Southern African leaders."
        minHeight="min-h-[55vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Meet the People Behind PCS Africa"
              subtitle="A diverse team of professionals united by a shared commitment to leadership development and impact."
            />
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 80}>
                <div className="group">
                  <div className="aspect-[3/4] rounded-sm bg-navy/5 border border-gold/10 mb-4 overflow-hidden group-hover:border-gold/25 transition-all duration-300">
                    <div className="w-full h-full bg-gradient-to-br from-navy/5 to-gold/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                      <span className="font-serif text-4xl text-navy/15">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-navy group-hover:text-gold-dark transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-xs text-gold-dark uppercase tracking-wider mb-2">{member.role}</p>
                  <p className="text-sm text-navy/55 leading-relaxed">{member.bio}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-serif text-3xl text-cream font-semibold mb-4">Join Our Team</h2>
            <p className="text-cream/60 text-lg mb-8">
              We are always looking for passionate individuals to join our mission. Check out our current openings.
            </p>
            <a href="/careers" className="inline-flex items-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all text-sm tracking-wide uppercase">
              View Careers
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
