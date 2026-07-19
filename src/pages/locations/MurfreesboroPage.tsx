import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const MurfreesboroPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Murfreesboro Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Murfreesboro Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Murfreesboro families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Murfreesboro residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Murfreesboro',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Murfreesboro Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Murfreesboro, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Murfreesboro Plumber, Emergency Plumber Murfreesboro TN, Local Plumber Murfreesboro, MTSU area plumbing" />
        <link rel="canonical" href="/locations/murfreesboro-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Murfreesboro`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Murfreesboro",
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
            ⭐️⭐️⭐️⭐️⭐️ "Great plumber in Murfreesboro! Helped us with our new construction plumbing perfectly." – Murfreesboro Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Murfreesboro Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>New Construction Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Murfreesboro</li>
                <li>• New construction plumbing rough-in</li>
                <li>• Builder partnerships and project management</li>
                <li>• MTSU area student housing specialists</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Residential Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/bathroom-plumbing">Bathroom plumbing</a> for new and existing homes</li>
                <li>• <a href="/services/water-heater-service">Water heater service</a> and energy-efficient upgrades</li>
                <li>• <a href="/services/drain-cleaning">Drain cleaning</a> and maintenance</li>
                <li>• <a href="/services/emergency-plumbing">Emergency plumbing</a> for urgent repairs</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Murfreesboro Specialized Services</strong></h3>
              <ul>
                <li>• Rapidly growing community plumbing needs</li>
                <li>• New construction and development projects</li>
                <li>• MTSU area rental property maintenance</li>
                <li>• Rutherford County building code compliance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Murfreesboro Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={12} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Murfreesboro Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Growing Community Specialists</strong></h3>
              <p>Murfreesboro is one of Tennessee's fastest-growing cities. Our team understands the unique challenges of new construction, infrastructure demands, and the plumbing needs of both new developments and established neighborhoods.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>MTSU Area Experience</strong></h3>
              <p>From campus housing to student rentals near Middle Tennessee State University, we provide reliable plumbing services that meet the demands of the university community while maintaining property values for landlords and homeowners.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Rutherford County Compliance</strong></h3>
              <p>Murfreesboro's growth brings evolving building codes and infrastructure requirements. We stay current with all Rutherford County plumbing regulations, ensuring every project meets local standards and inspection requirements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="murfreesboro-faq">
        <div className="container">
          <h2>Murfreesboro Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Murfreesboro?</h3>
            <p><strong>Plumbing services typically range from $150 to $600 in Murfreesboro, reflecting competitive rates for the growing community. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Murfreesboro customers.</strong></p>
            <p>Murfreesboro's mix of new construction and established homes creates varied plumbing service needs. Our experienced technicians assess each situation and provide accurate estimates that reflect both the technical requirements and competitive market rates expected in this growing community.</p>
          </div>

          <div className="faq-item">
            <h3>Do you service new construction in Murfreesboro?</h3>
            <p><strong>Yes, Advantage Plumbing specializes in new construction plumbing throughout Murfreesboro's rapidly expanding neighborhoods. We partner with builders and provide comprehensive rough-in and finish plumbing services.</strong></p>
            <p>Murfreesboro's construction boom requires experienced plumbing contractors who understand modern building techniques and local code requirements. Our team works efficiently with builders to keep projects on schedule while ensuring quality installations.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Murfreesboro?</h3>
            <p><strong>Our Murfreesboro plumbing service takes 1-4 hours depending on complexity and includes clear communication, protective measures, and complete cleanup. We work efficiently while maintaining high quality standards.</strong></p>
            <p>Murfreesboro homeowners value reliable service and fair pricing. We arrive prepared, explain all work clearly, use protective measures throughout your home, and ensure complete satisfaction before considering any job finished in this community-focused city.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="murfreesboro_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'murfreesboro_location'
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
                  <li>✓ New construction specialists</li>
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

export default MurfreesboroPage;