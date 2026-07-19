import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const BrentwoodPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Brentwood Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Brentwood Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Brentwood families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Brentwood residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Brentwood',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Brentwood Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Brentwood, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Brentwood Plumber, Emergency Plumber Brentwood TN, Local Plumber Brentwood, luxury home plumbing Brentwood" />
        <link rel="canonical" href="/locations/brentwood-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Brentwood`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Brentwood",
              "addressRegion": "TN"
            },
            "priceRange": "$$",
            "openingHours": "Mo-Su 00:00-23:59"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="local-review-section">
        <div className="container">
          <div className="local-review">
            ⭐️⭐️⭐️⭐️⭐️ "Exceptional service in Brentwood! Professional team that respects our luxury home." – Brentwood Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Brentwood Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Luxury Home Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Brentwood</li>
                <li>• Smart home plumbing integration</li>
                <li>• High-end fixture installations and repairs</li>
                <li>• Concierge-level service standards</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Premium Residential Services</strong></h3>
              <ul>
                <li>• <a href="/services/bathroom-plumbing">Bathroom plumbing</a> for luxury renovations</li>
                <li>• <a href="/services/water-heater-service">Water heater service</a> and tankless systems</li>
                <li>• <a href="/services/kitchen-plumbing">Kitchen plumbing</a> for gourmet spaces</li>
                <li>• <a href="/services/leak-detection-repair">Leak detection</a> with minimal disruption</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Brentwood Specialized Services</strong></h3>
              <ul>
                <li>• Luxury community plumbing standards</li>
                <li>• Smart home integration and automation</li>
                <li>• High-end appliance connections and service</li>
                <li>• Whole-home water filtration systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Brentwood Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={12} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Brentwood Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Luxury Community Specialists</strong></h3>
              <p>Brentwood's upscale neighborhoods demand exceptional plumbing services. From Governors Club to Meadowgreen, our team delivers the white-glove service and technical expertise that Brentwood homeowners expect and deserve.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Smart Home Integration</strong></h3>
              <p>Brentwood leads Middle Tennessee in smart home technology. We specialize in integrating advanced plumbing controls, leak detection systems, and automated water management that complement today's connected luxury homes.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Williamson County Excellence</strong></h3>
              <p>Brentwood's strict building standards and homeowner expectations require meticulous attention to detail. We maintain the highest quality standards that align with Brentwood's reputation as a premier community.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="brentwood-faq">
        <div className="container">
          <h2>Brentwood Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Brentwood?</h3>
            <p><strong>Plumbing services typically range from $250 to $900 in Brentwood, reflecting luxury service standards and high-end fixture requirements. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Brentwood customers.</strong></p>
            <p>Brentwood's luxury homes often feature premium fixtures and complex systems that require specialized expertise. Our pricing reflects the quality materials, advanced techniques, and exceptional service standards that Brentwood homeowners expect from their service providers.</p>
          </div>

          <div className="faq-item">
            <h3>Do you service smart home plumbing systems in Brentwood?</h3>
            <p><strong>Yes, Advantage Plumbing specializes in smart home plumbing integration throughout Brentwood's tech-forward luxury communities. We install and service automated leak detection, smart water heaters, and connected plumbing controls.</strong></p>
            <p>Brentwood homeowners are early adopters of smart home technology. Our technicians stay current with the latest plumbing automation systems, ensuring seamless integration with your home's existing smart infrastructure while maintaining optimal performance.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Brentwood?</h3>
            <p><strong>Our Brentwood plumbing service includes concierge-level attention with protective measures for luxury finishes, detailed progress updates, and comprehensive cleanup. We respect your investment and maintain Brentwood's service standards.</strong></p>
            <p>Brentwood homeowners invest significantly in their properties and expect exceptional care from service providers. We use premium protective materials, communicate proactively, and ensure every detail meets the exacting standards expected in Brentwood's luxury market.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="brentwood_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'brentwood_location'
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
                  <li>✓ Luxury home plumbing specialists</li>
                  <li>✓ Smart home integration expertise</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BrentwoodPage;