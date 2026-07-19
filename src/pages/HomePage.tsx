import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../components/HeroSection';
import { ServicesGrid } from '../components/ServicesGrid';
import { LocationsGrid } from '../components/LocationsGrid';
import { ContactForm } from '../components/ContactForm';
import { BUSINESS_INFO } from '../data/businessInfo';

const HomePage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Homepage',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const handleCTAClick = () => {
    // Track CTA click and scroll to form
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'cta_click', {
        button_text: 'Get My Risk-Free Quote',
        location: 'homepage_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  // H1 format per MASTER_CONTEXT.md: keyword + location + TN
  const heroTitle = "Plumber Nashville TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable plumbing services with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  return (
    <>
      <Helmet>
        <title>Plumber Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumbing in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="plumber Nashville, emergency plumber Tennessee, bathroom plumbing, kitchen plumbing, water heater repair" />
        <link rel="canonical" href="/" />
        
        {/* Local Business Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://advantageplumbingtn.com",
            "name": BUSINESS_INFO.name,
            "description": "Professional plumbing services for Middle Tennessee families",
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "State",
              "name": "Tennessee"
            },
            "serviceArea": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": "36.1627",
                "longitude": "-86.7816"
              },
              "geoRadius": "50000"
            },
            "priceRange": "$$",
            "openingHours": "Mo-Su 00:00-23:59",
            "paymentAccepted": "Cash, Check, Credit Card"
          })}
        </script>
      </Helmet>

      <HeroSection 
        title={heroTitle}
        subtitle={heroSubtitle}
        onCTAClick={handleCTAClick}
      />

      <ServicesGrid 
        title="Expert Plumbing Services"
        subtitle="Professional solutions for all your plumbing needs"
        maxServices={8}
      />

      {/* Service Areas Grid per content-templates.md */}
      <section className="service-areas-section">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert plumbing services throughout Middle Tennessee. We understand the unique plumbing challenges of Middle Tennessee's clay soil and seasonal temperature changes.</p>
          <LocationsGrid 
            title=""
            subtitle=""
            maxLocations={12}
          />
        </div>
      </section>

      {/* AEO Section: What Is Professional Plumbing Service? */}
      <section className="definition-section">
        <div className="container">
          <h2>What Is Professional Plumbing Service?</h2>
          <div className="aeo-answer">
            <p><strong>Professional plumbing service involves comprehensive diagnosis, repair, and installation of water supply and drainage systems by licensed Tennessee technicians, ensuring safety, efficiency, and code compliance for Middle Tennessee homes.</strong></p>
          </div>
          <p>At Advantage Plumbing, our certified technicians handle water heaters, drain lines, fixtures, and emergency repairs, ensuring optimal functionality and safety. This comprehensive service includes leak detection, pipe replacement, and fixture installation, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with clogged drains, water heater failures, or bathroom renovations, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      {/* Value Proposition Section per content-templates.md */}
      <section className="value-section">
        <div className="container">
          <h2>Why Is Professional Plumbing Important?</h2>
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional plumbing maintenance prevents burst pipes, hidden leaks, and structural damage that can cost thousands in repairs and create dangerous mold conditions in your home.</p>
            </div>
            <div className="value-item">
              <h3><strong>Lower Your Utility Bills</strong></h3>
              <p>Efficient fixtures, sealed connections, and properly maintained systems significantly reduce water waste and energy consumption, saving Middle Tennessee families hundreds annually.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Safety & Code Compliance</strong></h3>
              <p>Licensed installation ensures proper water pressure, temperature control, and adherence to Tennessee health codes, protecting your family from scalding, contamination, and gas hazards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* When to Call Section per content-templates.md */}
      <section className="triggers-section">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Low water pressure or discolored water</div>
            <div className="symptom-item">✓ Persistent drain clogs or gurgling sounds</div>
            <div className="symptom-item">✓ Water heater producing cold or lukewarm water</div>
            <div className="symptom-item">✓ Visible leaks or unexplained water bill increases</div>
            <div className="symptom-item">✓ Toilet constantly running or difficult to flush</div>
            <div className="symptom-item">✓ Sewage odors or water backing up in fixtures</div>
          </div>
          <p><strong>Early action prevents catastrophic plumbing failures</strong> that can cost thousands in water damage repairs. Our Middle Tennessee plumbers respond quickly to protect your home and restore your peace of mind.</p>
        </div>
      </section>

      {/* 3-Step Process per content-templates.md */}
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
              <p>We complete your plumbing service efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Footer per content-templates.md */}
      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="homepage_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'homepage'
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

      <section className="emergency-cta">
        <div className="container">
          <div className="emergency-content">
            <h2>Plumbing Emergency?</h2>
            <p>Don't wait - we're available 24/7 for urgent plumbing repairs throughout Middle Tennessee.</p>
            <a 
              href={`tel:${BUSINESS_INFO.phone}`} 
              className="emergency-button"
              onClick={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'emergency_phone_click', {
                    source: 'homepage_emergency_cta'
                  });
                }
              }}
            >
              🚨 Call Now: (615) 781-1239
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;