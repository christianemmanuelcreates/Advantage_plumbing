import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../components/HeroSection';
import { ContactForm } from '../components/ContactForm';
import { ServicesGrid } from '../components/ServicesGrid';
import { findLocationBySlug } from '../data/locations';
import { BUSINESS_INFO } from '../data/businessInfo';

const LocationPage: React.FC = () => {
  const { locationSlug } = useParams<{ locationSlug: string }>();
  const location = locationSlug ? findLocationBySlug(locationSlug) : null;

  useEffect(() => {
    if (location) {
      // Track page view
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'page_view', {
          page_title: `${location.name} Plumber Page`,
          page_location: window.location.href,
          page_path: window.location.pathname
        });
      }
    }
  }, [location]);

  if (!location) {
    return <Navigate to="/" replace />;
  }

  const heroTitle = `${location.name} Plumber | ${BUSINESS_INFO.name}`;
  const heroSubtitle = `Serving ${location.name} families for over 20 years. Trusted local plumber for emergency repairs, installations, and maintenance throughout Middle Tennessee.`;

  const handleCTAClick = () => {
    // Track location page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'location_cta_click', {
        location: location.name,
        source: 'location_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getTierDescription = (tier: number) => {
    switch (tier) {
      case 1:
        return 'Primary service area with same-day availability and comprehensive emergency coverage.';
      case 2:
        return 'Regular service area with next-day availability and full-service coverage.';
      case 3:
        return 'Extended service area with scheduled appointments and standard service options.';
      default:
        return 'Professional plumbing services available in your area.';
    }
  };

  return (
    <>
      <Helmet>
        <title>{heroTitle}</title>
        <meta 
          name="description" 
          content={`Professional plumber in ${location.name}, TN. ${BUSINESS_INFO.tagline}. Emergency service, repairs, installations. Call (615) 781-1239 today!`} 
        />
        <meta name="keywords" content={`plumber ${location.name}, ${location.name} plumbing service, emergency plumber ${location.name} TN`} />
        <link rel="canonical" href={`/locations/${location.slug}`} />
        
        {/* Local Business Schema for Location */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `${BUSINESS_INFO.name} - ${location.name}`,
            "description": `Professional plumbing services in ${location.name}, Tennessee`,
            "telephone": BUSINESS_INFO.phone,
            "email": BUSINESS_INFO.email,
            "areaServed": {
              "@type": "City",
              "name": location.name,
              "addressRegion": "TN"
            },
            "serviceArea": {
              "@type": "City",
              "name": location.name,
              "addressRegion": "Tennessee"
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

      <section className="location-details">
        <div className="container">
          <div className="location-content">
            <div className="location-main">
              <h2>Professional Plumbing Services in {location.name}</h2>
              <p className="location-intro">
                {getTierDescription(location.tier)} Our local expertise and commitment to 
                quality make us the trusted choice for {location.name} families.
              </p>

              <div className="location-services">
                <h3>Popular Services in {location.name}</h3>
                <div className="services-list">
                  <div className="service-item">
                    <div className="service-icon">🚿</div>
                    <div className="service-info">
                      <h4>Bathroom Plumbing</h4>
                      <p>Complete bathroom plumbing solutions for {location.name} homes.</p>
                    </div>
                  </div>
                  <div className="service-item">
                    <div className="service-icon">🚨</div>
                    <div className="service-info">
                      <h4>Emergency Repairs</h4>
                      <p>24/7 emergency plumbing service available in {location.name}.</p>
                    </div>
                  </div>
                  <div className="service-item">
                    <div className="service-icon">🔥</div>
                    <div className="service-info">
                      <h4>Water Heater Service</h4>
                      <p>Water heater repair and replacement for {location.name} residents.</p>
                    </div>
                  </div>
                  <div className="service-item">
                    <div className="service-icon">🕳️</div>
                    <div className="service-info">
                      <h4>Drain Cleaning</h4>
                      <p>Professional drain cleaning and maintenance in {location.name}.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="location-why-choose">
                <h3>Why Choose Us in {location.name}?</h3>
                <ul className="benefits-list">
                  <li>✅ Local {location.name} plumbers who know the area</li>
                  <li>✅ {location.tier === 1 ? 'Same-day' : location.tier === 2 ? 'Next-day' : 'Scheduled'} service availability</li>
                  <li>✅ 20+ years serving Middle Tennessee communities</li>
                  <li>✅ Transparent pricing with no hidden fees</li>
                  <li>✅ Licensed, insured, and background-checked technicians</li>
                  <li>✅ 100% satisfaction guarantee on all work</li>
                </ul>
              </div>

              <div className="location-testimonial">
                <blockquote>
                  "Advantage Plumbing has been our go-to plumber in {location.name} for years. 
                  Professional, reliable, and always fair pricing. Highly recommend!"
                </blockquote>
                <cite>- {location.name} Homeowner</cite>
              </div>

              <div className="location-faq">
                <h3>Common {location.name} Plumbing Questions</h3>
                <div className="faq-items">
                  <div className="faq-item">
                    <h4>Do you provide same-day service in {location.name}?</h4>
                    <p>
                      {location.tier === 1 
                        ? `Yes! As a Tier 1 service area, we offer same-day service in ${location.name} for most plumbing needs.`
                        : location.tier === 2
                        ? `We typically provide next-day service in ${location.name}, with same-day emergency service available.`
                        : `We schedule regular appointments in ${location.name}, with emergency service available when needed.`
                      }
                    </p>
                  </div>
                  <div className="faq-item">
                    <h4>What areas around {location.name} do you serve?</h4>
                    <p>We serve {location.name} and the entire Middle Tennessee region, including Nashville, Franklin, Brentwood, and surrounding communities.</p>
                  </div>
                  <div className="faq-item">
                    <h4>Do you offer free estimates in {location.name}?</h4>
                    <p>Yes! We provide free, no-obligation estimates for all plumbing projects in {location.name}. No hidden fees or surprise charges.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="location-sidebar">
              <div className="sidebar-cta">
                <h3>Ready to Get Started?</h3>
                <p>Call your local {location.name} plumber today!</p>
                <a 
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="phone-button"
                  onClick={() => {
                    if (typeof window !== 'undefined' && (window as any).gtag) {
                      (window as any).gtag('event', 'phone_click', {
                        source: 'location_page_sidebar',
                        location: location.name
                      });
                    }
                  }}
                >
                  📞 (615) 781-1239
                </a>
              </div>

              <div className="service-hours">
                <h4>Service Hours</h4>
                <ul>
                  <li><strong>Emergency:</strong> 24/7</li>
                  <li><strong>Regular:</strong> Mon-Fri 7AM-6PM</li>
                  <li><strong>Weekend:</strong> Sat-Sun 8AM-4PM</li>
                </ul>
              </div>

              <div className="location-info">
                <h4>{location.name} Service Details</h4>
                <p><strong>Service Tier:</strong> {location.tier === 1 ? 'Priority' : location.tier === 2 ? 'Standard' : 'Extended'}</p>
                <p><strong>Response Time:</strong> {location.tier === 1 ? 'Same Day' : location.tier === 2 ? 'Next Day' : 'Scheduled'}</p>
                <p><strong>Emergency:</strong> Available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactForm 
        source={`location_page_${location.id}`}
        onSubmitSuccess={() => {
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'location_quote_request', {
              location: location.name
            });
          }
        }}
      />

      <ServicesGrid 
        title={`Popular Services in ${location.name}`}
        subtitle="Professional plumbing solutions for your home"
        maxServices={8}
      />
    </>
  );
};

export default LocationPage;