import { Users, Award, BookOpen, Heart } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import GoldDivider from '../components/ui/GoldDivider'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const stats = [
  { value: '20+', label: 'Years of Impact', icon: Award },
  { value: '2 500+', label: 'Alumni Network', icon: Users },
  { value: '15+', label: 'Countries Reached', icon: BookOpen },
  { value: '100+', label: 'Programs Delivered', icon: Heart },
]

const founders = [
  { name: 'Mr Tidimatso Molati', role: 'Co-Founder' },
  { name: 'Tebogo Ngema', role: 'Co-Founder' },
  { name: 'Duke Malan', role: 'Co-Founder' },
  { name: 'Lesiba Masoga', role: 'Co-Founder' },
]

export default function About() {
  return (
    <>
      <HeroSection
        title="About PCS Africa"
        subtitle="Two decades of developing leaders who shape Southern Africa's future."
        minHeight="min-h-[60vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <SectionHeading title="Our Story" align="left" />
              <div className="space-y-5 text-navy/70 leading-relaxed">
                <p>
                  Presidential Classroom Southern Africa (PCS Africa) was born from the vision of a group of Southern African alumni who participated in the prestigious Presidential Classroom program in Washington DC. Inspired by the transformative power of the experience, they set out to create a similar platform for developing leaders on the African continent.
                </p>
                <p>
                  Founded approximately two decades ago by Mr Tidimatso Molati, Tebogo Ngema, Duke Malan, Lesiba Masoga, and other passionate alumni, PCS Africa was established as a non-profit company in the educational sector. Under the distinguished patronage of General Jamangile and the PCS Africa collective, the organisation has grown into a respected institution for leadership development across Southern Africa.
                </p>
                <p>
                  Our programs draw on the proven Presidential Classroom model — immersive, experiential, and designed to build the next generation of leaders who are equipped to navigate complex governance landscapes, champion civic engagement, and create lasting impact in their communities.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="bg-ivory border border-gold/15 rounded-sm p-8">
                <h3 className="font-serif text-xl font-semibold text-navy mb-6">By the Numbers</h3>
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center p-4">
                      <stat.icon className="h-6 w-6 text-gold mx-auto mb-2" />
                      <div className="font-serif text-3xl font-bold text-navy mb-1">{stat.value}</div>
                      <div className="text-xs text-navy/50 uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <GoldDivider className="px-6" />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title="Our Founders" subtitle="The visionaries who established PCS Africa and continue to guide its mission." />
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {founders.map((person, i) => (
              <FadeIn key={person.name} delay={i * 100}>
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-navy/5 border border-gold/15 flex items-center justify-center">
                    <span className="font-serif text-2xl text-navy/30">
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-navy">{person.name}</h4>
                  <p className="text-sm text-gold-dark">{person.role}</p>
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
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <FadeIn>
            <SectionHeading title="Our Patron" light />
            <div className="max-w-2xl mx-auto">
              <p className="text-cream/70 text-lg leading-relaxed">
                Under the distinguished patronage of <strong className="text-cream">General Jamangile</strong>, PCS Africa has established itself as a beacon for leadership development in Southern Africa. The General's guidance and commitment to excellence continue to inspire our programs and the broader alumni community.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title="NPC Status" subtitle="Presidential Classroom Southern Africa is registered as a Non-Profit Company (NPC) in the educational sector, operating under South African law with a mandate to develop leaders across the region." />
          </FadeIn>
        </div>
      </section>
    </>
  )
}
