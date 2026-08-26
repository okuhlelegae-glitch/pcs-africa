import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, YoutubeIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from '../ui/SocialIcons'

const footerLinks = {
  'About': [
    { label: 'Our Story', path: '/about' },
    { label: 'Our Team', path: '/team' },
    { label: 'Governance', path: '/about#governance' },
    { label: 'Partners', path: '/sustainability' },
  ],
  'Programs': [
    { label: 'Leadership Academy', path: '/programs' },
    { label: 'Youth Parliament', path: '/programs' },
    { label: 'Governance Forum', path: '/programs' },
    { label: 'Alumni Network', path: '/programs' },
  ],
  'Resources': [
    { label: 'Blog & Insights', path: '/blog' },
    { label: 'Events', path: '/events' },
    { label: 'Podcast & Media', path: '/podcast' },
    { label: 'Careers', path: '/careers' },
  ],
  'Legal': [
    { label: 'Terms & Conditions', path: '/legal/terms' },
    { label: 'Privacy Policy', path: '/legal/privacy' },
    { label: 'POPIA Notice', path: '/legal/popia' },
  ],
}

const socialLinks = [
  { icon: FacebookIcon, label: 'Facebook', href: '#' },
  { icon: YoutubeIcon, label: 'YouTube', href: '#' },
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: LinkedinIcon, label: 'LinkedIn', href: '#' },
  { icon: TwitterIcon, label: 'X / Twitter', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-cream/70">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="h-9 w-9 rounded-full gold-gradient flex items-center justify-center">
                <span className="font-serif text-navy text-sm font-bold">PC</span>
              </div>
              <span className="font-serif text-cream text-lg font-semibold">PCS Africa</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Developing the next generation of leaders across Southern Africa through transformative educational programs.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold/60 shrink-0" />
                <span>Pretoria, South Africa</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold/60 shrink-0" />
                <a href="mailto:info@pcsafrica.org" className="hover:text-gold transition-colors">info@pcsafrica.org</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold/60 shrink-0" />
                <span>+27 (0)12 000 0000</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-serif text-cream font-semibold text-sm mb-4 tracking-wide uppercase">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.path + link.label}>
                    <Link
                      to={link.path}
                      className="text-sm hover:text-gold transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} Presidential Classroom Southern Africa NPC. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="h-9 w-9 rounded-full border border-gold/20 flex items-center justify-center text-cream/50 hover:text-gold hover:border-gold/40 transition-all duration-200"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
