import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const FaucetRepairReplacePage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Faucet Repair Replace Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  // H1 format per MASTER_CONTEXT.md: Primary Keyword + Geographic Modifier
  const heroTitle = "Faucet Replacement Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable faucet repair and replacement with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    // Track service page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Faucet Repair Replace',
        location: 'service_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Faucet Replacement Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable faucet repair in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Faucet Replacement Nashville, Kitchen Faucet Repair, fix dripping kitchen faucet Franklin, modern cartridge faucet installation TN" />
        <link rel="canonical" href="/services/faucet-repair-replace" />
        
        {/* Service-Specific Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Faucet Repair & Replacement Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Faucet Repair",
            "description": "Professional faucet repair and replacement services for drips, flow issues, and fixture upgrades"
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
          <h2>What Is Faucet Repair & Replacement?</h2>
          <p>Faucet repair and replacement involves diagnosing and fixing compression, cartridge, ball, and disc faucets in kitchens and bathrooms. At Advantage Plumbing, our certified technicians handle valve replacements, seal repairs, and complete fixture upgrades, ensuring optimal water flow and leak prevention. This comprehensive service includes aerator cleaning, handle adjustments, and upgrading to modern water-efficient models, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with persistent dripping, low water pressure, or outdated fixtures, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      {/* Section 2: Value Proposition per content-templates.md */}
      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Faucet Service Important?</h2>
          <p>Professional faucet repair and replacement protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional faucet service eliminates hidden leaks that can damage cabinet wood, create mold conditions, and waste thousands of gallons annually, preventing expensive cabinet replacement and structural repairs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Lower Your Utility Bills</strong></h3>
              <p>Efficient faucets and proper repairs eliminate constant dripping and improve flow rates, saving Middle Tennessee families $100-250 annually through reduced water consumption and improved efficiency.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Safety & Code Compliance</strong></h3>
              <p>Licensed faucet installation ensures proper temperature control, flow rates, and adherence to Tennessee plumbing codes, protecting your family from scalding and ensuring reliable water delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: When to Call per content-templates.md */}
      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Faucet Service?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Dripping or continuous water flow</div>
            <div className="symptom-item">✓ Low water pressure or irregular flow</div>
            <div className="symptom-item">✓ Handle difficulty or looseness</div>
            <div className="symptom-item">✓ Water temperature inconsistencies</div>
            <div className="symptom-item">✓ Mineral buildup or corrosion visible</div>
            <div className="symptom-item">✓ Outdated fixtures affecting home value</div>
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
              <p>We complete your faucet service efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Service Areas per content-templates.md */}
      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert faucet repair and replacement throughout Middle Tennessee. We understand the unique plumbing challenges of Middle Tennessee's clay soil and seasonal temperature changes.</p>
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
                source="faucet_repair_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'faucet_repair'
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

export default FaucetRepairReplacePage;