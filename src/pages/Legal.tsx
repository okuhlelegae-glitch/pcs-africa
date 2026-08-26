import { Link, useParams } from 'react-router-dom'
import FadeIn from '../components/ui/FadeIn'
import HeroSection from '../components/ui/HeroSection'

function TermsContent() {
  return (
    <div className="prose prose-navy max-w-none">
      <h2>Terms &amp; Conditions</h2>
      <p><em>Last updated: January 2026</em></p>
      <p>Welcome to the Presidential Classroom Southern Africa (PCS Africa) website. By accessing or using this website, you agree to be bound by these Terms and Conditions.</p>

      <h3>1. About PCS Africa</h3>
      <p>PCS Africa is a Non-Profit Company (NPC) registered in South Africa, operating in the educational sector. Our mission is to develop leaders across Southern Africa through transformative educational programs.</p>

      <h3>2. Website Use</h3>
      <p>This website is provided for informational purposes. You may not use this website for any unlawful purpose or in any way that may damage, disable, or impair the website.</p>

      <h3>3. Intellectual Property</h3>
      <p>All content on this website, including text, graphics, logos, and images, is the property of PCS Africa or its content suppliers and is protected by South African and international copyright laws.</p>

      <h3>4. Programmes and Events</h3>
      <p>Information about our programmes and events is subject to change without notice. PCS Africa reserves the right to modify, suspend, or cancel any programme or event at its discretion.</p>

      <h3>5. Limitation of Liability</h3>
      <p>PCS Africa shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of this website or participation in our programmes.</p>

      <h3>6. Governing Law</h3>
      <p>These Terms and Conditions are governed by the laws of the Republic of South Africa.</p>
    </div>
  )
}

function PrivacyContent() {
  return (
    <div className="prose prose-navy max-w-none">
      <h2>Privacy Policy</h2>
      <p><em>Last updated: January 2026</em></p>
      <p>PCS Africa is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information.</p>

      <h3>1. Information We Collect</h3>
      <p>We may collect personal information including your name, email address, phone number, and professional details when you register for programmes, events, or contact us through the website.</p>

      <h3>2. How We Use Your Information</h3>
      <p>Your information is used to process applications, communicate about programmes and events, improve our services, and send relevant updates about PCS Africa activities.</p>

      <h3>3. Information Sharing</h3>
      <p>We do not sell or rent your personal information to third parties. We may share information with trusted service providers who assist in operating our programmes, subject to confidentiality obligations.</p>

      <h3>4. Data Security</h3>
      <p>We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction.</p>

      <h3>5. Your Rights</h3>
      <p>You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at info@pcsafrica.org.</p>

      <h3>6. Contact</h3>
      <p>For privacy-related queries, please contact our Information Officer at info@pcsafrica.org.</p>
    </div>
  )
}

function PopiaContent() {
  return (
    <div className="prose prose-navy max-w-none">
      <h2>POPIA Notice</h2>
      <p><em>Protection of Personal Information Act, 2013 (Act 4 of 2013)</em></p>
      <p><em>Last updated: January 2026</em></p>
      <p>PCS Africa is committed to compliance with the Protection of Personal Information Act (POPIA) in all our data processing activities.</p>

      <h3>1. Responsible Party</h3>
      <p>Presidential Classroom Southern Africa NPC is the responsible party for the processing of personal information as defined in POPIA.</p>

      <h3>2. Purpose of Processing</h3>
      <p>We process personal information for the following purposes:</p>
      <ul>
        <li>Administration of programme applications and registrations</li>
        <li>Communication regarding events, programmes, and alumni activities</li>
        <li>Compliance with legal obligations</li>
        <li>Research and reporting (in anonymised form where possible)</li>
      </ul>

      <h3>3. Legal Basis for Processing</h3>
      <p>We process personal information based on your consent, the performance of a contract, compliance with legal obligations, or our legitimate interest in fulfilling our educational mandate.</p>

      <h3>4. Information Officer</h3>
      <p>Our Information Officer ensures compliance with POPIA and can be contacted at info@pcsafrica.org.</p>

      <h3>5. Data Subject Rights</h3>
      <p>Under POPIA, you have the right to:</p>
      <ul>
        <li>Access your personal information</li>
        <li>Request correction or deletion</li>
        <li>Object to processing</li>
        <li>Lodge a complaint with the Information Regulator</li>
      </ul>

      <h3>6. International Transfers</h3>
      <p>Where personal information is transferred outside South Africa, we ensure that appropriate safeguards are in place as required by POPIA.</p>
    </div>
  )
}

const pages: Record<string, { title: string; content: React.ReactNode }> = {
  terms: { title: 'Terms & Conditions', content: <TermsContent /> },
  privacy: { title: 'Privacy Policy', content: <PrivacyContent /> },
  popia: { title: 'POPIA Notice', content: <PopiaContent /> },
}

export default function Legal() {
  const { page } = useParams<{ page: string }>()
  const legalPage = pages[page || 'terms'] || pages.terms

  return (
    <>
      <HeroSection
        title={legalPage.title}
        minHeight="min-h-[40vh]"
      />

      <section className="py-24 bg-cream">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <FadeIn>
            <div className="flex gap-4 mb-10 text-sm">
              {Object.entries(pages).map(([key, val]) => (
                <Link
                  key={key}
                  to={`/legal/${key}`}
                  className={`px-4 py-2 rounded-sm transition-colors ${
                    page === key || (!page && key === 'terms')
                      ? 'gold-gradient text-navy font-semibold'
                      : 'bg-ivory border border-gold/15 text-navy/60 hover:text-gold-dark hover:border-gold/30'
                  }`}
                >
                  {val.title}
                </Link>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            {legalPage.content}
          </FadeIn>
        </div>
      </section>
    </>
  )
}
