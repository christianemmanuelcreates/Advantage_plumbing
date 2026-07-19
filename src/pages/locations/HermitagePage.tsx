import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const HermitagePage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Hermitage Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Hermitage Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Hermitage families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Hermitage residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Hermitage',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Hermitage Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Hermitage, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Hermitage Plumber, Emergency Plumber Hermitage TN, Local Plumber Hermitage, Davidson County plumbing" />
        <link rel="canonical" href="/locations/hermitage-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Hermitage`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Hermitage",
              "addressRegion": "TN"
            },
            "priceRange": "$$",
            "openingHours": "Mo-Su 00:00-23:59"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="local-review-section">
        <div className="container">
          <div className="local-review">
            ⭐️⭐️⭐️⭐️⭐️ "Dependable plumber in Hermitage! They fixed our pipes and respect our historic area." – Hermitage Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Hermitage Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Historic Community Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Hermitage</li>
                <li>• Historic property plumbing expertise</li>
                <li>• Established neighborhood experience</li>
                <li>• Davidson County standards compliance</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Residential Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/pipe-repair-replacement">Pipe repair</a> and replacement</li>
                <li>• <a href="/services/toilet-repair-replace">Toilet repair</a> and installation</li>
                <li>• <a href="/services/faucet-repair-replace">Faucet repair</a> and updates</li>
                <li>• <a href="/services/water-heater-service">Water heater service</a></li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Hermitage Specialized Services</strong></h3>
              <ul>
                <li>• Near the Hermitage presidential home</li>
                <li>• Historic area property preservation</li>
                <li>• Reliable family-focused service</li>
                <li>• Community tradition and trust</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Hermitage Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={12} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Hermitage Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Historic Property Specialists</strong></h3>
              <p>Hermitage's rich history includes homes that require careful plumbing updates while preserving historical character. Our team specializes in modernizing older plumbing systems without compromising architectural integrity.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Established Community Trust</strong></h3>
              <p>Hermitage residents value reliable, honest service from contractors they can trust. We've built lasting relationships in this community through consistent quality work and the integrity that Hermitage families expect.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Davidson County Experience</strong></h3>
              <p>As part of Davidson County, Hermitage benefits from our extensive local knowledge of county building codes, water systems, and infrastructure that ensures every plumbing job meets all local requirements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="hermitage-faq">
        <div className="container">
          <h2>Hermitage Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Hermitage?</h3>
            <p><strong>Plumbing services typically range from $150 to $500 in Hermitage, with honest pricing that reflects this established community's expectations. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Hermitage customers.</strong></p>
            <p>Hermitage families appreciate straightforward pricing and reliable service. Our rates are competitive and fair, reflecting the professional quality that this historic community deserves without unnecessary markups or surprise charges.</p>
          </div>

          <div className="faq-item">
            <h3>Do you work on historic homes in Hermitage?</h3>
            <p><strong>Yes, Advantage Plumbing has extensive experience updating plumbing in Hermitage's historic homes. We understand how to modernize systems while respecting the architectural character of older properties.</strong></p>
            <p>Hermitage's historic homes require special attention to preserve their character while providing modern convenience. Our team carefully plans updates to maintain home integrity while ensuring reliable, efficient plumbing systems.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Hermitage?</h3>
            <p><strong>Our Hermitage plumbing service takes 1-3 hours typically and includes courteous, professional service with respect for your property and community. We ensure complete satisfaction and thorough cleanup.</strong></p>
            <p>Hermitage homeowners value respectful service and reliable results. We arrive on time, work efficiently, communicate clearly about all repairs, and take care to leave your home in better condition than when we arrived.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="hermitage_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'hermitage_location'
                    });
                  }
                }}
              />
            </div>
            
            <div className="contact-methods">
              <div className="contact-method">
                <h3><strong>Call Direct:</strong></h3>
                <a href="tel:6157811239" className="phone-link">615 781-1239</a>
              </div>
              
              <div className="contact-method">
                <h3><strong>Email:</strong></h3>
                <a href="mailto:Info@advantageplumbingtn.com">Info@advantageplumbingtn.com</a>
              </div>
              
              <div className="why-choose">
                <h3><strong>Why Choose Advantage Plumbing:</strong></h3>
                <ul className="benefits-list">
                  <li>✓ 20+ years of Middle Tennessee experience</li>
                  <li>✓ 100% family-owned and operated</li>
                  <li>✓ Fully licensed and insured</li>
                  <li>✓ Historic property specialists</li>
                  <li>✓ 24/7 emergency service available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HermitagePage;