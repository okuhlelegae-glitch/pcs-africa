import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

interface NavItem {
  label: string
  path: string
  children?: { label: string; path: string }[]
}

const navItems: NavItem[] = [
  { label: 'About', path: '/about' },
  { label: 'Our Team', path: '/team' },
  {
    label: 'Programs',
    path: '/programs',
    children: [
      { label: 'Leadership Academy', path: '/programs#leadership' },
      { label: 'Youth Parliament', path: '/programs#youth-parliament' },
      { label: 'Governance Forum', path: '/programs#governance' },
      { label: 'Alumni Network', path: '/programs#alumni' },
    ],
  },
  {
    label: 'Events',
    path: '/events',
    children: [
      { label: 'Upcoming Events', path: '/events' },
      { label: 'Annual Summit', path: '/events#summit' },
    ],
  },
  {
    label: 'Media',
    path: '/podcast',
    children: [
      { label: 'Podcast', path: '/podcast' },
      { label: 'Blog & Insights', path: '/blog' },
    ],
  },
  { label: 'Sustainability', path: '/sustainability' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const location = useLocation()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-full gold-gradient flex items-center justify-center">
              <span className="font-serif text-navy text-lg font-bold">PC</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-cream text-lg font-semibold tracking-wide">
                PCS Africa
              </span>
              <span className="block text-gold/60 text-[10px] tracking-[0.2em] uppercase font-sans">
                Leadership. Influence. Legacy.
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                {item.children ? (
                  <div className="relative">
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                        location.pathname === item.path
                          ? 'text-gold'
                          : 'text-cream/80 hover:text-gold'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${openDropdown === item.label ? 'rotate-180' : ''}`} />
                    </button>
                    {openDropdown === item.label && (
                      <div className="absolute top-full left-0 mt-1 w-56 bg-navy-light border border-gold/10 rounded-sm shadow-xl py-2 animate-fade-in">
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block px-4 py-2.5 text-sm text-cream/70 hover:text-gold hover:bg-gold/5 transition-colors duration-200"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      location.pathname === item.path
                        ? 'text-gold'
                        : 'text-cream/80 hover:text-gold'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-cream p-2 hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-navy-light/98 backdrop-blur-md border-t border-gold/10 animate-fade-in">
          <div className="px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  to={item.path}
                  className={`block py-3 text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-gold'
                      : 'text-cream/80 hover:text-gold'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 border-l border-gold/10 ml-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block py-2 text-sm text-cream/50 hover:text-gold transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
