import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const BathroomPlumbingPage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Bathroom Plumbing Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  // H1 format per MASTER_CONTEXT.md: Primary Keyword + Geographic Modifier
  const heroTitle = "Bathroom Plumbing in Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable bathroom plumbing with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    // Track service page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Bathroom Plumbing',
        location: 'service_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Bathroom Plumbing Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable bathroom plumbing in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Bathroom Plumbing Nashville, Bathroom Plumber TN, bathroom pipe repair, shower installation Nashville" />
        <link rel="canonical" href="/services/bathroom-plumbing" />
        
        {/* Service-Specific Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Bathroom Plumbing Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Bathroom Plumbing",
            "description": "Complete bathroom plumbing services including water supply and waste removal systems"
          })}
        </script>
      </Helmet>

      <HeroSection 
        title={heroTitle}
        subtitle={heroSubtitle}
        onCTAClick={handleCTAClick}
      />

      {/* Section 1: Service Definition per content-templates.md */}
      <section className="service-definition">
        <div className="container">
          <h2>What Is Bathroom Plumbing?</h2>
          <p>Bathroom plumbing involves comprehensive water supply and waste removal systems for toilets, showers, bathtubs, and sinks. At Advantage Plumbing, our certified technicians handle supply lines, drain systems, and fixture installations, ensuring safety, functionality, and efficiency. This comprehensive service includes leak detection, pipe replacement, and fixture upgrades, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with slow drains, water pressure issues, or visible leaks, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      {/* Section 2: Value Proposition per content-templates.md */}
      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Bathroom Plumbing Important?</h2>
          <p>Professional bathroom plumbing protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional bathroom plumbing prevents hidden leaks behind walls and under floors that can cause structural damage, mold growth, and thousands in repair costs from rotted subflooring and damaged drywall.</p>
            </div>
            <div className="value-item">
              <h3><strong>Lower Your Utility Bills</strong></h3>
              <p>Efficient fixtures, properly sealed connections, and leak-free systems significantly reduce water waste, saving Middle Tennessee families $200-500 annually on water and sewage bills through conservation.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Safety & Code Compliance</strong></h3>
              <p>Licensed bathroom plumbing ensures proper water pressure, temperature control, and adherence to Tennessee health codes, protecting your family from scalding, contamination, and dangerous sewer gas exposure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: When to Call per content-templates.md */}
      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Bathroom Plumbing?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Slow drains or gurgling sounds from fixtures</div>
            <div className="symptom-item">✓ Water stains on walls or ceilings</div>
            <div className="symptom-item">✓ Low water pressure in shower or faucets</div>
            <div className="symptom-item">✓ Toilet constantly running or rocking</div>
            <div className="symptom-item">✓ Musty odors or visible mold growth</div>
            <div className="symptom-item">✓ Unexplained increases in water bills</div>
          </div>
          
          <p><strong>Early action prevents catastrophic plumbing failures</strong> that can cost thousands in water damage repairs. Our Middle Tennessee plumbers respond quickly to protect your home and restore your peace of mind.</p>
        </div>
      </section>

      {/* Section 4: 3-Step Process per content-templates.md */}
      <section className="process-section">
        <div className="container">
          <h2>Our Simple 3-Step Process</h2>
          <div className="process-grid">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3><strong>Schedule Your No-Obligation Estimate</strong></h3>
              <p>Call 615 781-1239 or complete our online form. We'll schedule a convenient time that works with your Middle Tennessee lifestyle.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3><strong>Professional Diagnostic & Transparent Quote</strong></h3>
              <p>Our licensed technician provides upfront pricing with no hidden fees. You'll know exactly what to expect before we begin any work.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3><strong>Efficient Execution & Clean Cleanup</strong></h3>
              <p>We complete your bathroom plumbing efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Service Areas per content-templates.md */}
      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert bathroom plumbing throughout Middle Tennessee. We understand the unique plumbing challenges of Middle Tennessee's clay soil and seasonal temperature changes.</p>
          <LocationsGrid 
            title=""
            subtitle=""
            maxLocations={12}
          />
        </div>
      </section>

      {/* Section 6: Conversion Footer per content-templates.md */}
      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="bathroom_plumbing_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'bathroom_plumbing'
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
                  <li>✓ Transparent, upfront pricing</li>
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

export default BathroomPlumbingPage;