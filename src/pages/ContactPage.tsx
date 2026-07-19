import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ContactForm } from '../components/ContactForm';
import { BUSINESS_INFO, CONTACT_METHODS } from '../data/businessInfo';

const ContactPage: React.FC = () => {
  useEffect(() => {
    // Track page view
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'page_view', {
        page_title: 'Contact Page',
        page_location: window.location.href,
        page_path: window.location.pathname
      });
    }
  }, []);

  return (
    <>
      <Helmet>
        <title>Contact Us | Advantage Plumbing - Middle Tennessee</title>
        <meta 
          name="description" 
          content="Contact Advantage Plumbing for all your Middle Tennessee plumbing needs. Call (615) 781-1239 for 24/7 service. Free estimates, licensed & insured." 
        />
        <meta name="keywords" content="contact plumber Nashville, plumbing service Middle Tennessee, emergency plumber contact" />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Contact {BUSINESS_INFO.name}</h1>
            <p className="hero-subtitle">
              Ready to solve your plumbing problems? Get in touch with Middle Tennessee's 
              most trusted plumbing professionals today.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-methods">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-method">
              <div className="method-icon">📞</div>
              <h3>Call Us</h3>
              <p>Available 24/7 for emergencies</p>
              <a 
                href={CONTACT_METHODS.phone.href}
                className="contact-link phone-link"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'phone_click', {
                      source: 'contact_page_methods'
                    });
                  }
                }}
              >
                {CONTACT_METHODS.phone.formatted}
              </a>
            </div>

            <div className="contact-method">
              <div className="method-icon">📧</div>
              <h3>Email Us</h3>
              <p>For non-urgent inquiries</p>
              <a 
                href={CONTACT_METHODS.email.href}
                className="contact-link email-link"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).gtag) {
                    (window as any).gtag('event', 'email_click', {
                      source: 'contact_page_methods'
                    });
                  }
                }}
              >
                {CONTACT_METHODS.email.address}
              </a>
            </div>

            <div className="contact-method">
              <div className="method-icon">🕒</div>
              <h3>Service Hours</h3>
              <p>Emergency service available 24/7</p>
              <div className="hours-list">
                <div>Mon-Fri: 7AM-6PM</div>
                <div>Sat-Sun: 8AM-4PM</div>
                <div><strong>Emergency: 24/7</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactForm 
        source="contact_page"
        onSubmitSuccess={() => {
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'contact_page_submission', {
              source: 'contact_page'
            });
          }
        }}
      />

      <section className="service-areas-contact">
        <div className="container">
          <h2>Service Areas</h2>
          <p>We proudly serve the following Middle Tennessee communities:</p>
          
          <div className="areas-grid">
            <div className="area-tier">
              <h3>Primary Service Areas</h3>
              <ul>
                <li>Nashville</li>
                <li>Franklin</li>
                <li>Brentwood</li>
                <li>Murfreesboro</li>
              </ul>
            </div>
            
            <div className="area-tier">
              <h3>Regular Service Areas</h3>
              <ul>
                <li>Mt. Juliet</li>
                <li>Nolensville</li>
                <li>Hendersonville</li>
                <li>Hermitage</li>
              </ul>
            </div>
            
            <div className="area-tier">
              <h3>Extended Service Areas</h3>
              <ul>
                <li>LaVergne</li>
                <li>Old Hickory</li>
                <li>Bellevue</li>
                <li>Arrington</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="emergency-contact">
        <div className="container">
          <div className="emergency-content">
            <h2>🚨 Plumbing Emergency?</h2>
            <p>
              Burst pipes, no hot water, or severe drain backups? Don't wait - 
              we're available 24/7 for plumbing emergencies throughout Middle Tennessee.
            </p>
            <a 
              href={`tel:${BUSINESS_INFO.phone}`}
              className="emergency-button"
              onClick={() => {
                if (typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'emergency_contact_click', {
                    source: 'contact_page_emergency'
                  });
                }
              }}
            >
              Call Emergency Line: (615) 781-1239
            </a>
          </div>
        </div>
      </section>

      <section className="business-info">
        <div className="container">
          <div className="info-grid">
            <div className="info-item">
              <h3>About Our Business</h3>
              <ul>
                <li><strong>Experience:</strong> {BUSINESS_INFO.experience}</li>
                <li><strong>Type:</strong> {BUSINESS_INFO.businessType}</li>
                <li><strong>Credentials:</strong> {BUSINESS_INFO.credentials}</li>
                <li><strong>Service Area:</strong> {BUSINESS_INFO.serviceArea}</li>
              </ul>
            </div>
            
            <div className="info-item">
              <h3>What Sets Us Apart</h3>
              <ul>
                <li>Transparent, upfront pricing</li>
                <li>Same-day service available</li>
                <li>100% satisfaction guarantee</li>
                <li>Family-owned and operated</li>
                <li>Licensed and insured technicians</li>
                <li>20+ years serving Middle Tennessee</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;