import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const OldHickoryPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Old Hickory Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Old Hickory Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Old Hickory families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Old Hickory residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Old Hickory',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Old Hickory Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Old Hickory, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Old Hickory Plumber, Emergency Plumber Old Hickory TN, Local Plumber Old Hickory, Davidson County plumbing" />
        <link rel="canonical" href="/locations/old-hickory-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Old Hickory`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Old Hickory",
              "addressRegion": "TN"
            },
            "priceRange": "$",
            "openingHours": "Mo-Su 00:00-23:59"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="local-review-section">
        <div className="container">
          <div className="local-review">
            ⭐️⭐️⭐️⭐️⭐️ "Great plumber in Old Hickory! They know our historic lakeside community well." – Old Hickory Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Essential Plumbing Services for Old Hickory Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Historic Lakeside Services</strong></h3>
              <ul>
                <li>• Emergency plumbing response in Old Hickory</li>
                <li>• Historic lakeside community expertise</li>
                <li>• Reliable neighborhood service</li>
                <li>• Davidson County compliance</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Core Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/leak-detection-repair">Leak detection</a> and repair</li>
                <li>• <a href="/services/pipe-repair-replacement">Pipe repair</a> services</li>
                <li>• <a href="/services/water-heater-service">Water heater service</a></li>
                <li>• <a href="/services/drain-cleaning">Drain cleaning</a> maintenance</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Old Hickory Community Services</strong></h3>
              <ul>
                <li>• Historic lakeside property experience</li>
                <li>• Extended coverage area reliability</li>
                <li>• Community-focused service approach</li>
                <li>• Local area expertise and knowledge</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Old Hickory Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={8} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Old Hickory Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Historic Lakeside Community</strong></h3>
              <p>Old Hickory's unique position as a historic lakeside community creates specific plumbing challenges. Our team understands both the vintage home requirements and lakeside property considerations.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Extended Coverage Commitment</strong></h3>
              <p>Old Hickory is part of our extended service area, and we maintain consistent service standards. Our commitment to quality extends throughout all communities we serve, regardless of distance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="old-hickory-faq">
        <div className="container">
          <h2>Old Hickory Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Old Hickory?</h3>
            <p><strong>Plumbing services typically range from $125 to $475 in Old Hickory, with competitive pricing for this historic lakeside community. Advantage Plumbing provides transparent, upfront pricing with no hidden fees.</strong></p>
            <p>Old Hickory residents deserve honest service at fair prices. Our rates reflect quality work while remaining accessible to families in this historic community, with clear pricing you can trust.</p>
          </div>

          <div className="faq-item">
            <h3>Do you service historic homes in Old Hickory?</h3>
            <p><strong>Yes, Advantage Plumbing has experience with Old Hickory's historic homes and understands the unique plumbing challenges of vintage lakeside properties.</strong></p>
            <p>Old Hickory's historic homes near the lake require specialized attention. Our team carefully approaches vintage plumbing systems while ensuring reliable service that preserves home character.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="old_hickory_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'old_hickory_location'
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
                  <li>✓ Historic property experience</li>
                  <li>✓ Extended coverage area service</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OldHickoryPage;