import React from 'react';
import { BUSINESS_INFO, CONTACT_METHODS } from '../data/businessInfo';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  showCTA?: boolean;
  onCTAClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  showCTA = true,
  onCTAClick
}) => {
  const handleCTAClick = () => {
    if (onCTAClick) {
      onCTAClick();
    } else {
      // Default behavior - scroll to contact form
      document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhoneClick = () => {
    // Track phone click conversion
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'phone_click', {
        source: 'hero_section'
      });
    }
  };

  return (
    <section className="hero-container">
      <div className="hero-background">
        <img 
          src="/Hero_Image.jpeg" 
          alt={`${BUSINESS_INFO.name} Middle Tennessee Services`} 
          className="hero-image"
        />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">{title}</h1>
          <p className="hero-subtitle">{subtitle}</p>
        </div>
        
        <div className="hero-actions">
          {showCTA && (
            <button 
              className="cta-button primary"
              onClick={handleCTAClick}
            >
              Get a No-Obligation Estimate
            </button>
          )}
          
          <a 
            href={CONTACT_METHODS.phone.href}
            className="cta-button secondary"
            onClick={handlePhoneClick}
          >
            Call Now: 615 781-1239
          </a>
        </div>
        
        {/* Trust Badges per content-templates.md */}
        <div className="trust-badges">
          <div className="trust-badge">✓ 100% Local</div>
          <div className="trust-badge">✓ Family Business</div>
          <div className="trust-badge">✓ 20+ Years Experience</div>
          <div className="trust-badge">✓ Fully Licensed & Insured</div>
          <div className="trust-badge">✓ No Hidden Fees</div>
          <div className="trust-badge">✓ 24/7 Emergency Service</div>
        </div>
        
        {/* Hero Micro-Review per content-templates.md */}
        <div className="hero-review">
          ⭐️⭐️⭐️⭐️⭐️ "Fast, clean, and honest pricing. Advantage Plumbing saved our kitchen!" – Middle TN Homeowner
        </div>
      </div>
    </section>
  );
};