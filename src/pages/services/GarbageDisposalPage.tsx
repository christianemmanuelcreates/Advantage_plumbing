import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const GarbageDisposalPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Garbage Disposal Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Garbage Disposal Repair Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable garbage disposal service with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Garbage Disposal',
        location: 'service_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Garbage Disposal Repair Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable garbage disposal repair in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Garbage Disposal Repair Nashville, Disposal Installation, garbage disposal replacement Franklin TN" />
        <link rel="canonical" href="/services/garbage-disposal" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Garbage Disposal Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Garbage Disposal",
            "description": "Professional garbage disposal installation, repair, and maintenance services for kitchen convenience"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="service-definition">
        <div className="container">
          <h2>What Is Garbage Disposal Service?</h2>
          <p>Garbage disposal service involves installation, repair, and maintenance of kitchen waste disposal units to safely grind and flush food scraps. At Advantage Plumbing, our certified technicians handle motor replacements, jam clearing, and complete unit installations, ensuring optimal grinding performance and proper drainage. This comprehensive service includes electrical connections, plumbing integration, and safety system checks, all performed to strict Tennessee plumbing and electrical codes.</p>
          <p>Whether you're dealing with disposal not turning on, strange grinding noises, or frequent clogs and jams, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Garbage Disposal Service Important?</h2>
          <p>Professional garbage disposal service protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Kitchen Flooding</strong></h3>
              <p>Professional disposal service prevents leaks and connection failures that can cause kitchen flooding, damage cabinetry, and create mold conditions requiring thousands in remediation costs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Electrical Safety</strong></h3>
              <p>Licensed disposal installation ensures proper electrical connections and GFCI protection, preventing electrocution hazards and electrical fires that can endanger your Middle Tennessee family.</p>
            </div>
            <div className="value-item">
              <h3><strong>Maximize Kitchen Efficiency</strong></h3>
              <p>Professional disposal service ensures optimal grinding performance and prevents drain clogs, maintaining kitchen convenience and avoiding expensive plumbing backups and repairs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Disposal Service?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Disposal not turning on</div>
            <div className="symptom-item">✓ Strange grinding noises</div>
            <div className="symptom-item">✓ Frequent clogs or jams</div>
            <div className="symptom-item">✓ Water leaking from unit</div>
            <div className="symptom-item">✓ Persistent odors from disposal</div>
            <div className="symptom-item">✓ Reset button trips frequently</div>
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
              <p>We complete your disposal service efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert garbage disposal service throughout Middle Tennessee. We understand the unique kitchen needs of Middle Tennessee families.</p>
          <LocationsGrid title="" subtitle="" maxLocations={12} />
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="garbage_disposal_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'garbage_disposal'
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

export default GarbageDisposalPage;