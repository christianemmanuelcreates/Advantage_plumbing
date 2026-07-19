import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const HendersonvillePage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Hendersonville Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Hendersonville Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Hendersonville families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Hendersonville residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Hendersonville',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Hendersonville Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Hendersonville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Hendersonville Plumber, Emergency Plumber Hendersonville TN, Local Plumber Hendersonville, Sumner County plumbing" />
        <link rel="canonical" href="/locations/hendersonville-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Hendersonville`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Hendersonville",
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
            ⭐️⭐️⭐️⭐️⭐️ "Great plumber in Hendersonville! They know our lakefront community well." – Hendersonville Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Hendersonville Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Lakefront Community Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Hendersonville</li>
                <li>• Lakefront property plumbing specialists</li>
                <li>• Established community expertise</li>
                <li>• Sumner County compliance and standards</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Residential Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/water-heater-service">Water heater service</a> and replacement</li>
                <li>• <a href="/services/drain-cleaning">Drain cleaning</a> and maintenance</li>
                <li>• <a href="/services/bathroom-plumbing">Bathroom plumbing</a> updates</li>
                <li>• <a href="/services/leak-detection-repair">Leak detection</a> services</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Hendersonville Specialized Services</strong></h3>
              <ul>
                <li>• Old Hickory Lake area properties</li>
                <li>• Established neighborhood renovations</li>
                <li>• Family-focused reliable service</li>
                <li>• Local community involvement</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Hendersonville Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={12} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Hendersonville Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Lakefront Property Specialists</strong></h3>
              <p>Hendersonville's location on Old Hickory Lake creates unique plumbing challenges and opportunities. Our team understands lakefront property requirements, from well water systems to seasonal home preparations.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Established Community Experience</strong></h3>
              <p>Hendersonville combines historic charm with modern convenience. We serve both vintage homes requiring specialized care and newer properties with contemporary plumbing needs, always respecting the community's character.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Sumner County Knowledge</strong></h3>
              <p>Located in Sumner County, Hendersonville has specific building requirements and local infrastructure considerations. Our team stays current with all county regulations and water system characteristics.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="hendersonville-faq">
        <div className="container">
          <h2>Hendersonville Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Hendersonville?</h3>
            <p><strong>Plumbing services typically range from $150 to $525 in Hendersonville, with competitive rates for this established lakefront community. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Hendersonville customers.</strong></p>
            <p>Hendersonville residents value reliable service at fair prices. Our rates reflect the professional expertise required for both standard residential and unique lakefront property plumbing needs throughout this established community.</p>
          </div>

          <div className="faq-item">
            <h3>Do you service lakefront properties in Hendersonville?</h3>
            <p><strong>Yes, Advantage Plumbing has extensive experience with lakefront properties throughout Hendersonville's Old Hickory Lake area. We understand unique challenges like well systems, seasonal preparations, and lake-related plumbing needs.</strong></p>
            <p>Hendersonville's lakefront homes require specialized plumbing knowledge for optimal performance. Our team handles everything from well water quality issues to seasonal home preparations with the expertise that lakefront living demands.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Hendersonville?</h3>
            <p><strong>Our Hendersonville plumbing service takes 1-4 hours depending on complexity and includes respectful, professional technicians who understand lakefront community expectations. We ensure complete satisfaction and thorough cleanup.</strong></p>
            <p>Hendersonville homeowners appreciate courteous service and attention to detail. We arrive prepared, communicate clearly about all work, and take extra care to protect your property while delivering the reliable results this community expects.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="hendersonville_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'hendersonville_location'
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
                  <li>✓ Lakefront property specialists</li>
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

export default HendersonvillePage;