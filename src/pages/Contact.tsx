import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { FacebookIcon, YoutubeIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../components/ui/SocialIcons'
import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import HeroSection from '../components/ui/HeroSection'

const socialLinks = [
  { icon: FacebookIcon, label: 'Facebook', href: '#' },
  { icon: YoutubeIcon, label: 'YouTube', href: '#' },
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: '#' },
  { icon: TwitterIcon, label: 'X / Twitter', href: '#' },
]

export default function Contact() {
  return (
    <>
      <HeroSection
        title="Contact Us"
        subtitle="We would love to hear from you. Reach out with questions, partnership enquiries, or just to connect."
        minHeight="min-h-[55vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn>
              <SectionHeading title="Get in Touch" align="left" />
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all" placeholder="First name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all" placeholder="Last name" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Subject</label>
                  <select className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all">
                    <option value="">Select a topic</option>
                    <option>General Enquiry</option>
                    <option>Programme Information</option>
                    <option>Partnership / Sponsorship</option>
                    <option>Media / Press</option>
                    <option>Careers</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded-sm border border-gold/20 bg-ivory text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all resize-none" placeholder="How can we help?" />
                </div>
                <button type="submit" className="inline-flex items-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all text-sm tracking-wide uppercase">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </button>
              </form>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="lg:pl-8">
                <SectionHeading title="Our Details" align="left" />

                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full gold-gradient flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-navy" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-navy mb-1">Address</h4>
                      <p className="text-sm text-navy/60 leading-relaxed">
                        PCS Africa NPC<br />
                        Pretoria, Gauteng<br />
                        South Africa
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full gold-gradient flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-navy" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-navy mb-1">Email</h4>
                      <a href="mailto:info@pcsafrica.org" className="text-sm text-navy/60 hover:text-gold-dark transition-colors">
                        info@pcsafrica.org
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full gold-gradient flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-navy" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-navy mb-1">Phone</h4>
                      <p className="text-sm text-navy/60">+27 (0)12 000 0000</p>
                    </div>
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="font-serif font-semibold text-navy mb-3">Follow Us</h4>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="h-10 w-10 rounded-full border border-gold/20 flex items-center justify-center text-navy/40 hover:text-gold hover:border-gold/40 transition-all duration-200"
                      >
                        <social.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="rounded-sm border border-gold/15 bg-ivory overflow-hidden h-64">
                  <div className="w-full h-full bg-gradient-to-br from-navy/5 to-gold/10 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-8 w-8 text-navy/20 mx-auto mb-2" />
                      <p className="text-sm text-navy/30">Map placeholder — embed Google Maps here</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
