import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const EmergencyPlumbingPage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Emergency Plumbing Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  // H1 format per MASTER_CONTEXT.md: Primary Keyword + Geographic Modifier
  const heroTitle = "Emergency Plumber Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers 24/7 emergency plumbing with transparent pricing and immediate availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    // Track service page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Emergency Plumbing',
        location: 'service_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Emergency Plumber Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need emergency plumber in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Emergency Plumber Nashville, 24/7 Plumbing Service, licensed family plumbing contractor Nashville, burst pipe emergency repair" />
        <link rel="canonical" href="/services/emergency-plumbing" />
        
        {/* Service-Specific Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "24/7 Emergency Plumbing Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Emergency Plumbing",
            "description": "24/7 urgent plumbing repairs and services for burst pipes, water leaks, and severe drain backups"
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
          <h2>What Is Emergency Plumbing Service?</h2>
          <p>Emergency plumbing service involves immediate 24/7 response to urgent plumbing failures including burst pipes, severe leaks, sewage backups, and water heater failures. At Advantage Plumbing, our certified technicians respond within 60-90 minutes with fully-stocked vehicles to minimize water damage and restore essential plumbing function. This comprehensive service includes water shut-off, damage mitigation, and emergency repairs, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with burst pipes, no hot water, or sewage backup emergencies, our experienced team provides immediate solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      {/* Section 2: Value Proposition per content-templates.md */}
      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Emergency Plumbing Important?</h2>
          <p>Professional emergency plumbing service protects your home and family in three critical ways:</p>
          
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Costly Water Damage</strong></h3>
              <p>Immediate emergency response prevents catastrophic flooding that can destroy flooring, furniture, and structural elements, avoiding tens of thousands in water damage restoration costs and mold remediation.</p>
            </div>
            <div className="value-item">
              <h3><strong>Restore Essential Services</strong></h3>
              <p>24/7 emergency plumbing restores critical water and sewage systems immediately, preventing health hazards and ensuring your Middle Tennessee family can remain safely in their home during crises.</p>
            </div>
            <div className="value-item">
              <h3><strong>Ensure Safety & Code Compliance</strong></h3>
              <p>Licensed emergency plumbing ensures immediate safety from gas leaks, electrical hazards, and sewage exposure while maintaining adherence to Tennessee emergency repair codes and insurance requirements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: When to Call per content-templates.md */}
      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Emergency Service?</h2>
          <p>Call us immediately - don't wait! Contact our emergency line if you experience:</p>
          
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Burst pipes or water leaks</div>
            <div className="symptom-item">✓ No hot water throughout home</div>
            <div className="symptom-item">✓ Severe drain backups or sewage overflow</div>
            <div className="symptom-item">✓ Gas smell near water heater or appliances</div>
            <div className="symptom-item">✓ Frozen pipes in winter weather</div>
            <div className="symptom-item">✓ Multiple fixture failures simultaneously</div>
          </div>
          
          <p><strong>Emergency situations require immediate action</strong> - every minute counts in preventing catastrophic damage. Our Middle Tennessee emergency plumbers are standing by 24/7 to protect your home and restore essential services.</p>
        </div>
      </section>

      {/* Section 4: Emergency Response Process */}
      <section className="process-section">
        <div className="container">
          <h2>Our Emergency Response Process</h2>
          <div className="process-grid">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3><strong>Immediate Response - Call 615 781-1239</strong></h3>
              <p>Our 24/7 emergency line connects you directly to our dispatch. We respond within 60-90 minutes throughout Middle Tennessee, day or night.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3><strong>Damage Mitigation & Assessment</strong></h3>
              <p>We immediately stop water flow, assess damage, and provide emergency stabilization to prevent further destruction to your property.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3><strong>Emergency Repair & Restoration</strong></h3>
              <p>We complete emergency repairs with materials on our trucks, restore essential services, and provide permanent repair scheduling if needed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Service Areas per content-templates.md */}
      <section className="service-areas">
        <div className="container">
          <h2>24/7 Emergency Coverage - Middle Tennessee</h2>
          <p>Advantage Plumbing provides round-the-clock emergency plumbing throughout Middle Tennessee. We understand that emergencies don't wait for business hours.</p>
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
          <h2>Plumbing Emergency? Call Now - We're Available 24/7!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="emergency_plumbing_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'emergency_plumbing'
                    });
                  }
                }}
              />
            </div>
            
            <div className="contact-methods">
              <div className="contact-method">
                <h3><strong>Emergency Line - Call Now:</strong></h3>
                <a href="tel:6157811239" className="phone-link">615 781-1239</a>
              </div>
              
              <div className="contact-method">
                <h3><strong>Email (Non-Emergency):</strong></h3>
                <a href="mailto:Info@advantageplumbingtn.com">Info@advantageplumbingtn.com</a>
              </div>
              
              <div className="why-choose">
                <h3><strong>Why Choose Advantage Emergency:</strong></h3>
                <ul className="benefits-list">
                  <li>✓ 20+ years of emergency response experience</li>
                  <li>✓ 100% family-owned and operated</li>
                  <li>✓ Fully licensed and insured</li>
                  <li>✓ 60-90 minute response time</li>
                  <li>✓ Fully-stocked emergency vehicles</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EmergencyPlumbingPage;