import { ShoppingCart, ArrowRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import HeroSection from '../components/ui/HeroSection'

/*
  PLACEHOLDER / COMING SOON PAGE
  ==================================
  This page is a front-end mock only.
  In a later phase, this should be replaced with a proper ecommerce
  platform (e.g. Shopify, WooCommerce, or a headless commerce solution).
  Do NOT attempt to build a hand-rolled checkout or payment system here.
*/

export default function Store() {
  return (
    <>
      <HeroSection
        title="PCS Africa Store"
        subtitle="Official merchandise, publications, and resources from Presidential Classroom Southern Africa."
        minHeight="min-h-[55vh]"
      />

      <section className="py-32 bg-cream">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="h-20 w-20 mx-auto mb-8 rounded-full gold-gradient flex items-center justify-center">
              <ShoppingCart className="h-8 w-8 text-navy" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-navy font-semibold mb-4">
              Coming Soon
            </h2>
            <p className="text-navy/60 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Our online store is currently under development. We are building a seamless shopping experience for PCS Africa merchandise, publications, and programme materials.
            </p>
            <p className="text-navy/40 text-sm mb-10">
              In the meantime, if you have questions about available merchandise or publications, please contact us directly.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3.5 gold-gradient text-navy font-semibold rounded-sm hover:opacity-90 transition-all text-sm tracking-wide uppercase"
            >
              Contact Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="mt-16 grid sm:grid-cols-3 gap-6">
              {['Branded Merchandise', 'Publications & Reports', 'Programme Materials'].map((item) => (
                <div key={item} className="p-6 rounded-sm bg-ivory border border-gold/10">
                  <div className="h-24 bg-navy/5 rounded-sm mb-4 flex items-center justify-center">
                    <ShoppingCart className="h-6 w-6 text-navy/15" />
                  </div>
                  <p className="text-sm font-medium text-navy/50">{item}</p>
                  <p className="text-xs text-navy/30 mt-1">Coming soon</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
