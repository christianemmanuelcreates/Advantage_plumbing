import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../../components/HeroSection';
import { ContactForm } from '../../components/ContactForm';
import { ServicesGrid } from '../../components/ServicesGrid';
import { BUSINESS_INFO } from '../../data/businessInfo';

const NashvillePage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Nashville Plumber Service Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  // Location Hero Template per content-templates.md
  const heroTitle = "Nashville Plumber | Advantage Plumbing";
  const heroSubtitle = "Serving Nashville families for over 20 years, Advantage Plumbing is your trusted local plumber for emergency repairs, installations, and maintenance. As Nashville residents ourselves, we understand your community's unique plumbing needs.";

  const handleCTAClick = () => {
    // Track location page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: 'Nashville',
        source: 'location_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Nashville Plumber TN | Advantage Plumbing</title>
        <meta 
          name="description" 
          content="Need reliable plumber in Nashville, TN? Advantage Plumbing offers 20+ years of local experience, fast 24/7 emergency service, and no-obligation estimates. Call 615 781-1239 today!" 
        />
        <meta name="keywords" content="Nashville Plumber, Emergency Plumber Nashville TN, Local Plumber Nashville, licensed family plumbing contractor Nashville" />
        <link rel="canonical" href="/locations/nashville" />
        
        {/* Location-Specific Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - Nashville`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": "Nashville",
              "addressRegion": "TN"
            },
            "serviceArea": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": "36.1627",
                "longitude": "-86.7816"
              },
              "geoRadius": "25000"
            },
            "priceRange": "$$",
            "openingHours": "Mo-Su 00:00-23:59"
          })}
        </script>
      </Helmet>

      <HeroSection 
        title={heroTitle}
        subtitle={heroSubtitle}
        onCTAClick={handleCTAClick}
      />

      {/* Local Review per content-templates.md */}
      <section className="local-review-section">
        <div className="container">
          <div className="local-review">
            ⭐️⭐️⭐️⭐️⭐️ "Best plumber in Nashville! Quick response and fair pricing." – Nashville Homeowner
          </div>
        </div>
      </section>

      {/* Location Services Section per content-templates.md */}
      <section className="location-services">
        <div className="container">
          <h2>Complete Plumbing Services for Nashville Homes</h2>
          
          <div className="service-categories">
            <div className="service-category">
              <h3><strong>Emergency Plumbing Services</strong></h3>
              <ul>
                <li>• 24/7 emergency response throughout Nashville</li>
                <li>• Burst pipe repair and water damage prevention</li>
                <li>• Emergency drain clearing and sewage backup cleanup</li>
                <li>• Water heater emergency repair and replacement</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Residential Plumbing Services</strong></h3>
              <ul>
                <li>• <a href="/services/bathroom-plumbing">Bathroom plumbing</a> repair and renovation</li>
                <li>• <a href="/services/water-heater-service">Water heater service</a> and replacement</li>
                <li>• <a href="/services/drain-line-service">Drain line service</a> and maintenance</li>
                <li>• <a href="/services/toilet-repair-replace">Toilet repair and replacement</a></li>
                <li>• <a href="/services/faucet-repair-replace">Faucet repair and replacement</a></li>
                <li>• <a href="/services/fixture-installation">Fixture installation</a> and upgrades</li>
              </ul>
            </div>

            <div className="service-category">
              <h3><strong>Specialized Services for Nashville</strong></h3>
              <ul>
                <li>• Historic home plumbing updates for East Nashville properties</li>
                <li>• Freeze prevention services for Middle Tennessee winters</li>
                <li>• Clay soil sewer line expertise for Nashville geology</li>
                <li>• High-rise and condo plumbing for downtown Nashville</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <h2>Our Nashville Plumbing Services</h2>
          <ServicesGrid 
            title=""
            subtitle=""
            maxServices={12}
          />
        </div>
      </section>

      {/* Nashville-Specific Context */}
      <section className="local-expertise">
        <div className="container">
          <h2>Nashville Plumbing Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3><strong>Historic Home Specialists</strong></h3>
              <p>Nashville's historic neighborhoods require specialized plumbing knowledge. Our team understands the unique challenges of updating plumbing in Germantown, East Nashville, and Music Row properties while preserving architectural integrity.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Music City Commercial Experience</strong></h3>
              <p>From Broadway honky-tonks to recording studios, we've served Nashville's entertainment district with reliable commercial plumbing solutions that keep the music playing.</p>
            </div>
            <div className="expertise-item">
              <h3><strong>Middle Tennessee Weather Preparedness</strong></h3>
              <p>Nashville's temperature swings require specific winterization strategies. We help protect your pipes during February freezes and prepare your systems for humid summers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AEO: Nashville Plumbing FAQ */}
      <section className="nashville-faq">
        <div className="container">
          <h2>Nashville Plumbing Questions</h2>
          
          <div className="faq-item">
            <h3>How much does plumbing service cost in Nashville?</h3>
            <p><strong>Plumbing services typically range from $150 to $500 in Nashville, depending on complexity and materials. Advantage Plumbing provides transparent, upfront pricing with no hidden fees for all our Nashville customers.</strong></p>
            <p>Several factors influence the final cost of plumbing service in Nashville: service type, accessibility, materials needed, and time of day. Our experienced technicians assess your specific situation and provide accurate estimates before beginning any work. Unlike many plumbers, we never surprise you with unexpected charges.</p>
          </div>

          <div className="faq-item">
            <h3>Do you provide 24/7 emergency plumbing in Nashville?</h3>
            <p><strong>Yes, Advantage Plumbing offers 24/7 emergency service throughout Nashville. We respond quickly to prevent water damage and restore your plumbing function any time of day or night.</strong></p>
            <p>Plumbing emergencies don't wait for business hours, and neither do we. Our emergency response team serves all of Nashville, typically arriving within 60-90 minutes of your call. We stock our vehicles with common parts to resolve most emergency situations on the first visit.</p>
          </div>

          <div className="faq-item">
            <h3>What should I expect during plumbing service in Nashville?</h3>
            <p><strong>Our Nashville plumbing service takes 1-4 hours depending on complexity and includes diagnosis, repair, testing, and complete cleanup. We protect your home throughout the process and clean up completely when finished.</strong></p>
            <p>Here's exactly what happens when Advantage Plumbing handles your Nashville plumbing needs: arrival notification, protective measures, thorough diagnosis, transparent pricing discussion, efficient repair work, system testing, and complete cleanup. We understand that having plumbers in your Nashville home can be disruptive, so we work efficiently while maintaining the highest quality standards.</p>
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
                source="nashville_location_form"
                onSubmitSuccess={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'contact_form_success', {
                      source: 'nashville_location'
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

export default NashvillePage;