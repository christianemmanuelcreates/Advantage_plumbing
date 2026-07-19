# Design System Guide for Advantage Plumbing

This document establishes the visual design foundation and modular component system for the Advantage Plumbing website, ensuring consistent brand expression and efficient development.

**Design Read**: *Reading this as: Local business landing/service pages for Middle Tennessee homeowners, with a trustworthy-professional + approachable-neighborly language, leaning toward custom Wix components + brand-first color system + performance-optimized modularity.*

**Dial Settings**:
- **DESIGN_VARIANCE: 6** (Offset layouts, varied spacing, professional asymmetry)
- **MOTION_INTENSITY: 5** (Fluid CSS transitions, purposeful hover states, no excessive animation)
- **VISUAL_DENSITY: 4** (Clean breathing room, emergency-scannable layouts)

## 🎨 Brand-Extracted Color Palette

### Primary Colors (From Brand Assets)
```css
:root {
  /* Primary Brand Colors (extracted from hero image and logo) */
  --primary-orange: #FF6B1A;      /* Hero background, primary CTAs, trust badges */
  --secondary-blue: #4A90E2;      /* Logo mascot, secondary CTAs, links */
  --emergency-red: #DC2626;       /* 24/7 emergency indicators, urgent CTAs */
  
  /* Professional Neutrals */
  --neutral-dark: #1F2937;        /* Headlines, primary text */
  --neutral-medium: #4B5563;      /* Body text, subheadings */
  --neutral-light: #9CA3AF;       /* Supporting text, borders */
  --neutral-lighter: #F3F4F6;     /* Section backgrounds, cards */
  --white: #FFFFFF;               /* Clean backgrounds, contrast text */
  
  /* Semantic Colors */
  --success-green: #10B981;       /* Success messages, positive indicators */
  --warning-amber: #F59E0B;       /* Caution messages, maintenance notices */
  
  /* Dark Mode Variants */
  --dark-bg: #111827;
  --dark-surface: #1F2937;
  --dark-text: #F9FAFB;
  --dark-text-secondary: #D1D5DB;
}
```

