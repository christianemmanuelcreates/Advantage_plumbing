import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const LaVergnePage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'LaVergne Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "LaVergne Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving LaVergne families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As LaVergne residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'LaVergne',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>LaVergne Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in LaVergne, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="LaVergne Plumber, Emergency Plumber LaVergne TN, Local Plumber LaVergne, Rutherford County plumbing" />
        <link rel="canonical" href="/locations/lavergne-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - LaVergne`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "LaVergne",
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
            ⭐️⭐️⭐️⭐️⭐️ "Honest plumber in LaVergne! Fair pricing and reliable service for our family." – LaVergne Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Essential Plumbing Services for LaVergne Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Essential Home Services</strong></h3>
              <ul>
                <li>• Emergency plumbing response in LaVergne</li>
                <li>• Affordable family-focused service</li>
                <li>• Reliable neighborhood plumber</li>
                <li>• Honest pricing and quality work</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Core Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/drain-cleaning">Drain cleaning</a> and unclogging</li>
                <li>• <a href="/services/water-heater-service">Water heater repair</a> and service</li>
                <li>• <a href="/services/toilet-repair-replace">Toilet repair</a> and replacement</li>
                <li>• <a href="/services/faucet-repair-replace">Faucet repair</a> services</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>LaVergne Community Services</strong></h3>
              <ul>
                <li>• Family-budget friendly service</li>
                <li>• Extended coverage area reliability</li>
                <li>• Honest work and fair pricing</li>
                <li>• Local community support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our LaVergne Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={8} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>LaVergne Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Family-Focused Service</strong></h3>
              <p>LaVergne families need dependable plumbing service at honest prices. We provide reliable repairs and installations that fit family budgets without sacrificing quality or customer service.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Extended Coverage Reliability</strong></h3>
              <p>LaVergne is part of our extended service area, and we maintain the same high standards throughout all locations we serve. Distance never means compromised service quality or response times.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lavergne-faq">
        <div className="container">
          <h2>LaVergne Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in LaVergne?</h3>
            <p><strong>Plumbing services typically range from $125 to $450 in LaVergne, with family-friendly pricing that fits working budgets. Advantage Plumbing provides transparent, upfront pricing with no hidden fees.</strong></p>
            <p>LaVergne families need honest plumbing service at fair prices. Our competitive rates ensure quality work without breaking family budgets, with clear pricing that respects your financial planning.</p>
          </div>

          <div className="faq-item">
            <h3>Do you provide same-day service in LaVergne?</h3>
            <p><strong>Yes, Advantage Plumbing strives to provide same-day service throughout our LaVergne service area for urgent plumbing needs and emergency repairs.</strong></p>
            <p>LaVergne families shouldn't have to wait for essential plumbing repairs. We prioritize emergency calls and work to accommodate same-day service whenever possible throughout our extended coverage area.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="lavergne_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'lavergne_location'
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
                  <li>✓ Honest, transparent pricing</li>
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

export default LaVergnePage;