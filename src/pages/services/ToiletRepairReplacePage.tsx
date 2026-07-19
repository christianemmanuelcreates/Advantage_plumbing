import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const ToiletRepairReplacePage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Toilet Repair Replace Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  // H1 format per MASTER_CONTEXT.md: Primary Keyword + Geographic Modifier
  const heroTitle = "Toilet Replacement Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable toilet repair and replacement with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    // Track service page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Toilet Repair Replace',
        location: 'service_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Toilet Replacement Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable toilet repair in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Toilet Replacement Nashville, Toilet Repair TN, clogged toilet emergency repair Nashville, high-efficiency toilet installation" />
        <link rel="canonical" href="/services/toilet-repair-replace" />
        
        {/* Service-Specific Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Toilet Repair & Replacement Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Toilet Repair",
            "description": "Professional toilet repair and replacement services for persistent clogs, leaks, and efficiency issues"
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
          <h2>What Is Toilet Repair & Replacement?</h2>
          <p>Toilet repair and replacement involves diagnosing and fixing persistent clogs, base leaks, and porcelain cracks in residential toilets. At Advantage Plumbing, our certified technicians handle wax ring replacements, flush valve repairs, and complete toilet installations, ensuring proper function and water efficiency. This comprehensive service includes leak detection, component replacement, and upgrading to modern water-saving models, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with constant running, difficult flushing, or rocking toilets, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      {/* Section 2: Value Proposition per content-templates.md */}
      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Toilet Service Important?</h2>
          <p>Professional toilet repair and replacement protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Professional toilet service prevents hidden leaks at the base and wax ring that can cause subfloor rot, mold growth, and thousands in structural damage to bathroom floors and underlying joists.</p>
            </div>
            <div className="value-item">
              <h3><strong>Lower Your Utility Bills</strong></h3>
              <p>Modern high-efficiency toilets and proper repairs eliminate constant running and phantom flushes, saving Middle Tennessee families $150-300 annually through reduced water consumption and sewage charges.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Safety & Code Compliance</strong></h3>
              <p>Licensed toilet installation ensures proper sealing, secure mounting, and adherence to Tennessee plumbing codes, protecting your family from sewer gas exposure, contamination, and structural instability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: When to Call per content-templates.md */}
      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Toilet Service?</h2>
          <p>Don't wait for a plumbing emergency. Contact us immediately if you notice:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Toilet constantly running or cycling</div>
            <div className="symptom-item">✓ Persistent clogs requiring frequent plunging</div>
            <div className="symptom-item">✓ Water pooling around the toilet base</div>
            <div className="symptom-item">✓ Toilet rocking or feeling loose</div>
            <div className="symptom-item">✓ Weak flush or incomplete bowl clearing</div>
            <div className="symptom-item">✓ Visible cracks in porcelain or tank</div>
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
              <p>We complete your toilet service efficiently, adhering to all local safety codes, and leave your home cleaner than we found it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Service Areas per content-templates.md */}
      <section className="service-areas">
        <div className="container">
          <h2>Proudly Serving Middle Tennessee</h2>
          <p>Advantage Plumbing provides expert toilet repair and replacement throughout Middle Tennessee. We understand the unique plumbing challenges of Middle Tennessee's clay soil and seasonal temperature changes.</p>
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
                source="toilet_repair_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'toilet_repair'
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

export default ToiletRepairReplacePage;