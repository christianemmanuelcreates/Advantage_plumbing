import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { HeroSection } from '../components/HeroSection';
import { ContactForm } from '../components/ContactForm';
import { ServicesGrid } from '../components/ServicesGrid';
import { findServiceBySlug } from '../data/services';
import { BUSINESS_INFO } from '../data/businessInfo';

const ServicePage: React.FC = () => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const service = serviceSlug ? findServiceBySlug(serviceSlug) : null;

  useEffect(() => {
    if (service) {
      // Track page view
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'page_view', {
          page_title: `${service.title} Service Page`,
          page_location: window.location.href,
          page_path: window.location.pathname
        });
      }
    }
  }, [service]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const heroTitle = `${service.title} in Nashville, TN | ${BUSINESS_INFO.name}`;
  const heroSubtitle = `Expert ${service.title.toLowerCase()} services in Middle Tennessee. ${BUSINESS_INFO.tagline} with transparent pricing and guaranteed work.`;

  const handleCTAClick = () => {
    // Track service page CTA click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'service_cta_click', {
        service: service.title,
        location: 'service_page_hero'
      });
    }

    document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>{heroTitle}</title>
        <meta 
          name="description" 
          content={`Professional ${service.title.toLowerCase()} services in Middle Tennessee. ${BUSINESS_INFO.tagline}. Call (615) 781-1239 for your risk-free quote today!`} 
        />
        <meta name="keywords" content={service.keywords} />
        <link rel="canonical" href={`/services/${service.slug}`} />
        
        {/* Service Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": service.title,
            "description": service.description,
            "provider": {
              "@type": "LocalBusiness",
              "name": BUSINESS_INFO.name,
              "telephone": BUSINESS_INFO.phone,
              "email": BUSINESS_INFO.email
            },
            "areaServed": {
              "@type": "State",
              "name": "Tennessee"
            },
            "serviceType": service.title,
            "priceRange": "$$"
          })}
        </script>
      </Helmet>

      <HeroSection 
        title={heroTitle}
        subtitle={heroSubtitle}
        onCTAClick={handleCTAClick}
      />

      <section className="service-details">
        <div className="container">
          <div className="service-content">
            <div className="service-main">
              <h2>Professional {service.title} Services</h2>
              <p className="service-intro">
                {service.description}. Our experienced technicians provide reliable, 
                professional service with upfront pricing and guaranteed workmanship.
              </p>

              <div className="service-benefits">
                <h3>Why Choose Our {service.title} Service?</h3>
                <ul className="benefits-list">
                  <li>✅ 20+ years of Middle Tennessee experience</li>
                  <li>✅ Transparent, upfront pricing - no hidden fees</li>
                  <li>✅ Licensed, insured, and background-checked technicians</li>
                  <li>✅ Same-day and emergency service available</li>
                  <li>✅ Satisfaction guarantee on all work performed</li>
                  <li>✅ Family-owned business committed to quality</li>
                </ul>
              </div>

              <div className="service-symptoms">
                <h3>Common Signs You Need {service.title}</h3>
                <ul className="symptoms-list">
                  {service.symptoms.map((symptom, index) => (
                    <li key={index}>🔧 {symptom}</li>
                  ))}
                </ul>
              </div>

              <div className="service-process">
                <h3>Our {service.title} Process</h3>
                <div className="process-steps">
                  <div className="process-step">
                    <div className="step-number">1</div>
                    <div className="step-content">
                      <h4>Free Assessment</h4>
                      <p>We provide a comprehensive evaluation of your plumbing issue with transparent, upfront pricing.</p>
                    </div>
                  </div>
                  <div className="process-step">
                    <div className="step-number">2</div>
                    <div className="step-content">
                      <h4>Professional Service</h4>
                      <p>Our licensed technicians complete the work efficiently using quality materials and proven techniques.</p>
                    </div>
                  </div>
                  <div className="process-step">
                    <div className="step-number">3</div>
                    <div className="step-content">
                      <h4>Guaranteed Results</h4>
                      <p>We stand behind our work with a satisfaction guarantee and ongoing support for your peace of mind.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="service-faq">
                <h3>Frequently Asked Questions</h3>
                <div className="faq-items">
                  <div className="faq-item">
                    <h4>How much does {service.title.toLowerCase()} cost?</h4>
                    <p>Costs vary based on the specific issue and materials needed. We provide transparent, upfront pricing with no hidden fees. Call for your free estimate today.</p>
                  </div>
                  <div className="faq-item">
                    <h4>Do you offer emergency {service.title.toLowerCase()} services?</h4>
                    <p>Yes! We're available 24/7 for plumbing emergencies throughout Middle Tennessee. Emergency service fees may apply for after-hours calls.</p>
                  </div>
                  <div className="faq-item">
                    <h4>Are your technicians licensed and insured?</h4>
                    <p>Absolutely. All our technicians are fully licensed in Tennessee, insured, and background-checked for your safety and peace of mind.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="service-sidebar">
              <div className="sidebar-cta">
                <h3>Ready to Get Started?</h3>
                <p>Get your risk-free quote today!</p>
                <a 
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="phone-button"
                  onClick={() => {
                    if (typeof window !== 'undefined' && (window as any).gtag) {
                      (window as any).gtag('event', 'phone_click', {
                        source: 'service_page_sidebar',
                        service: service.title
                      });
                    }
                  }}
                >
                  📞 (615) 781-1239
                </a>
              </div>

              <div className="service-areas">
                <h4>Service Areas</h4>
                <ul>
                  <li>Nashville</li>
                  <li>Franklin</li>
                  <li>Brentwood</li>
                  <li>Murfreesboro</li>
                  <li>Mt. Juliet</li>
                  <li>Nolensville</li>
                  <li>+ 6 More Cities</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactForm 
        source={`service_page_${service.id}`}
        onSubmitSuccess={() => {
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'service_quote_request', {
              service: service.title
            });
          }
        }}
      />

      <ServicesGrid 
        title="Other Services You Might Need"
        subtitle="Complete plumbing solutions for your home"
        maxServices={6}
      />
    </>
  );
};

export default ServicePage;