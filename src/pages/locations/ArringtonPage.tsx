import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const ArringtonPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Arrington Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Arrington Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Arrington families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Arrington residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Arrington',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Arrington Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Arrington, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Arrington Plumber, Emergency Plumber Arrington TN, Local Plumber Arrington, Williamson County plumbing" />
        <link rel="canonical" href="/locations/arrington-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Arrington`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Arrington",
              "addressRegion": "TN"
            },
            "priceRange": "$",
            "openingHours": "Mo-Su 00:00-23:59"
          })}
        </script>
      </Helmet>

      <HeroSection title={heroTitle} subtitle={heroSubtitle} onCTAClick={handleCTAClick} />

      <section className="local-review-section">
        <div className="container">
          <div className="local-review">
            ⭐️⭐️⭐️⭐️⭐️ "Excellent plumber in Arrington! They made the trip out here and did great work." – Arrington Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Essential Plumbing Services for Arrington Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Rural Community Services</strong></h3>
              <ul>
                <li>• Emergency plumbing response in Arrington</li>
                <li>• Rural property plumbing expertise</li>
                <li>• Extended service area commitment</li>
                <li>• Williamson County compliance</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Core Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/water-heater-service">Water heater service</a> and repair</li>
                <li>• <a href="/services/well-pump-service">Well pump service</a> (if available)</li>
                <li>• <a href="/services/pipe-repair-replacement">Pipe repair</a> and replacement</li>
                <li>• <a href="/services/emergency-plumbing">Emergency plumbing</a> repairs</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Arrington Specialized Services</strong></h3>
              <ul>
                <li>• Rural and country property focus</li>
                <li>• Extended travel for service calls</li>
                <li>• Honest work and fair pricing</li>
                <li>• Country community reliability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Arrington Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={8} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Arrington Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Rural Property Experience</strong></h3>
              <p>Arrington's rural setting requires plumbing contractors who understand country property challenges. Our team has experience with well systems, septic considerations, and the unique needs of rural Middle Tennessee homes.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Extended Service Commitment</strong></h3>
              <p>Arrington represents our commitment to serve all Middle Tennessee communities, regardless of distance. We maintain the same quality standards and customer service throughout our entire coverage area.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="arrington-faq">
        <div className="container">
          <h2>Arrington Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Arrington?</h3>
            <p><strong>Plumbing services typically range from $150 to $500 in Arrington, with honest pricing that includes travel to this rural community. Advantage Plumbing provides transparent, upfront pricing with no hidden fees.</strong></p>
            <p>Arrington residents deserve fair pricing that reflects quality service without excessive travel charges. Our rates include appropriate travel considerations while maintaining competitive pricing for this rural community.</p>
          </div>

          <div className="faq-item">
            <h3>Do you travel to Arrington for service calls?</h3>
            <p><strong>Yes, Advantage Plumbing regularly services Arrington and surrounding rural areas as part of our extended coverage commitment throughout Middle Tennessee.</strong></p>
            <p>Arrington may be rural, but that doesn't mean residents should accept substandard service. We make the trip to provide the same professional plumbing service that all Middle Tennessee communities deserve.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="arrington_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'arrington_location'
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
                  <li>✓ Rural property expertise</li>
                  <li>✓ Extended coverage area service</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ArringtonPage;