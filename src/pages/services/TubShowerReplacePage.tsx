import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const TubShowerReplacePage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Tub Shower Replace Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Tub Replacement Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable tub and shower replacement with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Tub Shower Replace',
        location: 'service_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Tub Replacement Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable tub replacement in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Tub Replacement Nashville, Walk-in Shower Install, convert bathtub to walk-in shower Brentwood, shower valve replacement and plumbing" />
        <link rel="canonical" href="/services/shower-tub-services" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Tub & Shower Replacement Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Tub Shower Replacement",
            "description": "Professional tub and shower replacement for safety upgrades and accessibility improvements"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="service-definition">
        <div className="container">
          <h2>What Is Tub & Shower Replacement?</h2>
          <p>Tub and shower replacement involves complete removal and installation of bathing fixtures, emphasizing safety upgrades and accessibility improvements for aging in place. At Advantage Plumbing, our certified technicians handle walk-in shower conversions, barrier-free entries, and modern fixture installations, ensuring optimal safety and water efficiency. This comprehensive service includes plumbing modifications, waterproofing, and accessibility features, all performed to strict Tennessee plumbing and ADA codes.</p>
          <p>Whether you're dealing with persistent mold or mildew growth, cracked or damaged surrounds, or difficulty entering/exiting safely, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Tub & Shower Replacement Important?</h2>
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Enhance Safety & Accessibility</strong></h3>
              <p>Professional tub and shower replacement eliminates slip hazards, provides grab bar installations, and creates barrier-free access, preventing falls and injuries that can require expensive medical treatment and home care.</p>
            </div>
            <div className="value-item">
              <h3><strong>Prevent Mold & Water Damage</strong></h3>
              <p>Modern shower systems and proper waterproofing eliminate persistent mold growth and hidden leaks that can cause structural damage, requiring thousands in remediation and reconstruction costs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Increase Home Value & Comfort</strong></h3>
              <p>Updated bathroom fixtures significantly increase home resale value while providing daily comfort and convenience for Middle Tennessee families through improved aesthetics and functionality.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Tub & Shower Service?</h2>
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Persistent mold or mildew growth</div>
            <div className="symptom-item">✓ Cracked or damaged surround</div>
            <div className="symptom-item">✓ Difficulty entering/exiting safely</div>
            <div className="symptom-item">✓ Outdated fixtures needing modernization</div>
            <div className="symptom-item">✓ Accessibility needs for aging in place</div>
            <div className="symptom-item">✓ Water pressure or temperature issues</div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <h2>Our Simple 3-Step Process</h2>
          <div className="process-grid">
            <div className="process-step"><div className="step-number">1</div><h3><strong>Schedule Your No-Obligation Estimate</strong></h3><p>Call 615 781-1239 or complete our online form. We'll schedule a convenient time that works with your Middle Tennessee lifestyle.</p></div>
            <div className="process-step"><div className="step-number">2</div><h3><strong>Professional Diagnostic & Transparent Quote</strong></h3><p>Our licensed technician provides upfront pricing with no hidden fees. You'll know exactly what to expect before we begin any work.</p></div>
            <div className="process-step"><div className="step-number">3</div><h3><strong>Efficient Execution & Clean Cleanup</strong></h3><p>We complete your tub and shower replacement efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p></div>
          </div>
        </div>
      </section>

      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <LocationsGrid title="" subtitle="" maxLocations={12} />
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm source="tub_shower_form" onSubmitSuccess={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'contact_form_success', { source: 'tub_shower' });
                }
              }} />
            </div>
            <div className="contact-methods">
              <div className="contact-method"><h3><strong>Call Direct:</strong></h3><a href="tel:6157811239" className="phone-link">615 781-1239</a></div>
              <div className="contact-method"><h3><strong>Email:</strong></h3><a href="mailto:Info@advantageplumbingtn.com">Info@advantageplumbingtn.com</a></div>
              <div className="why-choose"><h3><strong>Why Choose Advantage Plumbing:</strong></h3><ul className="benefits-list"><li>✓ 20+ years of Middle Tennessee experience</li><li>✓ 100% family-owned and operated</li><li>✓ Fully licensed and insured</li><li>✓ Transparent, upfront pricing</li><li>✓ 24/7 emergency service available</li></ul></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TubShowerReplacePage;