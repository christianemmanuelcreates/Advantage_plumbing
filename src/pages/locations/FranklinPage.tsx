import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const FranklinPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Franklin Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  const heroTitle = "Franklin Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Franklin families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Franklin residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Franklin',
        source: 'location_page_hero'
      });
    }
    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Franklin Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Franklin, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Franklin Plumber, Emergency Plumber Franklin TN, Local Plumber Franklin, historic home plumbing Franklin" />
        <link rel="canonical" href="/locations/franklin-location" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Franklin`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Franklin",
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
            ⭐️⭐️⭐️⭐️⭐️ "Best plumber in Franklin! Quick response and fair pricing for our historic home." – Franklin Homeowner
          </div>
        </div>
      </section>

      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Franklin Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Premium Emergency Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Franklin</li>
                <li>• Historic home emergency plumbing specialists</li>
                <li>• Luxury home water damage prevention</li>
                <li>• Priority scheduling for premium properties</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Historic Home Specialties</strong></h3>
              <ul>
                <li>• <a href="/services/bathroom-plumbing">Bathroom plumbing</a> preservation and updates</li>
                <li>• <a href="/services/water-heater-service">Water heater service</a> for period properties</li>
                <li>• <a href="/services/pipe-repair-replacement">Pipe replacement</a> maintaining historic integrity</li>
                <li>• <a href="/services/leak-detection-repair">Leak detection</a> for foundation preservation</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Franklin Premium Services</strong></h3>
              <ul>
                <li>• Historic downtown property plumbing updates</li>
                <li>• Luxury home fixture installations</li>
                <li>• Period-appropriate plumbing restorations</li>
                <li>• High-end bathroom and kitchen renovations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>Our Franklin Plumbing Services</h2>
          <ServicesGrid title="" subtitle="" maxServices={12} />
        </div>
      </section>

      <section className="local-expertise">
        <div className="container">
          <h2>Franklin Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Historic Downtown Specialists</strong></h3>
              <p>Franklin's historic downtown requires specialized plumbing knowledge. Our team understands the unique challenges of updating plumbing in Civil War-era homes and historic commercial properties while preserving architectural integrity and meeting modern codes.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Luxury Home Experience</strong></h3>
              <p>From Westhaven to Fieldstone Farms, we've served Franklin's premium neighborhoods with high-end plumbing solutions that match the quality and elegance expected in luxury communities.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Williamson County Compliance</strong></h3>
              <p>Franklin's stringent building codes require expert knowledge of local regulations. We ensure all work meets Williamson County standards and Historic Zoning Commission requirements where applicable.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="franklin-faq">
        <div className="container">
          <h2>Franklin Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Franklin?</h3>
            <p><strong>Plumbing services typically range from $200 to $800 in Franklin, reflecting premium service levels and historic home complexity. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Franklin customers.</strong></p>
            <p>Franklin's mix of historic homes and luxury properties requires specialized expertise that influences service costs. Our experienced technicians assess each unique situation and provide accurate estimates before beginning any work, with pricing that reflects the quality and care expected in Franklin's premium market.</p>
          </div>

          <div className="faq-item">
            <h3>Do you service historic homes in Franklin?</h3>
            <p><strong>Yes, Advantage Plumbing specializes in historic home plumbing throughout Franklin's downtown and surrounding historic districts. We understand preservation requirements and work within Historic Zoning Commission guidelines.</strong></p>
            <p>Franklin's historic properties require special care to maintain architectural integrity while updating plumbing systems. Our team has extensive experience working with period homes, understanding both modern plumbing needs and historic preservation requirements that make Franklin unique.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Franklin?</h3>
            <p><strong>Our Franklin plumbing service takes 1-4 hours depending on complexity and includes white-glove service standards expected in premium communities. We protect your home and provide detailed cleanup when finished.</strong></p>
            <p>Franklin homeowners expect exceptional service quality. We arrive in clean uniforms, use protective coverings throughout your home, provide detailed explanations of all work, and ensure complete satisfaction before considering any job finished in Franklin's discerning community.</p>
          </div>
        </div>
      </section>

      <section className="conversion-section" id="contactForm">
        <div className="container">
          <h2>Ready to Take the Next Step? Get Your No-Obligation Estimate Today!</h2>
          
          <div className="conversion-grid">
            <div className="contact-form-container">
              <ContactForm 
                source="franklin_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'franklin_location'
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
                  <li>✓ Historic home plumbing specialists</li>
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

export default FranklinPage;