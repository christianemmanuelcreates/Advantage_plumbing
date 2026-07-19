import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const KitchenPlumbingPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Kitchen Plumbing Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Kitchen Plumbing Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable kitchen plumbing with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Kitchen Plumbing',
        location: 'service_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Kitchen Plumbing Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable kitchen plumbing in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Kitchen Plumbing Nashville, Kitchen Sink Repair, dishwasher connection Nashville, garbage disposal installation" />
        <link rel="canonical" href="/services/kitchen-plumbing" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Kitchen Plumbing Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Kitchen Plumbing",
            "description": "Complete kitchen plumbing solutions and appliance connections for dishwashers, sinks, and disposals"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="service-definition">
        <div className="container">
          <h2>What Is Kitchen Plumbing?</h2>
          <p>Kitchen plumbing involves comprehensive water supply and drainage systems for sinks, dishwashers, garbage disposals, and appliance connections. At Advantage Plumbing, our certified technicians handle supply line installations, appliance hookups, and drain system maintenance, ensuring optimal water flow and waste removal. This comprehensive service includes dishwasher connections, disposal installations, and fixture upgrades, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with dishwasher connection issues, garbage disposal problems, or kitchen sink drainage, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Kitchen Plumbing Important?</h2>
          <p>Professional kitchen plumbing protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional kitchen plumbing prevents appliance leaks and dishwasher failures that can damage cabinetry, flooring, and create mold conditions, avoiding expensive kitchen renovations and structural repairs.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Food Safety & Hygiene</strong></h3>
              <p>Proper kitchen plumbing maintains sanitary conditions, prevents cross-contamination, and ensures clean water supply for cooking and cleaning, protecting your family's health and food safety.</p>
            </div>
            <div className="value-item">
              <h3><strong>Maximize Appliance Efficiency</strong></h3>
              <p>Licensed kitchen plumbing ensures optimal dishwasher performance, proper drainage, and appliance longevity, saving Middle Tennessee families hundreds in premature appliance replacement costs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Kitchen Service?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Dishwasher connection issues</div>
            <div className="symptom-item">✓ Garbage disposal problems</div>
            <div className="symptom-item">✓ Kitchen sink drainage issues</div>
            <div className="symptom-item">✓ Appliance water supply problems</div>
            <div className="symptom-item">✓ Foul odors from drains or disposal</div>
            <div className="symptom-item">✓ Water pooling under appliances</div>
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
              <p>We complete your kitchen plumbing efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert kitchen plumbing throughout Middle Tennessee. We understand the unique plumbing challenges of Middle Tennessee's clay soil and seasonal temperature changes.</p>
          <LocationsGrid title="" subtitle="" maxLocations={12} />
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="kitchen_plumbing_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'kitchen_plumbing'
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

export default KitchenPlumbingPage;