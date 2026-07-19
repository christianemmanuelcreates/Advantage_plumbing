import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const PipeRepairReplacementPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Pipe Repair Replacement Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Pipe Replacement Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable pipe repair and replacement with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Pipe Repair Replacement',
        location: 'service_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Pipe Replacement Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable pipe replacement in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Pipe Replacement Nashville, Pipe Repair TN, copper pipe replacement Middle Tennessee" />
        <link rel="canonical" href="/services/pipe-repair-replacement" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Pipe Repair & Replacement Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Pipe Repair",
            "description": "Comprehensive pipe repair and replacement services for lasting plumbing solutions"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="service-definition">
        <div className="container">
          <h2>What Is Pipe Repair & Replacement?</h2>
          <p>Pipe repair and replacement involves comprehensive diagnosis and restoration of water supply and drainage pipes throughout residential plumbing systems. At Advantage Plumbing, our certified technicians handle copper, PVC, and PEX pipe installations, corrosion repair, and complete system upgrades to ensure lasting water delivery and waste removal. This comprehensive service includes trenchless repair methods, pipe rerouting, and modern material upgrades, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with low water pressure, discolored water, or visible pipe corrosion, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Pipe Service Important?</h2>
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent System-Wide Failures</strong></h3>
              <p>Professional pipe repair prevents cascading failures that can shut down entire plumbing systems, cause extensive water damage, and require emergency excavation costing tens of thousands in repairs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Water Quality & Pressure</strong></h3>
              <p>Modern pipe replacement eliminates corrosion and mineral buildup that degrades water quality and reduces pressure, providing Middle Tennessee families with clean, reliable water throughout their homes.</p>
            </div>
            <div className="value-item">
              <h3><strong>Increase Property Value & Efficiency</strong></h3>
              <p>Updated plumbing systems significantly increase home resale value while reducing maintenance costs and insurance risks through reliable, code-compliant pipe installations that last decades.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Pipe Service?</h2>
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Low water pressure</div>
            <div className="symptom-item">✓ Discolored water</div>
            <div className="symptom-item">✓ Visible pipe corrosion</div>
            <div className="symptom-item">✓ Frequent pipe leaks</div>
            <div className="symptom-item">✓ Age of pipes exceeding 20-30 years</div>
            <div className="symptom-item">✓ Metallic taste in water</div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <h2>Our Comprehensive Pipe Service Process</h2>
          <div className="process-grid">
            <div className="process-step"><div className="step-number">1</div><h3><strong>Complete System Assessment</strong></h3><p>Call 615 781-1239 for thorough pipe evaluation. We assess water pressure, quality, and system condition to determine optimal repair approach.</p></div>
            <div className="process-step"><div className="step-number">2</div><h3><strong>Minimally Invasive Repair Plan</strong></h3><p>Our licensed technicians provide transparent pricing and use trenchless methods when possible to minimize disruption to your landscaping and home.</p></div>
            <div className="process-step"><div className="step-number">3</div><h3><strong>Professional Installation & Testing</strong></h3><p>We complete pipe repairs with modern materials, test all connections under pressure, and ensure optimal water flow throughout your Middle Tennessee home.</p></div>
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
              <ContactForm source="pipe_repair_form" onSubmitSuccess={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'contact_form_success', { source: 'pipe_repair' });
                }
              }} />
            </div>
            <div className="contact-methods">
              <div className="contact-method"><h3><strong>Call Direct:</strong></h3><a href="tel:6157811239" className="phone-link">615 781-1239</a></div>
              <div className="contact-method"><h3><strong>Email:</strong></h3><a href="mailto:Info@advantageplumbingtn.com">Info@advantageplumbingtn.com</a></div>
              <div className="why-choose"><h3><strong>Why Choose Advantage Plumbing:</strong></h3><ul className="benefits-list"><li>✓ 20+ years of Middle Tennessee experience</li><li>✓ 100% family-owned and operated</li><li>✓ Fully licensed and insured</li><li>✓ Modern pipe materials and methods</li><li>✓ 24/7 emergency service available</li></ul></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PipeRepairReplacementPage;