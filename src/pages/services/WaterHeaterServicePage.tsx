import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const WaterHeaterServicePage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Water Heater Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  // H1 format per MASTER_CONTEXT.md: Primary Keyword + Geographic Modifier
  const heroTitle = "Water Heater Service Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable water heater service with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    // Track service page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Water Heater Service',
        location: 'service_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Water Heater Service Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable water heater service in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Water Heater Service Nashville, Water Heater Repair, fix cold shower leaking water heater Franklin, energy-efficient water heater replacement" />
        <link rel="canonical" href="/services/water-heater-service" />
        
        {/* Service-Specific Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Water Heater Service & Repair",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Water Heater Service",
            "description": "Professional water heater repair, maintenance, and replacement services for consistent hot water"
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
          <h2>What Is Water Heater Service?</h2>
          <p>Water heater service involves comprehensive diagnostic repairs, annual maintenance, and full system replacements for gas, electric, and tankless water heating systems. At Advantage Plumbing, our certified technicians handle thermostat repairs, heating element replacement, and tank sediment removal, ensuring consistent hot water delivery and energy efficiency. This comprehensive service includes safety inspections, anode rod replacement, and upgrading to modern energy-efficient models, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with inconsistent water temperature, strange noises, or complete system failure, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      {/* Section 2: Value Proposition per content-templates.md */}
      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Water Heater Service Important?</h2>
          <p>Professional water heater service protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional water heater service prevents tank failures and flood damage that can destroy flooring, drywall, and personal belongings, avoiding catastrophic water damage costing $10,000+ in repairs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Lower Your Utility Bills</strong></h3>
              <p>Efficient water heaters and annual maintenance eliminate sediment buildup and optimize heating performance, saving Middle Tennessee families $300-600 annually through improved energy efficiency and reduced heating costs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Safety & Code Compliance</strong></h3>
              <p>Licensed water heater service ensures proper temperature controls, safety valve function, and adherence to Tennessee gas and electrical codes, protecting your family from carbon monoxide exposure and electrical hazards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: When to Call per content-templates.md */}
      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Water Heater Service?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Inconsistent water temperature</div>
            <div className="symptom-item">✓ Strange noises from unit</div>
            <div className="symptom-item">✓ Discolored or rusty water</div>
            <div className="symptom-item">✓ Water pooling around heater base</div>
            <div className="symptom-item">✓ Pilot light frequently going out</div>
            <div className="symptom-item">✓ Age of unit exceeding 8-10 years</div>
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
              <p>We complete your water heater service efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Service Areas per content-templates.md */}
      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert water heater service throughout Middle Tennessee. We understand the unique plumbing challenges of Middle Tennessee's clay soil and seasonal temperature changes.</p>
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
                source="water_heater_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'water_heater'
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

export default WaterHeaterServicePage;