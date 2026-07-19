import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { LocationsGrid } from '../../components/LocationsGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const LeakDetectionRepairPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Leak Detection Repair Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Leak Detection Nashville, TN | Advantage Plumbing";
  const heroSubtitle = "With over 20 years serving Middle Tennessee families, Advantage Plumbing delivers reliable leak detection and repair with transparent pricing and 24/7 emergency availability. As a 100% family-owned business, we treat your home like our own.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: 'Leak Detection Repair',
        location: 'service_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Leak Detection Nashville TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable leak detection in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Leak Detection Nashville, Water Leak Repair, hidden water leak detection Middle Tennessee" />
        <link rel="canonical" href="/services/leak-detection-repair" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Leak Detection & Repair Services",
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "areaServed": "Middle Tennessee"
            },
            "serviceType": "Leak Detection",
            "description": "Professional leak detection and repair to find and fix hidden water leaks throughout your home"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="service-definition">
        <div className="container">
          <h2>What Is Leak Detection & Repair?</h2>
          <p>Leak detection and repair involves finding and fixing hidden water leaks throughout your home using advanced detection equipment and professional repair techniques. At Advantage Plumbing, our certified technicians use electronic leak detectors, thermal imaging, and pressure testing to locate concealed leaks behind walls, under slabs, and in underground pipes. This comprehensive service includes pipe repair, slab leak repair, and water line restoration, all performed to strict Tennessee plumbing codes.</p>
          <p>Whether you're dealing with unexplained water bill increases, damp spots on walls or floors, or musty odors and mold growth, our experienced team provides lasting solutions that protect your Middle Tennessee home and family.</p>
        </div>
      </section>

      <section className="value-proposition">
        <div className="container">
          <h2>Why Is Professional Leak Detection Important?</h2>
          <div className="value-grid">
            <div className="value-item">
              <h3><strong>Prevent Catastrophic Water Damage</strong></h3>
              <p>Professional leak detection prevents hidden leaks from causing foundation damage, structural failures, and extensive mold growth that can cost tens of thousands in repairs and make homes uninhabitable.</p>
            </div>
            <div className="value-item">
              <h3><strong>Eliminate Utility Bill Waste</strong></h3>
              <p>Early leak detection stops hidden water waste that can inflate utility bills by hundreds monthly, saving Middle Tennessee families thousands annually through prompt identification and repair of concealed leaks.</p>
            </div>
            <div className="value-item">
              <h3><strong>Protect Health & Safety</strong></h3>
              <p>Licensed leak detection prevents mold growth, structural instability, and electrical hazards from water infiltration, protecting your family from respiratory illness and maintaining a safe living environment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="diagnostic-triggers">
        <div className="container">
          <h2>When Should You Call Advantage Plumbing for Leak Detection?</h2>
          <div className="symptoms-grid">
            <div className="symptom-item">✓ Unexplained water bill increases</div>
            <div className="symptom-item">✓ Damp spots on walls or floors</div>
            <div className="symptom-item">✓ Musty odors or mold growth</div>
            <div className="symptom-item">✓ Sound of running water when nothing is on</div>
            <div className="symptom-item">✓ Foundation cracks or settling</div>
            <div className="symptom-item">✓ Low water pressure throughout home</div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <h2>Our Advanced Detection Process</h2>
          <div className="process-grid">
            <div className="process-step"><div className="step-number">1</div><h3><strong>Schedule Professional Assessment</strong></h3><p>Call 615 781-1239 for immediate leak detection service. We use advanced equipment to locate hidden leaks without damage to your property.</p></div>
            <div className="process-step"><div className="step-number">2</div><h3><strong>Advanced Detection & Location</strong></h3><p>Our technicians use electronic detectors, thermal imaging, and pressure testing to pinpoint exact leak locations with minimal disruption to your home.</p></div>
            <div className="process-step"><div className="step-number">3</div><h3><strong>Expert Repair & Restoration</strong></h3><p>We complete targeted repairs using the least invasive methods, restore affected areas, and provide preventive recommendations for future protection.</p></div>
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
              <ContactForm source="leak_detection_form" onSubmitSuccess={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'contact_form_success', { source: 'leak_detection' });
                }
              }} />
            </div>
            <div className="contact-methods">
              <div className="contact-method"><h3><strong>Call Direct:</strong></h3><a href="tel:6157811239" className="phone-link">615 781-1239</a></div>
              <div className="contact-method"><h3><strong>Email:</strong></h3><a href="mailto:Info@advantageplumbingtn.com">Info@advantageplumbingtn.com</a></div>
              <div className="why-choose"><h3><strong>Why Choose Advantage Plumbing:</strong></h3><ul className="benefits-list"><li>✓ 20+ years of Middle Tennessee experience</li><li>✓ 100% family-owned and operated</li><li>✓ Fully licensed and insured</li><li>✓ Advanced leak detection equipment</li><li>✓ 24/7 emergency service available</li></ul></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LeakDetectionRepairPage;