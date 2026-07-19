import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const SinkReplacementPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Sink Replacement Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Sink Replacement Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable sink replacement with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Sink Replacement',
        location: 'service_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Sink Replacement Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable sink replacement in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Sink Replacement Nashville, Bathroom Sink Install, kitchen sink undermount installation Nolensville, fix cracked bathroom sink Murfreesboro" />
        <link rel="canonical" href="/services/sink-replacement" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Sink Replacement Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Sink Replacement",
            "description": "Professional kitchen and bathroom sink installations with leak-proof sealing and plumbing connections"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="service-definition">
        <div className="container">
          <h2>What Is Sink Replacement?</h2>
          <p>Sink replacement involves complete removal and installation of kitchen and bathroom sinks, including leak-proof sealing and plumbing connections for optimal functionality. At Advantage Plumbing, our certified technicians handle undermount, drop-in, and pedestal sink installations, ensuring proper support and water flow. This comprehensive service includes faucet mounting, drain connections, and cabinet modifications, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with cracks or chips in sink basin, staining that won't clean, or poor drainage, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Sink Replacement Important?</h2>
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional sink installation prevents leaks and connection failures that can damage cabinet wood, create mold conditions, and cause structural damage requiring expensive repairs and renovations.</p>
            </div>
            <div className="value-item">
              <h3><strong>Enhance Home Value & Aesthetics</strong></h3>
              <p>Modern sink replacement improves kitchen and bathroom appeal, increasing home resale value and providing daily convenience for Middle Tennessee families through improved functionality and style.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Proper Function & Hygiene</strong></h3>
              <p>Licensed sink installation ensures optimal drainage, proper sealing, and adherence to Tennessee health codes, maintaining sanitary conditions and preventing bacterial growth in damaged fixtures.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Sink Replacement?</h2>
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Cracks or chips in sink basin</div>
            <div className="symptom-item">✓ Staining that won't clean</div>
            <div className="symptom-item">✓ Poor drainage or frequent clogs</div>
            <div className="symptom-item">✓ Outdated or damaged fixtures</div>
            <div className="symptom-item">✓ Water damage around sink area</div>
            <div className="symptom-item">✓ Kitchen or bathroom renovation needs</div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <h2>Our Simple 3-Step Process</h2>
          <div className="process-grid">
            <div className="process-step"><div className="step-number">1</div><h3><strong>Schedule Your No-Obligation Estimate</strong></h3><p>Call 615 781-1239 or complete our online form. We'll schedule a convenient time that works with your Middle Tennessee lifestyle.</p></div>
            <div className="process-step"><div className="step-number">2</div><h3><strong>Professional Diagnostic & Transparent Quote</strong></h3><p>Our licensed technician provides upfront pricing with no hidden fees. You'll know exactly what to expect before we begin any work.</p></div>
            <div className="process-step"><div className="step-number">3</div><h3><strong>Efficient Execution & Clean Cleanup</strong></h3><p>We complete your sink replacement efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p></div>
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
              <ContactForm source="sink_replacement_form" onSubmitSuccess={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'contact_form_success', { source: 'sink_replacement' });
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

export default SinkReplacementPage;