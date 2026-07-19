import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const BellevuePage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Bellevue Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Bellevue Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Bellevue families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Bellevue residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Bellevue',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Bellevue Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Bellevue, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Bellevue Plumber, Emergency Plumber Bellevue TN, Local Plumber Bellevue, Davidson County plumbing" />
        <link rel="canonical" href="/locations/bellevue-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Bellevue`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Bellevue",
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
            ⭐️⭐️⭐️⭐️⭐️ "Reliable plumber in Bellevue! They understand our west Nashville community needs." – Bellevue Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Essential Plumbing Services for Bellevue Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>West Nashville Services</strong></h3>
              <ul>
                <li>• Emergency plumbing response in Bellevue</li>
                <li>• Established neighborhood expertise</li>
                <li>• Reliable community-focused service</li>
                <li>• Davidson County standards compliance</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Core Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/bathroom-plumbing">Bathroom plumbing</a> repairs and updates</li>
                <li>• <a href="/services/kitchen-plumbing">Kitchen plumbing</a> service</li>
                <li>• <a href="/services/water-heater-service">Water heater repair</a> and maintenance</li>
                <li>• <a href="/services/emergency-plumbing">Emergency plumbing</a> repairs</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Bellevue Community Services</strong></h3>
              <ul>
                <li>• West Nashville area coverage</li>
                <li>• Established community reliability</li>
                <li>• Family-focused service approach</li>
                <li>• Extended coverage area commitment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Bellevue Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={8} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Bellevue Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>West Nashville Community Focus</strong></h3>
              <p>Bellevue's established west Nashville location represents a strong community with diverse plumbing needs. Our team provides reliable service that fits the community-focused spirit of this established neighborhood.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Extended Coverage Reliability</strong></h3>
              <p>Bellevue is part of our committed service area, and we maintain high standards throughout all locations. Distance never compromises our dedication to quality plumbing service and customer satisfaction.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bellevue-faq">
        <div className="container">
          <h2>Bellevue Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Bellevue?</h3>
            <p><strong>Plumbing services typically range from $125 to $450 in Bellevue, with honest pricing for this established west Nashville community. Advantage Plumbing provides transparent, upfront pricing with no hidden fees.</strong></p>
            <p>Bellevue families value straightforward service at fair prices. Our competitive rates ensure quality plumbing work while maintaining the honest, community-focused approach that Bellevue residents expect and deserve.</p>
          </div>

          <div className="faq-item">
            <h3>Do you provide emergency service in Bellevue?</h3>
            <p><strong>Yes, Advantage Plumbing offers emergency plumbing service throughout Bellevue and the west Nashville area for urgent repairs and plumbing emergencies.</strong></p>
            <p>Bellevue families need dependable emergency plumbing service when disasters strike. We respond promptly to minimize damage and restore comfort to your home with the reliability this established community deserves.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="bellevue_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'bellevue_location'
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
                  <li>✓ West Nashville area expertise</li>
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

export default BellevuePage;