### Color Usage Guidelines
- **Orange (#FF6B1A)**: Primary CTAs, hero overlays, phone buttons, trust badges
- **Blue (#4A90E2)**: Secondary actions, service links, informational elements
- **Red (#DC2626)**: Emergency service indicators, urgent contact buttons
- **Neutral Dark (#1F2937)**: All body text, headings, professional content
- **White**: Clean section backgrounds, high-contrast CTA text

## 📝 Typography System (Wix-Compatible)

### Font Hierarchy
```css
/* Typography Classes for Wix Implementation */
.typography-h1 {
  font-size: clamp(2rem, 4vw, 3rem);      /* 32-48px responsive */
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--neutral-dark);
}

.typography-h2 {
  font-size: clamp(1.5rem, 3vw, 2.25rem); /* 24-36px responsive */
  font-weight: 600;
  line-height: 1.3;
  color: var(--neutral-dark);
}

.typography-h3 {
  font-size: clamp(1.25rem, 2.5vw, 1.75rem); /* 20-28px responsive */
  font-weight: 600;
  line-height: 1.4;
  color: var(--neutral-dark);
}

.typography-body {
  font-size: 1rem;                        /* 16px */
  font-weight: 400;
  line-height: 1.6;
  color: var(--neutral-medium);
  max-width: 65ch; /* Optimal reading length */
}

.typography-small {
  font-size: 0.875rem;                    /* 14px */
  font-weight: 400;
  line-height: 1.5;
  color: var(--neutral-light);
}

/* Phone Number Emphasis */
.typography-phone {
  font-size: 1.125rem;                    /* 18px */
  font-weight: 700;
  color: var(--primary-orange);
  text-decoration: none;
}
```

### Font Recommendations for Wix
- **Primary**: "Avenir" or "Open Sans" (Wix built-in, performance-optimized)
- **Headings**: "Montserrat" or "Playfair Display" (for brand personality)
- **Phone Numbers**: "Inter" or "Roboto" (high readability for emergency contact)

## 🧱 Modular Component Library

### 1. Hero Section Component (Universal)

**Purpose**: Reusable across homepage, service pages, and location pages
**Variants**: Service-specific, location-specific, homepage

```html
<!-- Wix Strip Structure -->
<section id="heroSection" class="hero-container">
  <div class="hero-background">
    <img src="/brand-assets/Hero_Image.jpeg" alt="Advantage Plumbing Middle Tennessee Services" class="hero-image">
    <div class="hero-overlay"></div>
  </div>
  <div class="hero-content">
    <div class="hero-text">
      <h1 class="hero-title">[Service] in [City], TN | Advantage Plumbing</h1>
      <p class="hero-subtitle">20+ years serving Middle Tennessee families with reliable, professional plumbing services. Family-owned, licensed, and available 24/7 for emergencies.</p>
      <div class="hero-trust-strip">
        <span class="trust-badge">100% Local</span>
        <span class="trust-badge">Family Business</span>
        <span class="trust-badge">20+ Years</span>
        <span class="trust-badge">Licensed & Insured</span>
      </div>
    </div>
    <div class="hero-actions">
      <button class="cta-primary" onclick="openEstimateForm()">Get No-Obligation Estimate</button>
      <a href="tel:6157811239" class="cta-secondary">
        <span class="cta-phone-icon">📞</span>
        Call 615 781-1239
      </a>
    </div>
  </div>
</section>
```

**Hero Section CSS**:
```css
.hero-container {
  position: relative;
  min-height: 60vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(255, 107, 26, 0.85), rgba(255, 107, 26, 0.70));
}

.hero-content {
  position: relative;
  z-index: 10;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

.hero-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: white;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.95);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  max-width: 25em; /* ~20 words per SEO requirements */
}

.hero-trust-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.trust-badge {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.hero-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-start;
}

.cta-primary {
  background: var(--primary-orange);
  color: white;
  font-size: 1.125rem;
  font-weight: 600;
  padding: 1rem 2rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(255, 107, 26, 0.3);
}

.cta-primary:hover {
  background: #E55A17;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 107, 26, 0.4);
}

.cta-secondary {
  background: rgba(255, 255, 255, 0.95);
  color: var(--neutral-dark);
  font-size: 1.125rem;
  font-weight: 600;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.cta-secondary:hover {
  background: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-actions {
    align-items: center;
    width: 100%;
  }
  
  .cta-primary, .cta-secondary {
    width: 100%;
    text-align: center;
    justify-content: center;
  }
}
```

### 2. Service Card Grid Component

**Purpose**: Display all 12 services consistently across homepage and location pages

```html
<div class="services-grid">
  <div class="service-card" onclick="window.location.href='/services/bathroom-plumbing'">
    <div class="service-icon">🚿</div>
    <h3 class="service-title">Bathroom Plumbing</h3>
    <p class="service-description">Complete water supply and waste removal systems</p>
    <ul class="service-symptoms">
      <li>Slow drains or gurgling sounds</li>
      <li>Water stains on walls/ceilings</li>
      <li>Low water pressure issues</li>
    </ul>
    <span class="service-link">Learn More →</span>
  </div>
  
  <div class="service-card" onclick="window.location.href='/services/toilet-repair-replace'">
    <div class="service-icon">🚽</div>
    <h3 class="service-title">Toilet Repair & Replace</h3>
    <p class="service-description">Fix persistent clogs, leaks, and efficiency issues</p>
    <ul class="service-symptoms">
      <li>Frequent clogs requiring plunging</li>
      <li>Water pooling around toilet base</li>
      <li>Running water or poor flushing</li>
    </ul>
    <span class="service-link">Learn More →</span>
  </div>
  
  <div class="service-card" onclick="window.location.href='/services/water-heater-service'">
    <div class="service-icon">🔥</div>
    <h3 class="service-title">Water Heater Service</h3>
    <p class="service-description">Repair, maintenance, and replacement services</p>
    <ul class="service-symptoms">
      <li>Inconsistent water temperature</li>
      <li>Strange noises from unit</li>
      <li>Discolored or rusty water</li>
    </ul>
    <span class="service-link">Learn More →</span>
  </div>
  
  <div class="service-card" onclick="window.location.href='/services/drain-line-service'">
    <div class="service-icon">🕳️</div>
    <h3 class="service-title">Drain Line Service</h3>
    <p class="service-description">Clear blockages and resolve drainage issues</p>
    <ul class="service-symptoms">
      <li>Multiple drains backing up</li>
      <li>Gurgling sounds from drains</li>
      <li>Sewage odors in home</li>
    </ul>
    <span class="service-link">Learn More →</span>
  </div>
  
  <!-- Continue pattern for all 12 services -->
</div>
```

**Service Grid CSS**:
```css
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 2rem 0;
  max-width: 1200px;
  margin: 0 auto;
}

.service-card {
  background: white;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(255, 107, 26, 0.15);
  border-color: var(--primary-orange);
}

.service-icon {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
}

.service-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--neutral-dark);
  margin-bottom: 0.5rem;
}

.service-description {
  color: var(--neutral-medium);
  margin-bottom: 1rem;
  line-height: 1.5;
}

.service-symptoms {
  list-style: none;
  padding: 0;
  margin-bottom: 1rem;
}

.service-symptoms li {
  font-size: 0.875rem;
  color: var(--neutral-medium);
  padding: 0.25rem 0;
  position: relative;
  padding-left: 1.25rem;
}

.service-symptoms li::before {
  content: "•";
  color: var(--primary-orange);
  font-weight: bold;
  position: absolute;
  left: 0;
}

.service-link {
  color: var(--primary-orange);
  font-weight: 600;
  font-size: 0.875rem;
}
```

### 3. Location Grid Component (12 Cities)

**Purpose**: Show service area coverage on all service pages and homepage

```html
<section class="service-areas">
  <div class="section-header">
    <h2>Proudly Serving Middle Tennessee</h2>
    <p>Fast, reliable plumbing services throughout the Nashville metro area and surrounding communities</p>
  </div>
  <div class="location-grid">
    <!-- Tier 1 Cities -->
    <a href="/locations/nashville-plumber" class="location-card tier-1">
      <h3>Nashville</h3>
      <p>Metro Hub • Historic Homes • High-Rise Condos</p>
      <span class="location-link">View Nashville Services →</span>
    </a>
    <a href="/locations/franklin-plumber" class="location-card tier-1">
      <h3>Franklin</h3>
      <p>Historic Downtown • Luxury Homes • Premium Services</p>
      <span class="location-link">View Franklin Services →</span>
    </a>
    <a href="/locations/brentwood-plumber" class="location-card tier-1">
      <h3>Brentwood</h3>
      <p>Luxury Community • Smart Home Integration</p>
      <span class="location-link">View Brentwood Services →</span>
    </a>
    <a href="/locations/murfreesboro-plumber" class="location-card tier-1">
      <h3>Murfreesboro</h3>
      <p>MTSU Area • Growing Community • New Construction</p>
      <span class="location-link">View Murfreesboro Services →</span>
    </a>
    
    <!-- Tier 2 Cities -->
    <a href="/locations/mt-juliet-plumber" class="location-card tier-2">
      <h3>Mt. Juliet</h3>
      <p>Family Communities • New Homes</p>
      <span class="location-link">View Services →</span>
    </a>
    <a href="/locations/nolensville-plumber" class="location-card tier-2">
      <h3>Nolensville</h3>
      <p>Our Home Base • Local Expertise</p>
      <span class="location-link">View Services →</span>
    </a>
    <a href="/locations/hendersonville-plumber" class="location-card tier-2">
      <h3>Hendersonville</h3>
      <p>Lake Community • Established Homes</p>
      <span class="location-link">View Services →</span>
    </a>
    <a href="/locations/hermitage-plumber" class="location-card tier-2">
      <h3>Hermitage</h3>
      <p>Residential Focus • Family Services</p>
      <span class="location-link">View Services →</span>
    </a>
    
    <!-- Tier 3 Cities -->
    <a href="/locations/lavergne-plumber" class="location-card tier-3">
      <h3>LaVergne</h3>
      <p>Small Town Service</p>
      <span class="location-link">View Services →</span>
    </a>
    <a href="/locations/old-hickory-plumber" class="location-card tier-3">
      <h3>Old Hickory</h3>
      <p>Historic Area • Vintage Homes</p>
      <span class="location-link">View Services →</span>
    </a>
    <a href="/locations/bellevue-plumber" class="location-card tier-3">
      <h3>Bellevue</h3>
      <p>West Nashville • Suburban Families</p>
      <span class="location-link">View Services →</span>
    </a>
    <a href="/locations/arrington-plumber" class="location-card tier-3">
      <h3>Arrington</h3>
      <p>Rural Properties • Country Homes</p>
      <span class="location-link">View Services →</span>
    </a>
  </div>
</section>
```

### 4. Contact Form Component (Lead Capture - Critical)

**Requirements**: Max 3 fields, mobile-optimized, SMS consent compliance

```html
<div class="contact-form-container">
  <form class="contact-form" id="leadCaptureForm">
    <h3>Get Your No-Obligation Estimate</h3>
    <p>Free quotes for all plumbing services in Middle Tennessee</p>
    
    <div class="form-group">
      <label for="fullName">Full Name *</label>
      <input type="text" id="fullName" name="fullName" required>
    </div>
    
    <div class="form-group">
      <label for="phone">Phone Number *</label>
      <input type="tel" id="phone" name="phone" required>
    </div>
    
    <div class="form-group">
      <label for="message">Brief Description of Need *</label>
      <textarea id="message" name="message" rows="3" required placeholder="Describe your plumbing issue or service needed"></textarea>
    </div>
    
    <div class="form-group checkbox-group">
      <input type="checkbox" id="smsConsent" name="smsConsent" required>
      <label for="smsConsent">I agree to receive SMS updates about my service request (standard rates apply, text STOP to opt-out)</label>
    </div>
    
    <button type="submit" class="cta-primary form-submit">Submit Request</button>
    <p class="form-privacy">We respect your privacy. Information is never shared with third parties.</p>
  </form>
</div>
```

### 5. Mobile Sticky Footer (Critical for Mobile Traffic)

**Purpose**: Always-visible contact options for mobile users

```html
<div class="mobile-footer-cta" id="mobileFooterCTA">
  <a href="tel:6157811239" class="mobile-cta-call">
    <span class="cta-icon">📞</span>
    <span class="cta-text">Call Now</span>
  </a>
  <button class="mobile-cta-estimate" onclick="openEstimateForm()">
    <span class="cta-icon">📋</span>
    <span class="cta-text">Get Estimate</span>
  </button>
</div>
```

**Mobile Footer CSS**:
```css
.mobile-footer-cta {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid var(--neutral-light);
  padding: 0.75rem;
  display: none;
  z-index: 1000;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
  .mobile-footer-cta {
    display: flex;
    gap: 0.75rem;
  }
  
  .mobile-cta-call, .mobile-cta-estimate {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.875rem;
    border-radius: 0.5rem;
    font-weight: 600;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .mobile-cta-call {
    background: var(--emergency-red);
    color: white;
  }
  
  .mobile-cta-estimate {
    background: var(--primary-orange);
    color: white;
  }
  
  .mobile-cta-call:active, .mobile-cta-estimate:active {
    transform: translateY(1px);
  }
  
  /* Add bottom padding to body to prevent content overlap */
  body {
    padding-bottom: 80px;
  }
}
```

## 📱 Responsive Design Standards

### Breakpoints (Wix-Compatible)
```css
/* Mobile First Approach */
@media (min-width: 640px) {  /* Large Mobile */ }
@media (min-width: 768px) {  /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1200px) { /* Large Desktop */ }
```

### Touch-Friendly Requirements
- **Minimum Touch Targets**: 44px minimum for all interactive elements
- **Button Padding**: Minimum 12px vertical, 16px horizontal
- **Spacing**: Minimum 8px between interactive elements
- **Font Size**: Minimum 16px for form inputs (prevents iOS zoom)

## 🎯 Wix Implementation Guidelines

### Custom CSS Integration
Add all component CSS to your Wix site's custom CSS panel:

```css
/* Wix-specific overrides for consistent styling */
.wix-fonts-override h1 { font-family: 'Avenir', sans-serif !important; }
.wix-fonts-override h2 { font-family: 'Avenir', sans-serif !important; }
.wix-fonts-override p { font-family: 'Open Sans', sans-serif !important; }

/* Phone number formatting across all Wix elements */
a[href^="tel:"] {
  color: var(--primary-orange) !important;
  font-weight: 700 !important;
  text-decoration: none !important;
}

/* Wix form styling consistency */
.wix-form input, .wix-form textarea {
  border: 2px solid var(--neutral-light) !important;
  border-radius: 0.5rem !important;
  padding: 0.75rem !important;
  font-size: 1rem !important;
}

.wix-form input:focus, .wix-form textarea:focus {
  border-color: var(--primary-orange) !important;
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(255, 107, 26, 0.1) !important;
}

/* Wix button consistency */
.wix-button {
  background: var(--primary-orange) !important;
  color: white !important;
  border: none !important;
  border-radius: 0.5rem !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;
}

.wix-button:hover {
  background: #E55A17 !important;
  transform: translateY(-1px) !important;
}
```

### Wix Component Strategy
1. **Strips**: Use for hero sections with background images
2. **Grids**: Use for service and location card layouts  
3. **Forms**: Use Wix native forms with custom CSS styling
4. **Galleries**: Use for before/after project showcase
5. **Repeaters**: Use for testimonials and dynamic content

### Asset Integration
- **Hero Image**: Upload `Brand Collateral/Hero_Image.jpeg` to Wix Media Manager
- **Logo**: Upload `Brand Collateral/advantage_plumbing_logo.png` for consistent branding
- **Optimize Images**: Use Wix's automatic image optimization features

## ✅ Implementation Checklist

### Brand Consistency
- [ ] Orange (#FF6B1A) used for all primary CTAs
- [ ] Blue (#4A90E2) used for secondary elements and mascot integration
- [ ] Phone number (615 781-1239) clickable on all pages
- [ ] Trust badges consistently displayed across components
- [ ] Hero image properly integrated and optimized

### Mobile Optimization  
- [ ] Sticky mobile footer implemented and functional
- [ ] All touch targets meet 44px minimum requirement
- [ ] Forms optimized for mobile input and completion
- [ ] Typography scales appropriately across all devices
- [ ] Grid layouts collapse properly on mobile

### Performance Standards
- [ ] Images compressed and optimized for web delivery
- [ ] CSS organized in logical, maintainable sections
- [ ] Page load times under 3 seconds on mobile devices
- [ ] Smooth transitions without janky animations
- [ ] Proper viewport meta tags implemented

### SEO Integration Ready
- [ ] Components support proper header hierarchy (H1-H6)
- [ ] Alt text slots ready for all images
- [ ] Schema markup integration points identified
- [ ] Internal linking structure supported in components
- [ ] Phone numbers formatted for click-to-call functionality

This design system creates the foundation for efficiently building all 24 pages (12 services × 12 locations) while maintaining the professional, trustworthy brand personality that will help Advantage Plumbing dominate Middle Tennessee search results.

The modular approach enables:
1. **Component Reusability**: Build once, use everywhere
2. **Rapid Scaling**: Quick deployment to all service and location pages
3. **Brand Consistency**: Unified look and feel across the entire site
4. **Performance Optimization**: Efficient code and fast loading times
5. **SEO Foundation**: Built-in support for search engine optimization