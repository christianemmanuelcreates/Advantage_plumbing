import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const MtJulietPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Mt Juliet Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Mt Juliet Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Mt Juliet families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Mt Juliet residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Mt Juliet',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Mt Juliet Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Mt Juliet, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Mt Juliet Plumber, Emergency Plumber Mt Juliet TN, Local Plumber Mt Juliet, Wilson County plumbing" />
        <link rel="canonical" href="/locations/mt-juliet-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Mt Juliet`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Mt Juliet",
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
            ⭐️⭐️⭐️⭐️⭐️ "Reliable plumber in Mt Juliet! Fixed our water heater emergency same day." – Mt Juliet Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Mt Juliet Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Family Home Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Mt Juliet</li>
                <li>• Established neighborhood plumbing upgrades</li>
                <li>• Family-focused reliable service</li>
                <li>• Wilson County building code expertise</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Standard Residential Services</strong></h3>
              <ul>
                <li>• <a href="/services/water-heater-service">Water heater service</a> and replacement</li>
                <li>• <a href="/services/toilet-repair-replace">Toilet repair</a> and maintenance</li>
                <li>• <a href="/services/faucet-repair-replace">Faucet repair</a> and installation</li>
                <li>• <a href="/services/drain-cleaning">Drain cleaning</a> services</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Mt Juliet Community Services</strong></h3>
              <ul>
                <li>• Established family neighborhood focus</li>
                <li>• Preventive maintenance programs</li>
                <li>• Honest pricing for working families</li>
                <li>• Local community involvement and support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Mt Juliet Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={12} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Mt Juliet Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Family Community Focus</strong></h3>
              <p>Mt Juliet is built around family values and community spirit. Our plumbing services reflect those same values – honest work, fair pricing, and treating every home like it belongs to family.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Established Neighborhood Experience</strong></h3>
              <p>Mt Juliet's mix of established homes and growing neighborhoods requires versatile plumbing expertise. We handle everything from vintage home updates to modern system installations with equal skill and care.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Wilson County Knowledge</strong></h3>
              <p>Mt Juliet sits in Wilson County with specific plumbing code requirements and water system characteristics. Our team knows the local regulations and infrastructure to ensure every job meets county standards.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-juliet-faq">
        <div className="container">
          <h2>Mt Juliet Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Mt Juliet?</h3>
            <p><strong>Plumbing services typically range from $150 to $500 in Mt Juliet, with competitive rates for this family-focused community. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Mt Juliet customers.</strong></p>
            <p>Mt Juliet families deserve honest pricing without surprises. Our straightforward approach to pricing ensures you know exactly what to expect, with rates that reflect the value-conscious expectations of this growing community.</p>
          </div>

          <div className="faq-item">
            <h3>Do you provide emergency plumbing service in Mt Juliet?</h3>
            <p><strong>Yes, Advantage Plumbing offers 24/7 emergency plumbing service throughout Mt Juliet and Wilson County. We understand plumbing emergencies don't wait for business hours, especially in family homes.</strong></p>
            <p>Mt Juliet families rely on dependable emergency service when plumbing disasters strike. Our experienced team responds quickly to minimize damage and restore comfort to your home with the urgency that family situations demand.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Mt Juliet?</h3>
            <p><strong>Our Mt Juliet plumbing service takes 1-3 hours typically and includes courteous, professional technicians who respect your family home. We provide clear explanations and complete cleanup when finished.</strong></p>
            <p>Mt Juliet homeowners value courteous service and clear communication. We arrive on time, explain the work needed, complete repairs efficiently, and ensure your home is cleaner when we leave than when we arrived.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="mt_juliet_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'mt_juliet_location'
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
                  <li>✓ Family community focus</li>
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

export default MtJulietPage;