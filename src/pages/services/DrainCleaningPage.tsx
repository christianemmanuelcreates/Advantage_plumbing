import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const DrainCleaningPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Drain Cleaning Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Drain Cleaning Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable drain cleaning with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Drain Cleaning',
        location: 'service_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Drain Cleaning Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable drain cleaning in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Drain Cleaning Nashville, Clogged Drain Repair, clear slow draining bathroom sink Mt. Juliet, main drain line root infiltration repair" />
        <link rel="canonical" href="/services/drain-cleaning" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Drain Cleaning Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Drain Cleaning",
            "description": "Professional drain cleaning to clear blockages and resolve drainage issues throughout your home"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="service-definition">
        <div className="container">
          <h2>What Is Drain Cleaning Service?</h2>
          <p>Drain cleaning involves clearing stubborn blockages, fixing pipe corrosion, and resolving tree root infiltration in sinks, tubs, showers, and main sewer lines. At Advantage Plumbing, our certified technicians use professional augers, hydro-jetting, and camera inspection to identify and eliminate drainage problems, ensuring optimal water flow and preventing backups. This comprehensive service includes root removal, grease clearing, and preventive maintenance, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with multiple drains backing up, gurgling sounds, or sewage odors, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Drain Cleaning Important?</h2>
          <p>Professional drain cleaning protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional drain cleaning prevents sewage backups and overflow that can contaminate flooring, walls, and personal belongings, avoiding thousands in water damage restoration and biohazard cleanup costs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Eliminate Health Hazards</strong></h3>
              <p>Proper drain cleaning removes bacteria, mold, and toxic gases that accumulate in blocked drains, protecting your Middle Tennessee family from respiratory issues and waterborne illnesses.</p>
            </div>
            <div className="value-item">
              <h3><strong>Extend Plumbing System Life</strong></h3>
              <p>Licensed drain cleaning prevents pipe corrosion and root damage that can require expensive pipe replacement, saving thousands in premature plumbing system failures and excavation costs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Drain Cleaning?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Multiple drains backing up</div>
            <div className="symptom-item">✓ Gurgling sounds from drains</div>
            <div className="symptom-item">✓ Sewage odors in home</div>
            <div className="symptom-item">✓ Slow draining sinks or tubs</div>
            <div className="symptom-item">✓ Water backing up in floor drains</div>
            <div className="symptom-item">✓ Frequent drain clogs requiring plunging</div>
          </div>
          
          <p><strong>Early action prevents catastrophic plumbing failures</strong> that can cost thousands in water damage repairs. Our Middle Tennessee plumbers respond quickly to protect your home and restore your peace of mind.</p>
        </div>
      </section>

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
              <p>We complete your drain cleaning efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert drain cleaning throughout Middle Tennessee. We understand the unique drainage challenges of Middle Tennessee's clay soil and tree root infiltration.</p>
          <LocationsGrid title="" subtitle="" maxLocations={12} />
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="drain_cleaning_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'drain_cleaning'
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

export default DrainCleaningPage;