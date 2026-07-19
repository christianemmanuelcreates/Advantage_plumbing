import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const NolenvillePage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Nolensville Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Nolensville Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Nolensville families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Nolensville residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Nolensville',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Nolensville Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Nolensville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Nolensville Plumber, Emergency Plumber Nolensville TN, Local Plumber Nolensville, Williamson County plumbing" />
        <link rel="canonical" href="/locations/nolensville-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Nolensville`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Nolensville",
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
            ⭐️⭐️⭐️⭐️⭐️ "Excellent plumber in Nolensville! They understand our growing community's needs." – Nolensville Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Nolensville Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Growing Community Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Nolensville</li>
                <li>• New development plumbing installations</li>
                <li>• Small-town community focus</li>
                <li>• Williamson County expertise</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Residential Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/bathroom-plumbing">Bathroom plumbing</a> upgrades and repairs</li>
                <li>• <a href="/services/kitchen-plumbing">Kitchen plumbing</a> for modern homes</li>
                <li>• <a href="/services/water-heater-service">Water heater service</a> and installation</li>
                <li>• <a href="/services/emergency-plumbing">Emergency plumbing</a> repairs</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Nolensville Specialized Services</strong></h3>
              <ul>
                <li>• Small-town personalized service approach</li>
                <li>• Growing community infrastructure support</li>
                <li>• Local family business partnerships</li>
                <li>• Community-focused pricing and service</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Nolensville Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={12} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Nolensville Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Small-Town Community Values</strong></h3>
              <p>Nolensville maintains its small-town charm while experiencing steady growth. Our plumbing services reflect this balance – personalized attention combined with modern expertise to serve both established residents and new families.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>New Development Experience</strong></h3>
              <p>Nolensville's controlled growth includes quality new developments that require reliable plumbing contractors. We partner with builders and homeowners to ensure new construction meets both modern standards and community expectations.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Williamson County Standards</strong></h3>
              <p>Located in prestigious Williamson County, Nolensville requires plumbing services that meet high county standards. Our work consistently exceeds local building codes while maintaining the community-focused approach Nolensville families expect.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="nolensville-faq">
        <div className="container">
          <h2>Nolensville Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Nolensville?</h3>
            <p><strong>Plumbing services typically range from $175 to $550 in Nolensville, with quality service reflecting Williamson County standards. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Nolensville customers.</strong></p>
            <p>Nolensville residents value both quality and fair pricing. Our rates reflect the professional service standards expected in Williamson County while maintaining the honest, community-focused approach that makes Nolensville special.</p>
          </div>

          <div className="faq-item">
            <h3>Do you work with new construction in Nolensville?</h3>
            <p><strong>Yes, Advantage Plumbing partners with builders and homeowners throughout Nolensville's new developments. We provide comprehensive plumbing services for both new construction and home improvements.</strong></p>
            <p>Nolensville's thoughtful growth includes quality new homes that deserve reliable plumbing systems. Our team works closely with the construction community to ensure new homes meet both building standards and homeowner expectations.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Nolensville?</h3>
            <p><strong>Our Nolensville plumbing service takes 1-3 hours typically and includes friendly, professional service with small-town courtesy. We take time to explain work and ensure complete satisfaction.</strong></p>
            <p>Nolensville families appreciate personal attention and clear communication. We take pride in providing the neighborly service approach that reflects Nolensville's community spirit while delivering professional results you can trust.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="nolensville_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'nolensville_location'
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
                  <li>✓ Community-focused service</li>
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

export default NolenvillePage;